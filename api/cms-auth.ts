/**
 * Fonction Vercel (GET /api/cms-auth) : connexion GitHub du backoffice (/admin, Sveltia CMS).
 * Le reste du site reste statique ; cette route ne fait qu'échanger un code OAuth contre un jeton.
 * Version OVH du même échange, pour après la bascule : public/api/cms-auth.php.
 *
 * Déroulé (protocole OAuth des CMS Git, commun à Decap et Sveltia) :
 *   1. le CMS ouvre une fenêtre sur /api/cms-auth?provider=github ;
 *   2. la fonction renvoie vers GitHub, avec un `state` aléatoire gardé dans un cookie ;
 *   3. GitHub revient sur /api/cms-auth?code=…&state=… ; la fonction vérifie `state`, échange
 *      le code contre un jeton (secret de l'application, jamais envoyé au navigateur) ;
 *   4. la fenêtre transmet le jeton au CMS par postMessage, seulement à une origine autorisée.
 *
 * Variables d'environnement du projet Vercel (voir README, « Back office ») :
 *   CMS_GITHUB_CLIENT_ID      identifiant de l'application OAuth GitHub
 *   CMS_GITHUB_CLIENT_SECRET  secret de cette application
 *   CMS_ALLOWED_ORIGINS       facultatif : autres origines du CMS, séparées par des virgules
 *                             (par défaut, seule l'origine de la fonction reçoit le jeton)
 */

const STATE_COOKIE = 'cms_oauth_state';
/**
 * Portée du jeton, quelle que soit la demande du CMS : le dépôt est public, `public_repo`
 * (lecture et écriture des dépôts publics) suffit. Passer à `repo` si le dépôt devient privé.
 */
const SCOPE = 'public_repo';

type AuthResult = { token: string } | { error: string; errorCode: string };

function readCookie(request: Request, name: string): string | undefined {
  const header = request.headers.get('cookie') ?? '';
  for (const part of header.split(';')) {
    const [key, ...value] = part.trim().split('=');
    if (key === name) return value.join('=');
  }
  return undefined;
}

function allowedOrigins(selfOrigin: string): string[] {
  const extra = (process.env.CMS_ALLOWED_ORIGINS ?? '')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);
  return [selfOrigin, ...extra];
}

/** Page de la fenêtre de connexion : transmet le résultat au CMS, puis la fenêtre se ferme. */
function resultPage(result: AuthResult, origins: string[], clearCookie: boolean): Response {
  const status = 'token' in result ? 'success' : 'error';
  const content = { provider: 'github', ...result };
  // JSON dans un <script> : « < » échappé pour qu'aucune valeur ne ferme la balise.
  const data = JSON.stringify({ message: `authorization:github:${status}:${JSON.stringify(content)}`, origins }).replace(
    /</g,
    '\\u003c',
  );
  const text = status === 'success' ? 'Connexion réussie, retour au backoffice…' : 'La connexion a échoué. Fermez cette fenêtre et réessayez.';
  const html = `<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Connexion au backoffice</title></head>
<body>
<p>${text}</p>
<script>
(() => {
  const { message, origins } = ${data};
  window.addEventListener('message', (event) => {
    if (event.data === 'authorizing:github' && origins.includes(event.origin)) {
      window.opener?.postMessage(message, event.origin);
    }
  });
  window.opener?.postMessage('authorizing:github', '*');
})();
</script>
</body>
</html>`;
  const headers = new Headers({
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Robots-Tag': 'noindex',
    'Referrer-Policy': 'no-referrer',
  });
  if (clearCookie) headers.append('Set-Cookie', `${STATE_COOKIE}=; Path=/api/cms-auth; Max-Age=0; HttpOnly; Secure; SameSite=Lax`);
  return new Response(html, { status: 200, headers });
}

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const origins = allowedOrigins(url.origin);
  const clientId = process.env.CMS_GITHUB_CLIENT_ID;
  const clientSecret = process.env.CMS_GITHUB_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return resultPage({ error: 'Connexion GitHub non configurée.', errorCode: 'MISCONFIGURED_CLIENT' }, origins, false);
  }

  const redirectUri = `${url.origin}${url.pathname}`;
  const code = url.searchParams.get('code');

  // 1. Départ : renvoi vers GitHub.
  if (!code) {
    if (url.searchParams.get('provider') !== 'github') {
      return resultPage({ error: 'Fournisseur inconnu.', errorCode: 'UNSUPPORTED_BACKEND' }, origins, false);
    }
    const state = crypto.randomUUID();
    const authorize = new URL('https://github.com/login/oauth/authorize');
    authorize.search = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      scope: SCOPE,
      state,
      allow_signup: 'false',
    }).toString();
    return new Response(null, {
      status: 302,
      headers: {
        Location: authorize.toString(),
        'Cache-Control': 'no-store',
        'Set-Cookie': `${STATE_COOKIE}=${state}; Path=/api/cms-auth; Max-Age=600; HttpOnly; Secure; SameSite=Lax`,
      },
    });
  }

  // 2. Retour de GitHub : vérification du state, puis échange du code.
  const state = url.searchParams.get('state');
  if (!state || state !== readCookie(request, STATE_COOKIE)) {
    return resultPage({ error: 'Session de connexion expirée.', errorCode: 'CSRF_DETECTED' }, origins, true);
  }

  try {
    const response = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ client_id: clientId, client_secret: clientSecret, code, redirect_uri: redirectUri }),
      signal: AbortSignal.timeout(10_000),
    });
    const body = (await response.json()) as { access_token?: string; error?: string };
    if (!response.ok || !body.access_token) {
      return resultPage({ error: 'GitHub a refusé la connexion.', errorCode: body.error ?? 'TOKEN_REQUEST_FAILED' }, origins, true);
    }
    return resultPage({ token: body.access_token }, origins, true);
  } catch {
    return resultPage({ error: 'GitHub ne répond pas.', errorCode: 'TOKEN_REQUEST_FAILED' }, origins, true);
  }
}
