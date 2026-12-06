/**
 * Projects section content: the single source of truth.
 * Add a project by adding one object to PROJECTS; the cards, filter
 * counts and case-study modal all render from this array.
 *
 * Images: put screenshots in `public/projects/` and list them in `images`
 * (served from `/projects/...`). The first one becomes the card thumbnail;
 * all of them show in the case-study modal. With no `images`, the card
 * tries `/projects/<id>.webp` (16:10) and falls back to a gradient with
 * the project's initials.
 *
 * Live link: set `liveUrl` to a full https:// URL. The modal only shows
 * the link when it is set.
 */

export type ProjectCategory = 'Full-Stack' | 'Frontend' | 'Mobile' | 'E-commerce' | 'Campaigns';

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: ProjectCategory[];
  featured: boolean;
  role: string;
  metrics: string[];
  stack: string[];
  problem: string;
  built: string[];
  impact: string;
  liveUrl: string | null;
  /** Screenshots under public/, e.g. 'projects/nims-1.jpg'. Optional. */
  images?: string[];
}

export const PROJECT_FILTERS: readonly ('All' | ProjectCategory)[] = [
  'All', 'Full-Stack', 'Frontend', 'Mobile', 'E-commerce', 'Campaigns'
];

export const PROJECTS: Project[] = [
  {
    id: 'digital-menu',
    title: 'Digital Menu',
    tagline: 'Restaurant ordering platform: admin CMS, iPad ordering app and staff Android app',
    category: ['Full-Stack', 'Mobile'],
    featured: true,
    role: 'Owner (CMS) · Co-built (apps)',
    metrics: ['Live at 2 restaurants'],
    stack: ['Angular 21', 'React', 'Node.js/Express', 'Kotlin', 'Jetpack Compose', 'AWS Lambda', 'API Gateway', 'S3', 'CloudFront', 'PetPooja POS'],
    problem: 'Restaurants needed a single system for menus, table-side ordering and kitchen dispatch.',
    built: [
      'Angular admin CMS for menus, dishes, banners, employees, events and a live Kitchen Display System, with role-based route guards and HTTP interceptors',
      'Customer iPad ordering app in React, served from S3/CloudFront with API Gateway + Lambda',
      'Captain, an Android staff app that reviews orders and dispatches kitchen order tickets (KOTs), integrated with PetPooja POS'
    ],
    impact: 'Live in production at Windmills Craftworks (Bangalore) and Mughal Darbar (Hyderabad).',
    liveUrl: null
  },
  {
    id: 'smarttron',
    title: 'Smarttron',
    tagline: 'White-label, multi-tenant quotation and business management platform',
    category: ['Full-Stack'],
    featured: true,
    role: 'Sole owner',
    metrics: ['3 businesses', '1 shared codebase'],
    stack: ['Angular 21', 'Angular Material', 'Node.js', 'Express 5', 'libSQL', 'JWT', 'Puppeteer', 'Docker', 'GitHub Actions'],
    problem: 'Several businesses needed quotation and inventory tooling without each paying for a separate build.',
    built: [
      'Angular + Material frontend for quotations, products, categories, brands, customers, vendors and dealers',
      'Express 5 + libSQL backend with JWT auth and Puppeteer-generated PDF quotations',
      'Re-architected into a multi-tenant system: one codebase and database with per-tenant theming',
      'Dockerised with a GitHub Actions CI/CD pipeline to a container registry'
    ],
    impact: 'Now powers 3 businesses: Absolute Sound, Precision Integrator and Smarttron.',
    liveUrl: null,
    images: ['projects/smrtving-2.jpg', 'projects/smrtving-1.jpg', 'projects/smrtving-3.jpg']
  },
  {
    id: 'nims',
    title: 'NIMS',
    tagline: 'Nemmadi Inspection Management System: real-time inspection analytics dashboard',
    category: ['Full-Stack', 'Frontend'],
    featured: true,
    role: 'Sole owner',
    metrics: ['Real-time charts', 'Encrypted share links'],
    stack: ['React', 'GraphQL', 'Apollo Client', 'Recharts', 'ECharts', 'Firebase', 'Django', 'Docker'],
    problem: 'Inspection teams needed live visibility across projects and units, shareable with external stakeholders.',
    built: [
      'Multi-section analytics dashboard with date/project/unit filtering and real-time count updates',
      'Secure public dashboard sharing through encrypted token links',
      'Fullscreen chart mode, filter overlay and fully responsive layouts'
    ],
    impact: 'Independently designed and built end to end.',
    liveUrl: null,
    images: ['projects/nims-1.jpg', 'projects/nims-2.jpg']
  },
  {
    id: 'eieio',
    title: 'Eieio',
    tagline: 'Local produce marketplace with location-aware discovery',
    category: ['Full-Stack', 'E-commerce'],
    featured: false,
    role: 'Contributor',
    metrics: ['Stripe payments', 'SSR'],
    stack: ['Angular 21', '@angular/ssr', 'TypeScript', 'Express', 'Stripe', 'AWS Lambda', 'OpenStreetMap', 'RxJS', 'Signals'],
    problem: 'Connect buyers with local growers nearby.',
    built: [
      'Buyer browsing, cart, Stripe checkout, and garden/location management with image uploads',
      'OpenStreetMap geocoding behind AWS Lambda location proxies',
      'SSR, standalone components, RxJS BehaviorSubjects and Angular Signals'
    ],
    impact: 'Location-aware discovery for a full-stack marketplace.',
    liveUrl: null,
    images: ['projects/eieio-2.jpg', 'projects/eieio-1.jpg', 'projects/eieio-5.jpg', 'projects/eieio-4.jpg', 'projects/eieio-3.jpg']
  },
  {
    id: 'mcneela',
    title: 'McNeela Music',
    tagline: 'International BigCommerce Stencil storefront theme',
    category: ['Frontend', 'E-commerce'],
    featured: false,
    role: 'Lead developer',
    metrics: ['10+ locales'],
    stack: ['BigCommerce Stencil', 'Handlebars', 'SCSS', 'JavaScript', 'Webpack', 'Grunt'],
    problem: 'Scale one storefront to international markets without regressions.',
    built: [
      'Production theme with templates, modular SCSS and page-level JS modules (product, cart, category)',
      'JSON locale bundles for 10+ international storefronts',
      'Dual Webpack + Grunt build pipeline for regression-free incremental migration'
    ],
    impact: 'International storefronts across 10+ locales.',
    liveUrl: null,
    images: ['projects/mcneela.jpg']
  },
  {
    id: 'microsites',
    title: 'Campaign Microsites',
    tagline: 'Interactive brand campaigns for ShoppersStop, Royal Enfield and Mythreyi',
    category: ['Frontend', 'Campaigns'],
    featured: false,
    role: 'Developer',
    metrics: ['5 sites shipped'],
    stack: ['Vue.js', 'Angular 21', 'Node.js', 'AWS Lambda', 'DynamoDB', 'Sharp', 'Vitest'],
    problem: 'Brands needed fast, shareable, interactive campaign experiences.',
    built: [
      'ShoppersStop: Style Compass (Vue.js style recommender), LipCore (spin-the-wheel game) and Souls in Symphony (two-player quiz), with DynamoDB game state, signed-cookie role tracking and server-side Instagram/WhatsApp share images via Sharp, deployed with AWS Lambda Web Adapter',
      'Mythreyi: Angular 21 SSR site with prerendering, hydration and Vitest tests',
      'Royal Enfield: responsive event microsite with parallax scroll animations'
    ],
    impact: 'Shipped for well-known retail and automotive brands.',
    liveUrl: null,
    images: ['projects/royal-enfield.jpg', 'projects/mythreyi.jpg']
  }
];

/** Card thumbnail: the first screenshot, else the `public/projects/<id>.webp` convention. */
export function projectThumb(p: Project): string {
  return p.images?.[0] ?? `projects/${p.id}.webp`;
}

/** Up to two initials for the gradient placeholder, e.g. "Digital Menu" → "DM". */
export function projectInitials(p: Project): string {
  return p.title.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('');
}
