<?php
/**
 * Modèle des paramètres de connexion du backoffice (public/api/cms-auth.php), sur OVH.
 *
 * À copier sous le nom cms-auth-config.php sur l'hébergement OVH, HORS du dossier publié : à la
 * racine de l'espace FTP, à côté du dossier du site (ex. /home/<login>/cms-auth-config.php quand
 * le site est dans /home/<login>/www/). Le script le cherche deux niveaux au-dessus de lui
 * (www/api/cms-auth.php → /home/<login>/). Jamais dans le dépôt Git (voir .gitignore), jamais
 * dans public/ : le déploiement le supprimerait et il serait exposé.
 *
 * Une variable d'environnement du même nom, si l'hébergement en fournit, passe avant ce fichier.
 * Valeurs : application OAuth GitHub du backoffice (voir README, « Back office »).
 */
return [
    'CMS_GITHUB_CLIENT_ID' => '',
    'CMS_GITHUB_CLIENT_SECRET' => '',
    // Facultatif : autres origines du CMS, séparées par des virgules (par défaut, le site lui-même).
    'CMS_ALLOWED_ORIGINS' => '',
];
