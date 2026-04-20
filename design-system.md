# Architecture du Design System

## Principe Fondamental (L'Objectif Zéro CSS & Zéro Balise Native)
Le but ultime de ce Design System est de **ne jamais avoir de style CSS nulle part** dans le code métier de l'application, et de **ne jamais utiliser de balises HTML natives (`<div>`, `<h1>`, `<span>`) ou de classes utilitaires (Tailwind)** pour l'agencement.
L'architecture repose sur 3 règles strictes et séquentiellement dépendantes.

---

### 1. Dans les Tokens : 100% des Valeurs
*Dossier concerné : `src/app/design-system/tokens/`*

C'est l'**unique** endroit où tu as le droit d'écrire des valeurs en "dur".
Zéro logique, uniquement de la définition de donnée.

**Exemples :**
```css
:root {
  --ds-color-primary: #3b82f6;
  --ds-spacing-md: 16px;
  --ds-font-heading: 'Inter', sans-serif;
}
```

### 2. Dans les Atomes : Le CSS de "Mapping"
*Dossier concerné : `src/app/design-system/atoms/`*

L'Atome est le *dernier* endroit de tout le projet où l'on a le droit d'écrire quoi que ce soit qui ressemble à du design (HTML, CSS).
C'est ici qu'on map un Token vers un composant réutilisable.

**Règle absolue :** Les Atomes utilisent uniquement des variables `var(--ds-...)`. Interdit d'écrire des couleurs ou tailles en dur ici.

### 3. Dans les Features et Pages : ZÉRO CSS, ZÉRO HTML NARTIF
*Dossier concerné : `src/app/features/` & `src/app/pages/`*

C'est là que réside toute la puissance d'une UI propre : ton dossier `dashboard`, de `login`, ou autre **ne comprend ni CSS, ni balises div, ni spans, ni classes utilitaires**. TOUT est Design System.

**Règles de travail :**
- **Pour l'agencement :** PAS DE TAILWIND (`gap-4`, `flex` INTERDIT). Pas de `<div>`. Utilise UNIQUEMENT les Molécules ou Atomes de layout comme `<app-stack>` ou `<app-row>`. L'espacement est dicté par le composant via des props strictes (ex: `<app-row gap="4">`).
- **Pour le texte :** Pas de `<h1>` ni de `<p>`. Utilise `<app-heading>` ou `<app-text>`.
- **Conséquence :** Si un composant nécessite une bidouille, c'est que l'Atome cible n'existe pas ou n'a pas la bonne `prop`. Le code de tes components Angular (`.html`) doit ressembler à un arbre pur de balises `<app-...>`. Seulement de la sémantique et de la hiérarchie.

---

## La Méthodologie "Atomic Design"

Pour savoir où créer un composant, réfère-toi à ces 3 niveaux de complexité :

### ⚛️ 1. Les Atomes (L'unité de base)
Ce sont les composants qui ne peuvent pas être décomposés sans devenir inutilisables. C'est le niveau le plus bas de ton interface.
* **Caractéristiques :** Ils sont "muets", ne contiennent aucune logique métier et sont ultra-génériques.
* **Exemples :** Un bouton (`app-button`), une icône (`app-icon`), un champ de texte (`app-input`), un label.
* **Métaphore :** Une brique de LEGO unique.

### 🧪 2. Les Molécules (L'assemblage simple)
C'est l'union de plusieurs atomes qui travaillent ensemble pour remplir une fonction précise.
* **Caractéristiques :** Elles commencent à avoir une identité, mais restent réutilisables dans n'importe quel contexte.
* **Exemples :**
  * *Un Champ de recherche* = Un `app-input` + un `app-button`.
  * *Une Carte de profil* = Une `app-image` + un `app-text` (nom) + un `app-button`.
  * *L'Actuel Sélecteur de langue* = Un `app-button` + un `app-icon` + une petite logique de service.
* **Métaphore :** Plusieurs briques assemblées pour former un petit objet (ex: une roue).

### 🦠 3. Les Organismes (La section complexe)
C'est un assemblage de molécules et d'atomes qui forme une section distincte et complète de ton interface.
* **Caractéristiques :** Ils sont souvent plus imposants et définissent la structure de ta page. Contrairement aux molécules, ils peuvent être spécifiques à une partie de ton app.
* **Exemples :**
  * *La Barre de navigation (Navbar)* = Logo (Atome) + Menu (Molécule) + Sélecteur de langue (Molécule).
  * *Un Footer complet.*
  * *Une Grille de produits.*
* **Métaphore :** Un ensemble complexe (ex: la voiture entière construite en LEGO).

### 📋 Résumé pour ton code
| Niveau | Composant | Rôle |
| :--- | :--- | :--- |
| **Atome** | `app-button` | S'afficher et réagir au clic. |
| **Molécule** | `app-form-field` | Lier un label, un input et un message d'erreur. |
| **Organisme** | `app-header` | Gérer la disposition globale du haut de la page. |

### ⚖️ Le test ultime pour trancher
Si tu hésites entre Atome ou Molécule, pose-toi cette question :
> *"Si je retire un élément de ce composant, est-ce que les autres éléments gardent un sens ?"*

* **Exemple 1 :** Si je retire l'icône de mon bouton, le bouton marche encore $\rightarrow$ L'icône et le bouton sont tous les deux des **Atomes**.
* **Exemple 2 :** Si je sépare le label de mon input, ils perdent leur fonction de "champ de saisie lié" $\rightarrow$ L'ensemble était une **Molécule**.
