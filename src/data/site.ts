export const SITE_URL = 'https://musabbirrahman.me';
export const DEV_URL = 'https://musabbirrahman.dev';
export const GOLPONEER_URL = 'https://golponeer.com';
export const SWEET_CRAVINGS_URL = 'https://sweetcravingsrajshahi.com';

export const IDENTITY_SENTENCE =
  'Musabbir Rahman — Web Developer & Independent Builder. Founder of GolpoNeer, a calm, free home for Bangla and English stories. Based in Jamalpur, Bangladesh.';

export const PERSON_DESCRIPTION =
  'Web developer and independent builder based in Jamalpur, Bangladesh. Founder of GolpoNeer — a calm, free home for Bangla and English stories.';

export const SHORT_BIO =
  "I'm Musabbir Rahman, a web developer and independent builder based in Jamalpur, Bangladesh. I founded GolpoNeer, a calm, free home for Bangla and English stories, and I build websites from zero to live — directing, testing, publishing, and operating them, with AI assistance and hand-verification before every release.";

export const DEFAULT_IMAGE_PATH = '/images/musabbir-rahman.jpg';
export const DEFAULT_IMAGE_URL = `${SITE_URL}${DEFAULT_IMAGE_PATH}`;
export const DEFAULT_IMAGE_ALT = 'Musabbir Rahman';

export function normalizeCanonical(pathname: string): string {
  if (!pathname || pathname === '/') {
    return SITE_URL;
  }
  const withLeadingSlash = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const trimmed = withLeadingSlash.replace(/\/+$/, '');
  return trimmed === '' ? SITE_URL : `${SITE_URL}${trimmed}`;
}

export const PROFILE_LINKS = [
  { label: 'GitHub', href: 'https://github.com/musabbirrahman' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/musabbirrahman' },
  { label: 'X', href: 'https://x.com/MusabbirRahman0' },
  { label: 'Medium', href: 'https://musabbirrahman.medium.com' },
  { label: 'Facebook', href: 'https://www.facebook.com/dev.musabbirrahman' },
] as const;

export const SAME_AS_URLS = [
  SITE_URL,
  ...PROFILE_LINKS.map((link) => link.href),
  DEV_URL,
  'https://golponeer.com/authors/golponeer',
];

export const PERSON_ENTITY = {
  '@type': 'Person',
  '@id': `${DEV_URL}/#person`,
  name: 'Musabbir Rahman',
  url: DEV_URL,
  image: DEFAULT_IMAGE_URL,
  jobTitle: 'Web Developer & Independent Builder',
  description: PERSON_DESCRIPTION,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Jamalpur',
    addressCountry: 'BD',
  },
  affiliation: {
    '@type': 'Organization',
    name: 'GolpoNeer',
    url: GOLPONEER_URL,
  },
  sameAs: SAME_AS_URLS,
};

export const AUTHOR_REF = {
  '@type': 'Person',
  '@id': `${DEV_URL}/#person`,
  name: 'Musabbir Rahman',
  url: DEV_URL,
};

export const NAV_LINKS = [
  { label: 'Home', href: '/', external: false },
  { label: 'About', href: '/about', external: false },
  { label: 'Writing', href: '/writing', external: false },
  { label: 'Now', href: '/now', external: false },
  { label: 'Portfolio', href: DEV_URL, external: true },
] as const;

export const SELECTED_LIVE_LINKS = [
  {
    title: 'Portfolio',
    domain: 'musabbirrahman.dev',
    href: DEV_URL,
    summary: 'Professional portfolio, selected case studies, and web development work.',
  },
  {
    title: 'GolpoNeer',
    domain: 'golponeer.com',
    href: GOLPONEER_URL,
    summary: 'Calm, free home for Bangla and English stories and bilingual reader guides.',
  },
  {
    title: 'Sweet Cravings',
    domain: 'sweetcravingsrajshahi.com',
    href: SWEET_CRAVINGS_URL,
    summary: 'Ordering site built for a homemade dessert shop in Rajshahi.',
  },
] as const;
