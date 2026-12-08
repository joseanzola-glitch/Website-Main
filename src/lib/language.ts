
/*
  LANGUAGE HELPER

  This is the ONE place that says which pages exist in Spanish.

  Only add a page to the list below AFTER its Spanish file has been created.

  The header, footer, banner and Spanish Home page all read this list,
  so a menu or button only points to a Spanish page when that page exists.
*/

export const SPANISH_PAGES = [
  '/',
  '/sell',
  '/contact',
  '/about',
  '/buy',
  '/neighborhoods',

  // Neighborhood directories
  '/neighborhoods/miami-dade',
  '/neighborhoods/broward',

  // Miami-Dade neighborhoods
  '/aventura',
  '/buena-vista',
  '/coral-gables',
  '/doral',
  '/edgewater',
  '/miami-shores',
  '/miami-springs',
  '/shenandoah',
  '/silver-bluff',
  '/south-miami',
  '/the-roads',

  // Broward neighborhoods
  '/neighborhoods/coral-ridge',
  '/neighborhoods/hollywood',
  '/neighborhoods/hallandale-beach',
  '/neighborhoods/pembroke-pines',
  '/neighborhoods/coral-springs',
  '/neighborhoods/pompano-beach',
  '/neighborhoods/davie',
]

export type Lang = 'en' | 'es'

export function toSpanishAddress(path: string) {
  return path === '/' ? '/es' : '/es' + path
}

export function getLanguageInfo(pathname: string) {
  const clean =
    pathname.length > 1 && pathname.endsWith('/')
      ? pathname.slice(0, -1)
      : pathname

  const isSpanish = clean === '/es' || clean.startsWith('/es/')

  const lang: Lang = isSpanish ? 'es' : 'en'

  const englishPath = isSpanish
    ? clean.replace(/^\/es/, '') || '/'
    : clean

  const spanishPath = isSpanish
    ? clean
    : SPANISH_PAGES.includes(englishPath)
      ? toSpanishAddress(englishPath)
      : '/es'

  return { lang, englishPath, spanishPath }
}

export function pageLink(path: string, lang: Lang) {
  return lang === 'es' && SPANISH_PAGES.includes(path)
    ? toSpanishAddress(path)
    : path
}
