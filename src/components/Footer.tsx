
import { Link, useLocation } from '@tanstack/react-router'
import { FacebookIcon, InstagramIcon, LinkedInIcon, GoogleIcon } from './Icons'
import { getLanguageInfo, pageLink } from '../lib/language'

/*
  LANGUAGE SUPPORT
  Pages whose address starts with /es show this footer in Spanish.
  Every other page shows it in English, exactly as before.
*/
const TEXT = {
  en: {
    tagline:
      'Helping Miami homeowners sell for top dollar. Real estate agent with Compass, serving buyers, sellers, and investors across South Florida.',
    explore: 'Explore',
    sell: 'Sell a Home',
    buy: 'Buy a Home',
    listings: 'Listings',
    articles: 'Articles',
    about: 'About Jose',
    testimonials: 'Testimonials',
    contactJose: 'Contact Jose',
    contact: 'Contact',
    location: 'Miami & South Florida',
    consultation: 'Schedule a Consultation',
    rights: 'All rights reserved. Licensed Real Estate Agent',
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    equalHousing: 'Equal Housing Opportunity',
  },
  es: {
    tagline:
      'Ayudando a los propietarios de Miami a vender al mejor precio. Agente inmobiliario con Compass, al servicio de compradores, vendedores e inversionistas en todo el sur de Florida.',
    explore: 'Explorar',
    sell: 'Vender una Casa',
    buy: 'Comprar una Casa',
    listings: 'Propiedades',
    articles: 'Artículos',
    about: 'Sobre Jose',
    testimonials: 'Testimonios',
    contactJose: 'Contacte a Jose',
    contact: 'Contacto',
    location: 'Miami y el Sur de Florida',
    consultation: 'Agende una Consulta',
    rights: 'Todos los derechos reservados. Agente Inmobiliario Licenciado',
    privacy: 'Política de Privacidad',
    terms: 'Términos y Condiciones',
    equalHousing: 'Igualdad de Oportunidad de Vivienda',
  },
}

export function Footer() {
  const { pathname } = useLocation()
  const { lang } = getLanguageInfo(pathname)
  const t = TEXT[lang]

  const homeLink = lang === 'es' ? '/es' : '/'
  const privacyLink =
    lang === 'es' ? '/es/privacy-policy' : '/privacy-policy'
  const termsLink =
    lang === 'es' ? '/es/terms-and-conditions' : '/terms-and-conditions'

  return (
    <footer className="bg-ivory-100 border-t border-luxury-950/10 pt-16 pb-10 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <Link to={homeLink} className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-luxury-950 font-serif font-bold text-sm">
                JA
              </div>
              <div>
                <div className="text-luxury-950 font-semibold text-base">
                  Jose Anzola
                </div>
                <div className="text-gold-600 text-xs tracking-widest uppercase">
                  Compass
                </div>
              </div>
            </Link>

            <p className="text-luxury-500 text-sm max-w-md leading-relaxed mb-6">
              {t.tagline}
            </p>

            <div className="flex items-center gap-3">
              {[
                {
                  icon: <InstagramIcon className="w-4 h-4" />,
                  href: 'https://www.instagram.com/joseganzola/',
                  label: 'Instagram',
                },
                {
                  icon: <GoogleIcon className="w-4 h-4" />,
                  href: 'https://share.google/2FjYHiwE7J4ev4Uyx',
                  label: 'Google',
                },
                {
                  icon: <LinkedInIcon className="w-4 h-4" />,
                  href: 'https://www.linkedin.com/in/jose-anzola/',
                  label: 'LinkedIn',
                },
                {
                  icon: <FacebookIcon className="w-4 h-4" />,
                  href: 'https://www.facebook.com/profile.php?id=61575098395033',
                  label: 'Facebook',
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full bg-luxury-950/5 border border-luxury-950/10 flex items-center justify-center text-luxury-500 hover:text-gold-600 hover:border-gold-400/30 transition"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="text-luxury-950 font-semibold mb-4 tracking-wide text-sm uppercase">
              {t.explore}
            </div>
            <ul className="space-y-2.5 text-sm text-luxury-500">
              <li>
                <Link to={pageLink('/sell', lang)} className="hover:text-gold-600 transition">
                  {t.sell}
                </Link>
              </li>
              <li>
                <Link to={pageLink('/buy', lang)} className="hover:text-gold-600 transition">
                  {t.buy}
                </Link>
              </li>
              <li>
                <Link to={pageLink('/listings', lang)} className="hover:text-gold-600 transition">
                  {t.listings}
                </Link>
              </li>
              <li>
                <Link to={pageLink('/articles', lang)} className="hover:text-gold-600 transition">
                  {t.articles}
                </Link>
              </li>
              <li>
                <Link to={pageLink('/about', lang)} className="hover:text-gold-600 transition">
                  {t.about}
                </Link>
              </li>
              <li>
                <Link to={pageLink('/testimonials', lang)} className="hover:text-gold-600 transition">
                  {t.testimonials}
                </Link>
              </li>
              <li>
                <Link to={pageLink('/contact', lang)} className="hover:text-gold-600 transition">
                  {t.contactJose}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-luxury-950 font-semibold mb-4 tracking-wide text-sm uppercase">
              {t.contact}
            </div>
            <ul className="space-y-2.5 text-sm text-luxury-500">
              <li>
                <a href="tel:+13059045613" className="hover:text-gold-600 transition">
                  (305) 904-5613
                </a>
              </li>
              <li>
                <a href="mailto:jose.anzola@compass.com" className="hover:text-gold-600 transition">
                  jose.anzola@compass.com
                </a>
              </li>
              <li>{t.location}</li>
              <li>
                <a
                  href="https://calendar.app.google/ZShjrGpbacHPYxZR9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-600 transition"
                >
                  {t.consultation}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-luxury-950/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-luxury-500 text-xs text-center md:text-left">
            &copy; {new Date().getFullYear()} Jose Anzola. {t.rights} &middot; Compass
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-luxury-500">
            <Link to={privacyLink} className="hover:text-gold-600 transition">
              {t.privacy}
            </Link>
            <span className="text-luxury-950/20" aria-hidden="true">
              |
            </span>
            <Link to={termsLink} className="hover:text-gold-600 transition">
              {t.terms}
            </Link>
            <span className="text-luxury-950/20 hidden sm:inline" aria-hidden="true">
              |
            </span>
            <span>{t.equalHousing}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
