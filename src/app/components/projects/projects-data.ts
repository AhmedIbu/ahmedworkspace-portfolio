export type MockKind = 'dashboard' | 'doc' | 'store' | 'map' | 'site' | 'event';

export interface Project {
  num: string;
  title: string;
  desc: string;
  tags: string[];
  mock: MockKind;
  flip: boolean;
  highlights?: string[];
  /** Real product screenshots (public/projects/*.jpg). Falls back to the CSS mock when absent; 2+ entries auto-rotate. */
  images?: string[];
}

export const PROJECTS: Project[] = [
  {
    num: '01',
    title: 'NIMS — Inspection Management',
    desc: 'Complete multi-section analytics dashboard with real-time counts, date/project/unit filtering, fullscreen chart mode and secure public dashboard sharing via encrypted tokens.',
    tags: ['React', 'GraphQL', 'Apollo', 'ECharts', 'Django', 'Docker'],
    mock: 'dashboard',
    flip: false,
    images: ['projects/nims-1.jpg', 'projects/nims-2.jpg'],
    highlights: [
      'Multi-section dashboard with real-time inspection counts',
      'Date, project and unit filtering with fullscreen chart mode',
      'Secure public dashboard sharing via encrypted tokens',
      'React + Apollo front end over a Django GraphQL API, shipped in Docker'
    ]
  },
  {
    num: '02',
    title: 'Quotation & Business Platform',
    desc: 'Centralized admin platform with CRUD dashboards for customers, brands and quotations. Automated PDF generation and multi-quotation merging that eliminated manual document workflows.',
    tags: ['Appsmith', 'Node.js', 'Puppeteer', 'PostgreSQL', 'REST'],
    mock: 'doc',
    flip: true,
    images: ['projects/smrtving-2.jpg', 'projects/smrtving-1.jpg', 'projects/smrtving-3.jpg'],
    highlights: [
      'CRUD dashboards for customers, brands and quotations',
      'Automated PDF generation with Puppeteer',
      'Multi-quotation merging that removed manual document work',
      'Node.js REST services backed by PostgreSQL'
    ]
  },
  {
    num: '03',
    title: 'Mcneela Music Storefront',
    desc: 'Production BigCommerce Stencil theme — modular SCSS architecture, page-specific JS modules, and international storefronts across 10+ locales with a dual Webpack + Grunt build pipeline.',
    tags: ['Handlebars', 'SCSS', 'Vanilla JS', 'Webpack', 'Grunt'],
    mock: 'store',
    flip: false,
    images: ['projects/mcneela.jpg'],
    highlights: [
      'Production BigCommerce Stencil theme',
      'Modular SCSS architecture and page-specific JS modules',
      'International storefronts across 10+ locales',
      'Dual Webpack + Grunt build pipeline'
    ]
  },
  {
    num: '04',
    title: 'Eieio — Produce Marketplace',
    desc: 'Full-stack Angular 21 marketplace: buyer browsing, cart, Stripe payments and location-aware discovery with OpenStreetMap geocoding through AWS Lambda proxies. SSR, Signals, standalone components.',
    tags: ['Angular 21', 'SSR', 'Stripe', 'RxJS', 'OpenStreetMap'],
    mock: 'map',
    flip: true,
    images: ['projects/eieio-2.jpg', 'projects/eieio-1.jpg', 'projects/eieio-5.jpg', 'projects/eieio-4.jpg', 'projects/eieio-3.jpg'],
    highlights: [
      'Buyer browsing, cart and Stripe payment flows',
      'Location-aware discovery with OpenStreetMap geocoding',
      'AWS Lambda proxies for third-party APIs',
      'Angular 21 with SSR, Signals and standalone components'
    ]
  },
  {
    num: '05',
    title: 'Mythreyi — Personal Website',
    desc: 'Production-ready multi-page Angular 21 site with SSR, prerendering and hydration. Structured routing, shared layouts, Tailwind CSS and Vitest unit tests.',
    tags: ['Angular 21', 'SSR', 'Express', 'Tailwind', 'Vitest'],
    mock: 'site',
    flip: false,
    images: ['projects/mythreyi.jpg'],
    highlights: [
      'Multi-page Angular 21 site with SSR, prerendering and hydration',
      'Structured routing with shared layouts',
      'Tailwind CSS styling and Vitest unit tests'
    ]
  },
  {
    num: '06',
    title: 'Royal Enfield Event Microsite',
    desc: 'Responsive event microsite with parallax scrolling animations for a high-profile automotive brand.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
    mock: 'event',
    flip: true,
    images: ['projects/royal-enfield.jpg'],
    highlights: [
      'Responsive event microsite for a high-profile automotive brand',
      'Parallax scrolling animations',
      'Lightweight vanilla HTML/CSS/JS with a Node.js server'
    ]
  }
];
