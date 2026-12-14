# Plan de mise à jour : Noël 2026 et Nouvel An 2027

Branche : `maj-noel-nouvel-an-2026` (créée depuis `main`, rien n'est encore commité).

Dates clés
- Aujourd'hui : sam. 12 déc. 2026
- Noël : ven. 25 déc. 2026
- Nouvel An : ven. 1er janv. 2027
- Objectif de mise en ligne : lun. 21 déc. 2026 (quatre jours de marge avant Noël)

## 0. Bloquant : quelle version repartir ?

Le site en ligne (https://e-voeux.web.app) ne correspond pas à `main`.
- Le bundle en ligne contient des textes absents de tous les commits du dépôt : « Welcome to 2025 / A year full of dreams… », « Une année pleine de rêves… », « May 2025 be kind and bright… ».
- `main` contient « Happy New Year, 2025. » et « Bonne et heureuse année 2025 », qui n'apparaissent pas en ligne.
- Le cache de déploiement versionné (`.firebase/hosting.ZGlzdA.cache`) pointe vers un autre bundle que celui en ligne.

Décision à prendre avant toute modification de contenu :
- A. Retrouver la source de la version en ligne (autre machine, autre dépôt, autre branche). Recommandé si elle existe.
- B. Repartir de `main` et accepter que les textes en ligne changent. Le contenu de `main` est celui de 2025.
- C. Reconstruire la version en ligne à partir de son bundle, puis la versionner. Plus long.

**Décision prise : B** (repartir de `main`). Sauvegarde de la version actuellement en ligne, hors dépôt : `/Users/brigueldossouyovo/Documents/badyDev/backup-evoeux-live-2026-12-12` (fichiers compilés, pas le code source).

Tant que la mise en ligne n'est pas validée après relecture, aucune mise en ligne.

## 1. Décisions à valider (valeurs recommandées)

| Sujet | Recommandation |
|---|---|
| Lancement | Un seul lancement le 21 déc. : « Joyeux Noël & Bonne année 2027 » |
| Année affichée | 2027, via une constante unique (`src/config/saison.js`) |
| Suivi des visiteurs (IP, ville) | Le désactiver pour cette campagne |
| Google Analytics | Le garder seulement avec consentement, sinon le retirer |
| Collections Firestore | Ne pas les renommer cette saison (les liens déjà envoyés en dépendent) |

## 2. Prérequis techniques (avant le contenu)

Bugs identifiés lors de l'audit, à corriger en premier :
- [x] `saveVoeux` : retourner la promesse et l'attendre (sinon le lien s'affiche même si l'écriture échoue). Testé : écriture bloquée, aucun lien affiché.
- [x] Encoder l'identifiant de voeu (`encodeURIComponent`) et nettoyer le prénom (`/ & # ?`). Vérifié par lecture seulement (le test runtime aurait écrit en base).
- [x] `firbaseFunctions.js` : importer `where`, passer le convertisseur dans la branche « visiteur de retour ». Vérifié par lecture seulement.
- [x] Supprimer `src/assets/js/evoeux.js` et sa balise dans `index.html`. Build et navigateur OK.
- [x] Police : `@font-face` cassé supprimé dans `App.vue`, Poppins chargée depuis Google Fonts dans `index.html`, `Satisfy` et `Averia Serif Libre` retirées. Changement visuel : le texte passe de la serif de secours à Poppins.
- [x] Ajouter `public/site.webmanifest`. Référencé et servi.
- [x] Passer `<html lang="fr">`.
- [x] Délai maximum sur l'écriture (15 s) et message d'erreur si Firestore est injoignable. Testé : écriture bloquée, message affiché après le délai, aucun lien.
- [ ] Vérifier les règles Firestore (lecture par ID, écriture avec validation : longueur du prénom et du message, types de champs).
- [ ] Corriger le projet cible du workflow de merge (`evoeux-a188d` au lieu de `e-voeux`), après vérification.

## 3. Contenu

- [x] Année : constante `ANNEE` dans `src/config/saison.js` (2027), utilisée par l'accueil et les messages de partage. Les 10 voeux 2025 restent dans le store pour les anciens liens, mais ne sont plus proposés dans le menu.
- [x] Titre d'accueil : « Joyeux Noël & Bonne année 2027 » (FR et EN). À relire.
- [x] Voeux : 6 voeux de Noël et 6 voeux de Nouvel An ajoutés, en FR et en EN (index 10 à 21). À relire : c'est une première rédaction.
  - Les ajouter à la fin des tableaux, jamais au milieu. Les liens existants utilisent `v=1` à `v=10` et renvoient au même texte.
  - Le sélecteur des voeux est codé en dur de 1 à 10 dans `CreateVoeuxModal.vue` : le générer depuis le tableau.
- [x] Messages de partage : « pour célébrer Noël et la nouvelle année ».
- [x] Textes en dur à traduire : « Carte de Voeux », « Partager le vœux », « Choisir une langue / Choose a language ». Reste : la page 404 (français seulement).

## 4. Visuels

- [ ] Ajouter de 4 à 6 visuels de cartes (Noël) et 2 à 4 (Nouvel An), en `img_15` à `img_2x`.
  - Ne renommer aucune image existante : les liens utilisent `m=1` à `m=14`.
  - Format : JPEG ou WebP, environ 1200 px de côté, moins de 200 Ko.
- [ ] Centraliser la liste des images dans un seul module (aujourd'hui copiée dans 4 composants).
- [ ] Fonds : `bg_1` (accueil) et `bg_6` (formulaire). `bg_2` et `bg_7` sont disponibles, à tester pour une variante de fête.
- [ ] Corriger le pied de page fixe qui recouvre le formulaire sur mobile.
- [ ] Vérifier le contraste du texte blanc sur les fonds (rendu WCAG AA).
- [ ] Retirer la superposition grise sur `/personnalVoeux` si elle rend la page terne (à valider à l'écran).

## 5. Partage et SEO

- [x] Métadonnées dans `index.html` : `meta description`, `og:title`, `og:description`, `og:url`, `og:locale`, `twitter:card`.
- [ ] `og:image` (1200×630) : à ajouter avec le visuel de la saison.
- [x] Chemin de l'image de partage en URL absolue (copie dans `public/evoeux.jpg`).
- [x] `robots.txt` et `sitemap.xml` réels (aujourd'hui, ils renvoient la page HTML). Servis avec le bon type.
- [ ] Vérifier l'aperçu WhatsApp et Facebook avec les débogueurs officiels avant le lancement.

## 6. Compatibilité avec les liens déjà envoyés

- [ ] Liens de type `?m=…&v=…&l=…&p=…&s=1` : tester un ancien lien après les changements.
- [ ] Liens de type `s=<id Firestore>` : tester un voeu enregistré avant la mise à jour.
- [ ] Ne pas renommer les collections existantes (`…_dec2024`) ; ne pas modifier les textes aux index existants.

## 7. Confidentialité

- [x] Arrêter l'enregistrement de l'IP et de la localisation des visiteurs. Fonction et appel supprimés. Vérifié : aucun appel ipinfo ni Firestore à l'ouverture de l'accueil. `getVisIpAddr` est conservée volontairement (décision du propriétaire) : elle n'est appelée nulle part, donc aucune IP n'est collectée.
- [x] (page `/confidentialite` ajoutée ; adresse de contact à renseigner dans `src/config/site.js`) Ajouter une page « Confidentialité » : données collectées (prénom et message dans les voeux), durée de conservation, contact. À fournir : durée de conservation et contact.
- [ ] Google Analytics : bandeau de consentement ou suppression.

## 8. Déploiement et retour arrière

- [ ] Ouvrir une PR : la prévisualisation Firebase se déclenche automatiquement.
- [ ] Vérifier la prévisualisation sur mobile et sur bureau.
- [ ] Mise en ligne lundi 21 déc. au plus tard.
- [ ] Retour arrière : la console Firebase Hosting permet de revenir à la version précédente en un clic. Noter le numéro de version avant la mise en ligne.
- [ ] Après la mise en ligne : vérifier la console du navigateur (aucune erreur), une création de voeu de bout en bout, et l'ouverture du lien dans une autre session.

## 9. Calendrier

| Date | Étape |
|---|---|
| sam. 12 – dim. 13 déc. | Trancher le point 0 et les décisions du point 1. Corriger les prérequis du point 2. |
| lun. 14 – mer. 16 déc. | Contenu, visuels, métadonnées (points 3 à 5). Prévisualisation sur une PR. |
| jeu. 17 – ven. 18 déc. | Tests : compatibilité des anciens liens (point 6), mobile, FR et EN. Relecture des textes. |
| sam. 19 – dim. 20 déc. | Gel du contenu. Revue finale. |
| lun. 21 déc. | Mise en ligne. Surveillance des erreurs et de l'usage Firestore. |
| 22 déc. – 31 déc. | Ajustements mineurs. Option : passer le titre à « Bonne année 2027 » à partir du 28 déc. |
| ven. 1er janv. 2027 | Nouvel An. Archiver la saison et noter les leçons pour la prochaine. |

## 10. Hors périmètre cette saison

- Renommage des collections Firestore et migration des données.
- Refonte de l'interface ou de l'architecture (Vue, Vite, Firebase restent en place).
- Suppression du dossier `/horacleHouse` et des assets associés (à décider séparément).

## 11. Extras « fun et joie » (ajoutés)

- [x] Cadeau à ouvrir avec confettis avant d'afficher une carte reçue (`src/components/fun/GiftReveal.vue`, `src/js/functions/confetti.js`), dans les deux modals de lecture. Respecte `prefers-reduced-motion`.
- [x] Compte à rebours jusqu'au 1er janvier de `ANNEE` sur l'accueil (`src/components/fun/CompteARebours.vue`), message de fête une fois la date passée.
- [ ] Idées suivantes : carte à gratter, musique de fond optionnelle, « voeu surprise » au hasard, carte à télécharger en image (html2canvas est déjà dans les dépendances).
- [ ] Constat : certaines images de carte contiennent une année écrite (ex. image 2 : « HAPPY NEW YEAR 2024 »). À remplacer par les nouveaux visuels de la section 4.

## 12. Promotion de KODA Tech (partenaire)

- [x] Carte « Partenaire » sur l'accueil (logo, accroche, bouton catalogue, bouton WhatsApp) et ligne discrète sous chaque carte de voeux reçue (« Un cadeau pour les makers ? »). Composant `src/components/fun/KodaPromo.vue`, réglages dans `src/config/partenaires.js` (`actif: false` pour tout retirer).
- [x] Étiquette « Partenaire » visible, liens en `rel="noopener noreferrer sponsored"`, paramètres UTM (`utm_source=e-voeux`, `utm_medium=accueil|carte-recue`, `utm_campaign=noel-2026`) pour que KODA mesure l'effet de son côté.
- [x] Aucun chiffre commercial repris du site de KODA (5 000 commandes, 98 %, livraison 24 h : annoncés mais non vérifiés, et la FAQ dit 24 à 48 h).
- [ ] À confirmer par le propriétaire : accord pour utiliser le logo et le numéro WhatsApp sur E-Voeux, accroche définitive, éventuelle offre de Noël à mettre en avant.
- [ ] Confidentialité : la page « Confidentialité » doit mentionner le lien vers un site partenaire (aucune donnée n'est envoyée par E-Voeux, seule l'origine du clic est visible côté KODA grâce aux UTM).


## 13. Notes de mise en ligne
- Google Analytics retiré (pas de bandeau de consentement) : pour le remettre, réintroduire `getAnalytics` dans `src/js/firebase/firebase.js` avec un bandeau.
- Règles Firestore proposées : `docs/firestore.rules.proposition` (non déployées).
- Le workflow GitHub déploie vers `evoeux-a188d`, alors que le site en ligne et l'app utilisent le projet `e-voeux` : un push sur `main` ne met donc pas e-voeux.web.app à jour. Déploiement à faire avec `firebase deploy --only hosting` (projet `e-voeux`) après `firebase login`.
- Visites de test (≈4 documents du 12/12/2026 dans `visiteurs_dec2024`) : à supprimer dans la console Firebase.

## 14. Allègement (accessibilité et consommation de données)
Page d'accueil, mesurée sans compression (Firebase Hosting compresse ensuite en gzip/brotli) : **≈ 2,5 Mo → ≈ 0,8 Mo**.
- Firebase n'est plus chargé qu'à la création ou à la lecture d'un vœu enregistré (`chargerFirestore()` dans `src/js/firebase/firebase.js`) : JS principal 1 097 Ko → 331 Ko. Bug corrigé au passage : l'accueil appelait Firestore même sans paramètre `s`.
- Font Awesome (≈ 300 Ko de polices + CSS) remplacé par un sous-ensemble de 16 icônes (≈ 5 Ko) : `src/assets/css/icones/`. Pour ajouter une icône : ajouter sa classe dans `icones.css` et régénérer les polices avec `pyftsubset` (fonttools) à partir de `src/assets/css/fontawesome/webfonts/`. Note : `base.css` impose `font-weight:400` sur tous les `::before`, d'où la règle `font-weight: inherit` dans `icones.css`.
- Images de fond et cartes en WebP (`bg_1` 603 → 128 Ko, `bg_6` 832 → 109 Ko, cartes ≈ −44 %). Les images du Père Noël redimensionnée (99 → 40 Ko) et chargée seulement quand le navigateur est au repos.
- Mode économe (`src/config/economie.js`) : connexion 2G, « économiseur de données », ≤ 2 Go de mémoire ou ≤ 2 cœurs → pas de traîneau, moins de flocons et d'étincelles, rendu en densité 1.
- Retirés : Google Analytics, plugins inutilisés (VueFire, cookies, html2canvas, loading), script ionicons (chargé seulement sur la page `/horacleHouse`).
- `firebase.json` : cache d'un an pour `/assets/**` (fichiers à nom unique), 7 jours pour les images, `index.html` toujours revalidé.
- Restent : la police « Mountains of Christmas » (56 Ko, Google Fonts) et le CSS Tailwind (150 Ko, ≈ 40 Ko compressé). Les gros fichiers de la page `/horacleHouse` (`design.png` 5 Mo, etc.) ne se téléchargent que sur cette page.
