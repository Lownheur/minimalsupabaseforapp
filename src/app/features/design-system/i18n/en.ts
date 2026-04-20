export const en = {
  header: {
    title: 'Design System',
    subtitle: 'Pure component library (No local CSS/Divs)',
  },
  typography: {
    sectionTitle: 'Typography <app-heading> & <app-text>',
    labelHeadings: 'Headings (app-heading)',
    labelTexts: 'Body Text (app-text)',
    headings: {
      brand: 'Brand Heading',
      section: 'Section Heading',
      card: 'Card Heading',
      base: 'Base Heading',
    },
    texts: {
      primaryLarge: 'Large Primary Text',
      primaryBase: 'Standard Primary Text',
      secondaryBase: 'Secondary Text',
      secondarySmall: 'Small Details (small)',
      error: 'Error Message',
    }
  },
  cards: {
    sectionTitle: 'Cards <app-card>',
    classic: {
      title: 'Classic Card',
      description: 'Standard style with a simple invisible border over the background, for a pure modern look without blocking.',
      action: 'See more'
    },
    premium: {
      title: 'Premium Card',
      description: 'Living border with a subtle and luxurious animated effect. Perfect for catching focus safely.',
      action: 'Get started'
    }
  },
  buttons: {
    sectionTitle: 'Business Buttons <app-button>',
    variants: {
      action: 'Submit (Action)',
      accept: 'Accept',
      refuse: 'Decline (Refuse)',
      cancel: 'Cancel',
      outline: 'Learn More (Outline)',
    },
    sizes: {
      sm: 'Small',
      md: 'Medium',
      lg: 'Large'
    },
    states: {
      disabled: 'Disabled',
      loading: 'Loading'
    }
  },
  inputs: {
    sectionTitle: 'Input Fields <app-input>',
    fullName: { label: 'Full name', placeholder: 'Enter your name' },
    search: { label: 'Search', placeholder: 'What are you looking for?' },
    email: { label: 'Email', placeholder: 'your@email.com', errorMsg: 'Invalid email format' },
    identifiant: { label: 'Identifier', placeholder: 'Automatic' }
  }
};
