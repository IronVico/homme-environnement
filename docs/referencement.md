# Référencement (SEO) et publicité en ligne (SEA)

État au 8 décembre 2026, jour de la mise en ligne chez OVH. Google affiche encore l'ancien
résultat du WordPress (titre « Un site utilisant WordPress », ancienne icône) : il sera remplacé au
prochain passage de son robot. La Search Console (plus bas) accélère ce passage.

## 1. Diagnostic du site

| Point | État | Détail |
| --- | --- | --- |
| `<title>` et description | OK | Une par page, FR et EN, titre « Page \| Nom du site ». L'accueil prend un titre plus parlant (« L'Homme & l'Environnement \| ONG à Madagascar et au Burkina Faso »). Quelques descriptions dépassent 160 signes : Google les coupe, sans pénalité. |
| URL canoniques | OK | `https://www.homme-environnement.org/…` avec la barre oblique finale ; sans www et http redirigés en 301 (`public/.htaccess`). |
| `hreflang` | OK | fr, en et x-default sur chaque page, dans le `<head>` et dans le sitemap. |
| Sitemap, robots.txt | OK | `/sitemap-index.xml`, déclaré dans `robots.txt`. Les pages `noindex` en sont exclues d'office. |
| Images Open Graph | OK | Une image 1200×630 générée par page (`/og/…png`), vidéo sur l'accueil. |
| Favicon | OK, ajout | `favicon.ico`, `favicon.svg`, plus un PNG 192 px (Google préfère un multiple de 48 px). L'icône du WordPress disparaît des résultats avec le nouveau passage du robot. |
| Données structurées | Ajoutées | JSON-LD `NGO` + `WebSite` sur l'accueil FR et EN (`src/lib/structured-data.ts`) : nom, noms alternatifs, logo, adresse, e-mail, LinkedIn, Facebook, pays d'action. |
| `noindex` | Voulu | `/admin` (balise + en-tête `X-Robots-Tag`). Aussi, tant qu'il y reste du « [à fournir] » : contact, mentions légales, confidentialité, fiches des sites de Madagascar, Surveillance forestière, Rapports. Elles s'indexent d'elles-mêmes dès que l'ONG fournit les contenus. |

Reste à arbitrer (pas corrigé ici) :

- **Pages anglaises encore en français** (Équipe, Galerie, S'engager, Don…) : elles sont indexées
  sous `/en/` avec un titre en français. Pas de pénalité, mais Google peut les traiter en doublons
  des pages FR. À régler par la traduction.
- **Contact** : à indexer dès que l'adresse du bureau de Madagascar est fournie
  (`src/data/contact.ts`) ; la version anglaise attend sa traduction.

## 2. Anciennes URL du WordPress

Relevées dans les archives du Web (Wayback Machine), redirigées en 301 dans `public/.htaccess`
(testé sur un Apache 2.4 local) :

| Ancienne URL | Nouvelle page |
| --- | --- |
| `/philosophie/`, `/ressources/` | `/ong/` |
| `/madagascar/` (déjà en place) | `/sites/madagascar/` |
| `/burkina-faso/` | `/sites/burkina-faso/` |
| `/les-projets-quon-aime/` | `/projets/autres-projets-soutenus/` |
| `/aller-sur-le-terrain/` | `/s-engager/stages-volontariat/` |
| `/entreprises/`, `/simpliquer/`, `/autonomisation/` | `/s-engager/entreprises/` |
| `/cadeau-solidaire/`, `/compte-donateur/`, `/confirmation-de-don/`, `/le-don-a-echoue/`, `/donations/…` | `/s-engager/faire-un-don/` |
| `/sitemap.xml` (plan du WordPress) | `/sitemap-index.xml` |
| `/index.php/fr/nos-sites-d-intervention/…` (site encore plus ancien) | fiche du site correspondant, sinon `/sites/madagascar/` |
| `/wp-content/…`, `/wp-admin/…`, `/author/…`, `/category/…`, `/feed/`, `/bonjour-tout-le-monde/`, `/page-d-exemple/` | 410 (supprimée) |

À compléter : coller ici le résultat de la recherche Google `site:homme-environnement.org`, puis,
une semaine après l'inscription à la Search Console, la liste « Introuvable (404) » du rapport
**Indexation › Pages**. Toute URL qui reçoit encore des visites mérite une règle.

## 3. Google Search Console (à faire par Victor)

### Inscrire le domaine

1. Ouvrir <https://search.google.com/search-console>, avec le compte Google qui gérera le site
   (idéalement un compte de l'ONG, Victor ajouté en propriétaire).
2. **Ajouter une propriété › Domaine** : saisir `homme-environnement.org` (sans www ni https).
   Ce type couvre www, sans www, http et https d'un coup.
3. Google affiche un enregistrement TXT `google-site-verification=…` : le copier.
4. Espace client OVH › **Noms de domaine** › `homme-environnement.org` › onglet **Zone DNS** ›
   **Ajouter une entrée** › **TXT** :
   - sous-domaine : laisser **vide** ;
   - valeur : coller `google-site-verification=…` ;
   - TTL : par défaut.
5. **Ne rien modifier d'autre** : ni les entrées MX (le courrier), ni l'entrée TXT existante qui
   commence par `v=spf1` (l'envoi des e-mails). On **ajoute** une ligne TXT, on n'en édite aucune.
6. Attendre quelques minutes (jusqu'à quelques heures), puis **Valider** dans la Search Console.

### Ensuite

1. **Sitemaps** : envoyer `https://www.homme-environnement.org/sitemap-index.xml`.
2. **Inspection de l'URL** : `https://www.homme-environnement.org/` › **Demander une
   indexation**. Pareil pour `/en/`. Le nouveau titre et la nouvelle description apparaissent en
   général sous quelques jours.
3. Suivre le remplacement : recherche `site:homme-environnement.org` tous les deux ou trois jours ;
   rapport **Indexation › Pages** (anciennes URL en 404 à rediriger) ; **Améliorations › Données
   structurées** (doit lister l'organisation sans erreur).
4. Après la bascule du `.fr` (PR #71) : ajouter aussi la propriété Domaine `homme-environnement.fr`
   de la même façon (zone DNS du .fr), pour voir s'il reste des liens vers lui.

### Bing Webmaster Tools (utile, 5 minutes)

Bing alimente aussi DuckDuckGo, Ecosia et Qwant. Sur <https://www.bing.com/webmasters>, choisir
**Importer depuis Google Search Console** : propriété, vérification et sitemap sont repris, sans
autre entrée DNS. Puis **Inspection d'URL › Demander l'indexation** sur l'accueil.

## 4. Réponse à Paul

> Bonjour Paul,
>
> Ce résultat est l'ancien site, gardé en mémoire par Google. Rien à modifier de notre côté : le
> nouveau site a déjà son titre, sa description et son logo, et Google les reprendra au prochain
> passage de son robot, en général sous quelques jours à deux semaines.
>
> Pour accélérer, j'inscris le site à la Google Search Console, l'outil de Google pour les
> propriétaires de sites : on y signale le nouveau site et on demande à Google de repasser tout de
> suite. Les anciennes adresses du WordPress renvoient aussi vers les nouvelles pages, pour ne pas
> perdre les visiteurs qui arrivent par Google.
>
> Bonne journée,
> Victor

## 5. Publicité : Google Ad Grants

**Ce que c'est** : jusqu'à 10 000 $ par mois d'annonces texte gratuites dans les résultats de
recherche Google, pour les associations admises à Google pour les Associations.

**Conditions pour l'ONG**

- Association à but non lucratif en règle, validée par le partenaire de Google pour la France
  (Percent aujourd'hui ; Solidatech / TechSoup faisait la validation auparavant : suivre ce que
  propose le formulaire de Google pour les Associations).
- Pas d'organisme public, d'hôpital, d'école ou d'université (programmes à part).
- Accepter les conditions de Google pour les Associations, puis demander Ad Grants depuis le
  compte Google pour les Associations.

**Exigences sur le site** (remplies, sauf la mesure)

- Domaine possédé par l'ONG, en HTTPS : oui.
- Contenu propre, utile, sans publicité commerciale, pages qui chargent vite : oui.
- **Mesure des conversions obligatoire** : au moins une conversion par mois (don, envoi du
  formulaire de contact, clic vers HelloAsso…), suivie dans Google Ads ou GA4.

**Règles du compte** (à tenir chaque mois, sinon suspension)

- Taux de clic d'au moins 5 % sur le compte ; au moins 2 groupes d'annonces par campagne, 2
  annonces par groupe, 2 liens annexes ; pas de mots-clés d'un seul mot ni trop génériques ;
  géociblage précis ; répondre à l'enquête annuelle.

**Côté site, il faudrait**

1. Fusionner la PR #53 (GA4 après consentement, actuellement en conflit avec `main` depuis #37) :
   sans elle, aucune mesure.
2. Définir les conversions dans GA4 : envoi réussi du formulaire de contact, clic sur un bouton de don
   vers HelloAsso, éventuellement inscription à la newsletter. À ajouter en
   événements dans `src/scripts/` (petite PR après #53).
3. Lier GA4 et le compte Google Ads, importer ces conversions.

**Recommandation**

Ça vaut la peine, mais pas tout de suite. Ordre conseillé :

1. Maintenant : Search Console et Bing (gratuit, immédiat), réponse à Paul.
2. En parallèle, l'ONG s'inscrit à Google pour les Associations (validation : quelques jours à
   quelques semaines).
3. Fusionner #53, ajouter les événements de conversion, laisser tourner un mois.
4. Puis demander Ad Grants, avec 2 ou 3 campagnes simples : dons (« soutenir la biodiversité à
   Madagascar »), stages et volontariat, partenariats entreprises (reboisement, compensation).
   Prévoir 1 à 2 heures par mois pour garder les 5 % de taux de clic, ou confier le compte à un
   bénévole ou à une agence spécialisée Ad Grants.

Pas de budget payant (Google Ads classique) avant d'avoir vu ce que donne Ad Grants.
