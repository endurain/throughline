// Single source of truth for names, nav and CTA destinations.
// Rename here and the whole site follows.

export const site = {
  company: 'Comperio',
  product: 'Vantage',
  labs: 'Labs', // working name, renameable
  owner: 'Owner Name', // placeholder: set to the founder's name
  domain: 'getcomperio.com',
  tagline: 'Find out where your leads really come from.',
  description:
    'Comperio helps marketing teams find out where their leads really come from, and fix the tracking that hides it, with privacy-first attribution software and fixed-price audits.',
  email: 'hello@getcomperio.com',
  year: new Date().getFullYear(),
};

// CTA destinations are open owner decisions (contact form vs scheduling link).
// Point these at the chosen destination later; every button follows.
export const links = {
  bookAudit: '/services#book',
  requestAccess: '/vantage#access',
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: site.product, href: '/vantage' },
  { label: 'Services', href: '/services' },
  { label: site.labs, href: '/labs' },
  { label: 'About', href: '/about' },
];
