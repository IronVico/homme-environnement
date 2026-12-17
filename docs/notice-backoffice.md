# Modifier le site : notice du backoffice

Le backoffice permet de modifier, sans toucher au code, les **fiches des sites**, les **projets**, l'**équipe**, les **partenaires** et les **chiffres clés de l'accueil** du site de L'Homme & l'Environnement. Les autres textes (accueil, page L'ONG) et les chiffres des sites seront ajoutés plus tard : en attendant, envoyez vos modifications à Victor.

## 1. Se connecter

1. Ouvrez l'adresse du backoffice : **https://www.homme-environnement.org/admin/** (gardez-la dans vos favoris : aucun lien du site n'y mène).
2. Cliquez sur **Se connecter avec GitHub**.
3. Une petite fenêtre s'ouvre : connectez-vous avec le **compte GitHub de l'ONG** (identifiant et mot de passe remis par Victor, avec la double authentification). La première fois, GitHub demande d'autoriser l'application : cliquez sur **Authorize**.
4. La fenêtre se ferme et la liste des contenus s'affiche.

Avant la toute première connexion, ce compte doit avoir **accepté l'invitation** au dépôt du site : GitHub l'envoie par e-mail (« invited you to collaborate on IronVico/homme-environnement »), ou elle s'accepte sur https://github.com/IronVico/homme-environnement/invitations. Sans elle, vous pouvez lire les contenus mais l'enregistrement échoue.

Si la fenêtre affiche « La connexion a échoué », fermez-la et réessayez. Si le message rouge « L'identifiant client ou le secret de l'application OAuth n'est pas configuré » apparaît sous le bouton, la connexion n'est pas réglée côté serveur : prévenez Victor.

Le backoffice ne doit pas être partagé : une seule personne s'y connecte, avec ce compte. Gardez le mot de passe et les codes de secours en lieu sûr.

## 2. Modifier un texte

1. Dans **Contenus**, choisissez **Sites** ou **Projets**, puis la fiche à modifier. La version anglaise se modifie dans **Sites, en anglais** et **Projets, en anglais**.
2. Modifiez les champs. Les champs marqués d'un astérisque (\*) sont obligatoires ; sous certains champs, une phrase grise explique à quoi ils servent.
3. Les blocs repliés (« Histoire du site », « Espèces emblématiques »…) s'ouvrent d'un clic sur leur titre. Dans une liste, **Ajouter** crée un élément ; les trois points à droite d'un élément permettent de le déplacer ou de le supprimer.
4. L'œil en haut à gauche affiche ou masque l'aperçu.

**Équipe, Partenaires, Chiffres de l'accueil, Textes des pages** : chaque rubrique est un formulaire, avec le français et l'anglais côte à côte (« En français », « En anglais » : remplissez les deux).

- **Équipe** : le fondateur (portrait en haut de page), l'équipe en France, l'équipe à Madagascar et le comité stratégique. L'ordre de la liste est celui de la page : faites glisser un membre, ou utilisez les flèches, pour le déplacer. Sans portrait, la page affiche ses initiales.
- **Partenaires** : un partenaire par élément, dans l'ordre de la page. À l'ajout d'un partenaire, choisissez un **identifiant** court (« rainforest-trust ») et ne le changez plus. Avant de supprimer un partenaire, demandez à Victor : il peut être cité par un projet ou une autre page.
- **Chiffres de l'accueil** : les cinq cartes de la bande verte. Chaque carte garde son dessin ; changez le chiffre (sans espace : 400000) et ses textes.
- **Textes des pages** : les textes de la **page d'accueil** et de la **page Faire un don**, bloc par bloc dans l'ordre de la page (« En-tête », « Notre approche »…). Seuls les textes changent : la mise en page, les photos et les liens restent les mêmes. Un texte anglais laissé vide affiche le texte français sur la page anglaise. Les mots entre accolades (`{amount}`, `{count}`…) sont remplacés par la page (un montant, un nombre) : gardez-les tels quels. Les montants proposés, les parts des dépenses et l'avancement de la campagne se changent dans le code : envoyez-les à Victor.

Quelques règles pour que le site reste lisible et accessible :

- **Description de la photo** : décrivez en une phrase ce que montre la photo (« Deux femmes dansent lors d'une fête de village »). Elle est lue aux personnes aveugles.
- Phrases courtes, sans majuscules d'emphase ni texte tout en gras.
- **Anglais** : un champ laissé vide affiche le texte français. Dans les listes (espèces, actions, chiffres…), chaque élément traduit celui qui est à la même place dans la fiche française : si vous ajoutez, retirez ou déplacez un élément en français, faites de même en anglais.
- Les **chiffres** des sites (hectares, années, espèces) ne se changent pas ici : envoyez-les à Victor.

## 3. Ajouter ou changer une photo

1. Dans un champ photo, cliquez sur **Remplacer** (ou **Choisir** s'il est vide).
2. Glissez la photo depuis votre ordinateur, ou choisissez une photo déjà envoyée.
3. Format conseillé : JPEG, au moins 1600 pixels de large, sans texte incrusté. Le backoffice la réduit et la convertit avant l'envoi.
4. Remplissez la **description de la photo**, et le **cadrage** si le sujet est sur un bord (ex. `50% 30%` garde le haut de la photo visible).
5. Vérifiez d'avoir le droit de publier la photo, et notez son auteur dans le champ crédit.

## 4. Publier

1. Cliquez sur **Enregistrer** en haut à droite. C'est la publication : la modification part sur le site, il n'y a pas d'étape de validation en plus.
2. Pour annuler avant d'enregistrer, quittez la fiche avec la flèche de retour et confirmez l'abandon des modifications.
3. Une erreur après publication ? Corrigez la fiche et enregistrez de nouveau. Chaque version est gardée : Victor peut revenir à une version précédente.

## 5. Délai de mise en ligne

- La modification est en ligne **5 à 10 minutes** après l'enregistrement, le temps que le site soit reconstruit et envoyé chez l'hébergeur.
- Si elle n'apparaît pas, rechargez la page (sur ordinateur, Ctrl + Maj + R ; sur Mac, Cmd + Maj + R).
- Toujours rien après 15 minutes : une donnée bloque sans doute la construction du site (champ obligatoire vide, adresse web mal écrite). Le site en ligne reste celui d'avant, rien n'est cassé. Prévenez Victor en indiquant la fiche modifiée.

## Besoin d'aide

Écrivez à Victor en précisant la fiche, le champ et ce que vous vouliez faire. Une capture d'écran aide beaucoup.
