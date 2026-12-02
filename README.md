# OpenCraft 601

Plateforme front-end de mise en relation entre talents et personnes qui recherchent des services.

## Démarrer le projet

1. Décompresse le dossier `OpenCraft601`.
2. Ouvre le dossier dans VS Code.
3. Ouvre `index.html` dans ton navigateur.
4. Pour travailler plus confortablement, tu peux utiliser l'extension Live Server de VS Code.

Le site fonctionne sans serveur et sans base de données. Les données sont stockées dans le `localStorage` du navigateur.

## Comptes de démonstration

- E-mail : `miora@OpenCraft.demo`
- Mot de passe : `demo123`

Autres comptes de démonstration :
- `andry@OpenCraft.demo` / `demo123`
- `sarah@OpenCraft.demo` / `demo123`

Tu peux aussi créer ton propre compte depuis l'écran de connexion.

## Fonctionnalités

- Connexion, inscription et déconnexion locales.
- Tableau de bord avec statistiques.
- Publication, recherche et filtrage des missions.
- Recherche des talents.
- Modification du profil professionnel.
- Ajout de projets au portfolio.
- Candidatures enregistrées localement.
- Messagerie locale de démonstration.
- Menu mobile et mise en page responsive.

## Important avant publication

Cette version est une démonstration front-end. Les mots de passe sont conservés dans le navigateur et ne sont pas protégés par un serveur. La messagerie et les candidatures ne sont pas partagées entre appareils ou utilisateurs.

Pour publier une vraie plateforme multi-utilisateur, il faudra ensuite ajouter un backend, une base de données, une authentification sécurisée, des règles d'accès, une messagerie serveur et une validation côté serveur.

## Personnalisation

- `index.html` : structure des pages.
- `style.css` : design, couleurs, typographies et responsive.
- `app.js` : interactions et données locales.
- `assets/icones/` : icônes SVG.
- `assets/images/` : illustrations SVG.

Palette : noir `#09090D`, blanc `#F4F4F4`, jaune `#F4E500`.
Polices : Orbitron et Rajdhani (Google Fonts, connexion nécessaire pour charger ces polices ; des polices de secours sont prévues).


## Installer OpenCraft sur un téléphone (PWA)

Le projet inclut maintenant un manifeste PWA, une icône OpenCraft pour Android/iPhone et un service worker.
Pour proposer l'installation, héberge le dossier sur une adresse HTTPS (par exemple GitHub Pages, Netlify ou Vercel). Sur Android, ouvre le site dans Chrome puis utilise le bouton « Installer » lorsqu'il apparaît, ou le menu ⋮ > Installer l'application / Ajouter à l'écran d'accueil. Sur iPhone, ouvre le site dans Safari, touche Partager puis « Sur l'écran d'accueil ».

Important : l'installation PWA nécessite un hébergement HTTPS (localhost convient pour les tests). Ouvrir directement index.html en fichier local ne permet pas l'installation.
