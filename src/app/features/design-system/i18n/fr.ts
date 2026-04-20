export const fr = {
  header: {
    title: 'Design System',
    subtitle: 'Librairie de composants pure (Zero CSS/Div local)',
  },
  typography: {
    sectionTitle: 'Typographie <app-heading> & <app-text>',
    labelHeadings: 'Titres (app-heading)',
    labelTexts: 'Texte courant (app-text)',
    headings: {
      brand: 'Titre Brand',
      section: 'Titre Section',
      card: 'Titre Carte',
      base: 'Titre Base',
    },
    texts: {
      primaryLarge: "Texte Primaire Large",
      primaryBase: "Texte Primaire Standard",
      secondaryBase: "Texte Secondaire",
      secondarySmall: "Petits détails (small)",
      error: "Message d'erreur",
    }
  },
  cards: {
    sectionTitle: "Cartes <app-card>",
    classic: {
      title: "Carte classique",
      description: "Style standard avec une simple bordure transparente avec le fond, pour une allure pure et moderne sans effet bloc.",
      action: "Voir plus"
    },
    premium: {
      title: "Carte Premium",
      description: "Bordure vivante avec un effet animé subtil et luxueux. Parfaite pour capter l'attention sans parasiter l'intérieur transparent.",
      action: "Commencer"
    }
  },
  buttons: {
    sectionTitle: "Boutons métier <app-button>",
    variants: {
      action: "Valider (Action)",
      accept: "Accepter (Accept)",
      refuse: "Refuser (Refuse)",
      cancel: "Annuler (Cancel)",
      outline: "En savoir plus (Outline)",
    },
    sizes: {
      sm: "Petit",
      md: "Moyen",
      lg: "Grand"
    },
    states: {
      disabled: "Désactivé",
      loading: "Chargement"
    }
  },
  inputs: {
    sectionTitle: "Champs de saisie <app-input>",
    fullName: { label: "Nom complet", placeholder: "Entrez votre nom" },
    search: { label: "Recherche", placeholder: "Que recherchez-vous ?" },
    email: { label: "Email", placeholder: "votre@email.com", errorMsg: "Format d'email invalide" },
    identifiant: { label: "Identifiant", placeholder: "Automatique" }
  }
};
