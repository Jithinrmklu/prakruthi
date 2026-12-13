export interface NavItem {
  label: string;
  href: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  mapEmbedUrl: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: 'instagram' | 'facebook' | 'whatsapp';
}

export interface SiteConfig {
  url: string;
  nav: NavItem[];
  contactLink: NavItem;
  contact: ContactInfo;
  social: SocialLink[];
}

export const siteConfig: SiteConfig = {
  url: 'https://www.prakrithifoods.in',
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Pickles', href: '/pickles' },
    { label: 'Masalas', href: '/masalas' },
    { label: 'Other Products', href: '/products' },
    { label: 'Recipes', href: '/recipes' },
    { label: 'About', href: '/about' },
    { label: 'For Business', href: '/business' },
  ],
  // Shown as a CTA button on desktop, so it is kept out of `nav`; the mobile
  // menu and footer append it so it is reachable everywhere.
  contactLink: { label: 'Contact', href: '/contact' },
  contact: {
    address: 'KARA, PAYYANUR, KANNUR-DIST, KERALA',
    phone: '04985358545',
    phoneHref: 'tel:+914985358545',
    email: 'customercare@prakrithifoods.in',
    emailHref: 'mailto:customercare@prakrithifoods.in',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3083.043166205529!2d75.19088977506239!3d12.126776188116292!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTLCsDA3JzM2LjQiTiA3NcKwMTEnMzYuNSJF!5e1!3m2!1sen!2sin!4v1760075852690!5m2!1sen!2sin',
  },
  social: [],
};
