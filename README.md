# Gamegrid

A mobile-friendly game discovery and community app built with Next.js, React, and TypeScript.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy ke GitHub Pages

Push ke branch `main` akan menjalankan workflow GitHub Actions dan menerbitkan situs di:

<https://muhammadhadi0409-jpg.github.io/gamepedia/>

## Features

- Game catalog with search, genre filters, ratings, sales, funding, budgets, and active-player estimates
- Game nominations and voting
- Local demo sign-in, wishlist, comments, and forum discussions (saved in browser storage)
- Responsive layout with a mobile navigation drawer and touch-friendly dialogs

The sample catalog and community metrics are demo data. Authentication and community features are browser-only prototypes, not a production backend.

Game artwork is loaded from Steam store assets, Riot's official media CDN, and Minecraft Wiki.
