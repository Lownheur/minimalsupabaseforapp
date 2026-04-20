# Instructions pour l'Assistant IA (Antigravity & Cursor)

Ce projet est une application Angular moderne utilisant les dernières recommandations (projet type Angular v21 / v18+ Standalone).

Voici les règles absolues que l'assistant doit **toujours** respecter avant et pendant l'écriture de code :

## 1. Respect Strict du Design System (`design-system.md`) 🎨
- Tu dois **toujours** suivre l'architecture du Design System détaillée dans le fichier `design-system.md` à la racine.
- **Zéro CSS / Zéro Tailwind dans les features** : Les pages et les features (`src/app/features/`) ne doivent avoir aucun fichier CSS/SCSS et aucune classe native (`div`, `span`, `class="..."`). Tout doit être construit de manière déclarative uniquement à partir du DS (Design System).
- Toutes les couleurs, tailles, et espacements viennent des **tokens**. Ne jamais hardcoder de code couleur hex ou pixel !

## 2. Internationalisation (i18n) Indispensable 🌍
- **Zéro texte en dur dans les templates HTML**. Chaque mot ou phrase affiché à l'écran doit transiter par l'Internationalisation (i18n).
- **Architecture modulaire du i18n** : Ne pas avoir un seul gigantesque fichier de traduction. Chaque dossier de "feature" (chaque page) doit posséder son propre sous-dossier `i18n/` contenant `fr.ts` et `en.ts`.
- **Mécanique** : Les composants doivent injecter `I18nService`, et utiliser un signal `computed` pour exposer la dictionnaire local (par exemple `protected readonly t = computed(() => this.i18nService.lang() === 'fr' ? fr : en);`), et récupérer la donnée via `{{ t().macledetraduction }}` dans le HTML.

## 3. Conventions Angular & Bonnes Pratiques 🅰️
- Appliquer rigoureusement l'architecture **Standalone Components** (pas de `NgModule`).
- Toujours diviser le code correctement : Séparer le `Component` (dans le `.ts`) de son `Template` (dans le `.html`). Pas de templates inline massifs sauf pour de tous petits atomes.
- Les dépendances doivent être appelées avec `inject()` et non via le constructeur.
- Favoriser à 100% l'approche avec des **Signals** (`signal()`, `computed()`, `effect()`, `input()`, `output()`) plutôt que rxjs observables pour la gestion des états locaux.

## 4. Architecture de Projet 📂
L'arborescence de l'application est organisée en grandes strates claires :
- `src/app/` : Racine de l'application.
- `src/app/core/` : Services globaux sans états visuels (`i18n`, configurations, tokens d'authentification).
- `src/app/core/guards/` : Les guards Angular pour la protection des routes.
- `src/app/design-system/` : Héberge la librairie visuelle locale (tokens, atoms, molecules, organisms).
- `src/app/features/` : Héberge toutes les pages de l'application. Chaque feature a son propre `i18n`.

## 5. Tests Unitaires Obligatoires 🧪
- Pour chaque feature ou composant clé, un fichier de test unitaire doit exister pour garantir le rôle du composant.
- Les tests unitaires doivent tester autant la logique métier (le `.ts`) que le rendu visuel attendu (le `.html` via Testbed).

## 6. Accès Supabase (Base de Données) 🗄️
- L'agent a l'accès direct aux outils MCP Supabase. C'est l'outil exclusif pour générer des migrations, structurer les bases, et ajouter les règles de sécurité RLS depuis l'interface agentique.
