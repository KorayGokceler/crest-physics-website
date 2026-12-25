import { en } from './en';
import { tr } from './tr';
import { site } from '../site';

export type Lang = 'en' | 'tr';
export type Page = '' | 'approach' | 'evidence' | 'security' | 'about' | 'contact';

export const copy = { en, tr };

// English pages live at the root, Turkish pages under /tr/.
export const langPaths = [
  { params: { lang: undefined }, props: { lang: 'en' as Lang } },
  { params: { lang: 'tr' }, props: { lang: 'tr' as Lang } },
];

// Prefix for internal links, always ending in a slash.
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export const href = (lang: Lang, page: Page = '') =>
  base + (lang === 'tr' ? 'tr/' : '') + (page && `${page}/`);

export const noteHref = site.validationNote
  ? base + site.validationNote.replace(/^\//, '')
  : undefined;
