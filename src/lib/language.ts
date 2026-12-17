
/*
  LANGUAGE HELPER
  This is the ONE place that says which pages exist in Spanish.

  Only add a page to the list below AFTER its Spanish file has been created.
    '/'     = the Home page  (Spanish address: /es)
    '/sell' = the Sell page  (Spanish address: /es/sell)
*/
export const SPANISH_PAGES = [
  '/',
  '/sell',
  '/terms-and-conditions',
  '/privacy-policy',
  '/contact',
  '/about',
  '/buy',
  '/neighborhoods',
  '/neighborhoods/miami-dade',
  '/neighborhoods/broward',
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
  '/coral-ridge',
  '/hollywood',
  '/hallandale-beach',
  '/pembroke-pines',
  '/coral-springs',
  '/pompano-beach',
  '/davie',
  '/listings',
  '/testimonials',
  '/articles',
  '/articles/best-time-to-sell-a-home-in-south-florida',
  '/articles/getting-your-miami-home-ready-to-sell-before-the-holidays',
  '/articles/living-in-miami-shores-neighborhood-guide',
  '/articles/should-you-list-your-home-over-the-holidays',
  '/articles/selling-a-condo-in-miami',
  '/articles/selling-miami-home-to-international-buyers',
  '/articles/what-is-my-home-worth-in-miami-dade',
  '/seller-valuation',
]

export type Lang = 'en' | 'es'

// '/sell' -> '/es/sell'   and   '/' -> '/es'
export function toSpanishAddress(path: string) {
  return path === '/' ? '/es' : '/es' + path
}

// Works out the language of the page the visitor is on,
// plus the EN and ES versions of that page.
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

// On Spanish pages: the Spanish address if that page exists,
// otherwise the English page.
// On English pages: always the English address.
export function pageLink(path: string, lang: Lang) {
  return lang === 'es' && SPANISH_PAGES.includes(path)
    ? toSpanishAddress(path)
    : path
}
