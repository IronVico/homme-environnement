<?php
/**
 * Connexion GitHub du backoffice (/admin, Sveltia CMS) sur l'hébergement OVH, après la bascule
 * (PR #37) : GET /api/cms-auth.php. Même échange que la fonction Vercel api/cms-auth.ts, qui sert
 * tant que le site est sur Vercel. Le reste du site est statique.
 *
 * Déroulé (protocole OAuth des CMS Git, commun à Decap et Sveltia) :
 *   1. le CMS ouvre une fenêtre sur /api/cms-auth.php?provider=github ;
 *   2. le script renvoie vers GitHub, avec un `state` aléatoire gardé dans un cookie ;
 *   3. GitHub revient sur /api/cms-auth.php?code=…&state=… ; le script vérifie `state`, échange
 *      le code contre un jeton (secret de l'application, jamais envoyé au navigateur) ;
 *   4. la fenêtre transmet le jeton au CMS par postMessage, seulement à une origine autorisée.
 *
 * Secrets : variables d'environnement CMS_GITHUB_CLIENT_ID, CMS_GITHUB_CLIENT_SECRET et
 * CMS_ALLOWED_ORIGINS (facultative) si l'hébergement en fournit ; sinon cms-auth-config.php,
 * HORS du dossier publié et hors du dépôt (modèle : ovh/cms-auth-config.example.php, voir README,
 * section « Back office »).
 *
 * Compatible PHP 7.4 à 8.x, sans bibliothèque externe.
 */

declare(strict_types=1);

/** Paramètres : deux niveaux au-dessus du script (www/api/ → racine FTP, hors du site). */
const CONFIG_FILE = __DIR__ . '/../../cms-auth-config.php';
const STATE_COOKIE = 'cms_oauth_state';
const COOKIE_PATH = '/api/cms-auth.php';
/**
 * Portée du jeton, quelle que soit la demande du CMS : le dépôt est public, `public_repo`
 * (lecture et écriture des dépôts publics) suffit. Passer à `repo` si le dépôt devient privé.
 */
const SCOPE = 'public_repo';

/** Valeur d'un paramètre : variable d'environnement, sinon cms-auth-config.php, sinon ''. */
function setting(string $name): string
{
    static $file = null;
    $value = getenv($name);
    if (is_string($value) && $value !== '') {
        return $value;
    }
    if ($file === null) {
        $file = is_readable(CONFIG_FILE) ? include CONFIG_FILE : [];
        if (!is_array($file)) {
            $file = [];
        }
    }
    return isset($file[$name]) ? (string) $file[$name] : '';
}

function self_origin(): string
{
    $host = $_SERVER['HTTP_HOST'] ?? '';
    // Hôte limité aux caractères d'un nom de domaine (et port) : rien d'injecté dans l'URL de retour.
    if (!preg_match('/^[a-z0-9.-]+(:\d+)?$/i', $host)) {
        $host = 'localhost';
    }
    return 'https://' . $host;
}

/** @return string[] */
function allowed_origins(): array
{
    $origins = [self_origin()];
    foreach (explode(',', setting('CMS_ALLOWED_ORIGINS')) as $origin) {
        $origin = rtrim(trim($origin), '/');
        if ($origin !== '') {
            $origins[] = $origin;
        }
    }
    return $origins;
}

function set_state_cookie(string $value, int $maxAge): void
{
    // Syntaxe à tableau de setcookie (SameSite) : PHP 7.3+.
    setcookie(STATE_COOKIE, $value, [
        'expires' => $maxAge > 0 ? time() + $maxAge : time() - 3600,
        'path' => COOKIE_PATH,
        'secure' => true,
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
}

/** Page de la fenêtre de connexion : transmet le résultat au CMS, puis fin du script. */
function result_page(array $result, bool $clearCookie): void
{
    $status = isset($result['token']) ? 'success' : 'error';
    $content = array_merge(['provider' => 'github'], $result);
    $flags = JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES;
    // JSON_HEX_TAG : « < » et « > » échappés, aucune valeur ne ferme la balise <script>.
    $data = json_encode([
        'message' => 'authorization:github:' . $status . ':' . json_encode($content, $flags),
        'origins' => allowed_origins(),
    ], $flags | JSON_HEX_TAG | JSON_HEX_AMP);
    $text = $status === 'success'
        ? 'Connexion réussie, retour au backoffice…'
        : 'La connexion a échoué. Fermez cette fenêtre et réessayez.';

    if ($clearCookie) {
        set_state_cookie('', 0);
    }
    http_response_code(200);
    header('Content-Type: text/html; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Robots-Tag: noindex');
    header('Referrer-Policy: no-referrer');
    echo <<<HTML
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Connexion au backoffice</title></head>
<body>
<p>{$text}</p>
<script>
(() => {
  const { message, origins } = {$data};
  window.addEventListener('message', (event) => {
    if (event.data === 'authorizing:github' && origins.includes(event.origin)) {
      window.opener?.postMessage(message, event.origin);
    }
  });
  window.opener?.postMessage('authorizing:github', '*');
})();
</script>
</body>
</html>
HTML;
    exit;
}

function fail(string $message, string $code, bool $clearCookie = false): void
{
    result_page(['error' => $message, 'errorCode' => $code], $clearCookie);
}

/** Échange du code contre un jeton ; null si GitHub ne répond pas. */
function request_token(array $payload): ?array
{
    $context = stream_context_create([
        'http' => [
            'method' => 'POST',
            'header' => "Accept: application/json\r\nContent-Type: application/json\r\nUser-Agent: cms-auth\r\n",
            'content' => json_encode($payload),
            'timeout' => 10,
            'ignore_errors' => true,
        ],
        // Certificat de GitHub vérifié (valeurs par défaut de PHP, rappelées ici).
        'ssl' => ['verify_peer' => true, 'verify_peer_name' => true],
    ]);
    $body = @file_get_contents('https://github.com/login/oauth/access_token', false, $context);
    if ($body === false) {
        return null;
    }
    $json = json_decode($body, true);
    return is_array($json) ? $json : null;
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
    http_response_code(405);
    header('Allow: GET');
    exit;
}

$clientId = setting('CMS_GITHUB_CLIENT_ID');
$clientSecret = setting('CMS_GITHUB_CLIENT_SECRET');
if ($clientId === '' || $clientSecret === '') {
    fail('Connexion GitHub non configurée.', 'MISCONFIGURED_CLIENT');
}

$redirectUri = self_origin() . COOKIE_PATH;
$code = isset($_GET['code']) && is_string($_GET['code']) ? $_GET['code'] : '';

// 1. Départ : renvoi vers GitHub.
if ($code === '') {
    if (($_GET['provider'] ?? '') !== 'github') {
        fail('Fournisseur inconnu.', 'UNSUPPORTED_BACKEND');
    }
    $state = bin2hex(random_bytes(16));
    set_state_cookie($state, 600);
    header('Cache-Control: no-store');
    header('Location: https://github.com/login/oauth/authorize?' . http_build_query([
        'client_id' => $clientId,
        'redirect_uri' => $redirectUri,
        'scope' => SCOPE,
        'state' => $state,
        'allow_signup' => 'false',
    ]), true, 302);
    exit;
}

// 2. Retour de GitHub : vérification du state, puis échange du code.
$state = isset($_GET['state']) && is_string($_GET['state']) ? $_GET['state'] : '';
$expected = isset($_COOKIE[STATE_COOKIE]) && is_string($_COOKIE[STATE_COOKIE]) ? $_COOKIE[STATE_COOKIE] : '';
if ($state === '' || $expected === '' || !hash_equals($expected, $state)) {
    fail('Session de connexion expirée.', 'CSRF_DETECTED', true);
}

$response = request_token([
    'client_id' => $clientId,
    'client_secret' => $clientSecret,
    'code' => $code,
    'redirect_uri' => $redirectUri,
]);
if ($response === null) {
    fail('GitHub ne répond pas.', 'TOKEN_REQUEST_FAILED', true);
}
if (empty($response['access_token']) || !is_string($response['access_token'])) {
    $error = isset($response['error']) && is_string($response['error']) ? $response['error'] : 'TOKEN_REQUEST_FAILED';
    fail('GitHub a refusé la connexion.', $error, true);
}
result_page(['token' => $response['access_token']], true);
