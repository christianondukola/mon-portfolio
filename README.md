# Portfolio — Christian Ondukola

Portfolio personnel en français, construit avec Next.js (App Router), React, Tailwind CSS et Lucide.

## Démarrage

Prérequis : Node.js 18.18+ (Node.js 20 LTS recommandé).

```bash
npm install
npm run dev
```

Ouvrir http://localhost:3000.

## Production

```bash
npm run build
npm run start
```

## Personnalisation

- Contenu, projets, expériences, compétences et publications : `components/portfolio.jsx`.
- Couleurs et styles globaux : `app/globals.css` et `tailwind.config.js`.
- Métadonnées SEO : `app/layout.jsx`.
- CV téléchargeable : `public/CV-Christian-Ondukola.docx`.

## Avant publication

1. Vérifier chaque date et intitulé du CV.
2. Ajouter une vraie photographie professionnelle si souhaité (la carte actuelle utilise un monogramme COA).
3. Ajouter les liens réels vers LinkedIn, GitHub et les projets lorsqu'ils seront disponibles.
4. Si un formulaire de contact doit envoyer les messages sans ouvrir le logiciel mail, connecter un service backend/API.
5. Vérifier les informations personnelles que tu souhaites rendre publiques.

Le site ne prétend pas que les diplômes, ouvrages ou expériences datés dans le futur sont déjà obtenus/réalisés : les éléments correspondants sont formulés comme parcours en cours ou publications annoncées.
