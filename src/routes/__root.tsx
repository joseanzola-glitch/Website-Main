import { useEffect } from 'react'
import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { ChatWidget } from '../components/ChatWidget'
import { MobileActionBar } from '../components/MobileActionBar'

import '../styles.css'

declare global {
  interface Window {
    gtag?: (...args: any[]) => void
  }
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Jose Anzola | Miami Real Estate Agent | Compass' },
      {
        name: 'description',
        content:
          "Jose Anzola is a Compass real estate agent in Miami helping homeowners sell for top dollar. Serving sellers, buyers, and investors across South Florida.",
      },
      {
        name: 'keywords',
        content:
          'Miami real estate, sell home Miami, Compass real estate agent, South Florida realtor, Jose Anzola, investment properties Miami',
      },
      { property: 'og:title', content: 'Jose Anzola | Miami Real Estate Agent | Compass' },
      {
        property: 'og:description',
        content: "Helping Miami homeowners sell for top dollar. Trusted buyers, sellers, and investor advisor at Compass.",
      },
    ],
  }),
  component: RootComponent,
  shellComponent: RootDocument,
})

function RootComponent() {
  // GA4: track phone and email link clicks site-wide
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a')
      if (!a) return
      const href = a.getAttribute('href') || ''
      if (href.startsWith('tel:')) window.gtag?.('event', 'phone_click')
      if (href.startsWith('mailto:')) window.gtag?.('event', 'email_click')
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
            <Footer />
      <div className="h-16 md:hidden" />
      <ChatWidget />
      <MobileActionBar />
    </>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />

        {/* ⬇️ SAVE THE UNTOUCHED FETCH BEFORE OAIQ CAN PATCH IT ⬇️ */}
        <script
  dangerouslySetInnerHTML={{
    __html: `window.__netlifyFetch = window.fetch.bind(window); console.log('[netlify-capture] fetch captured at', new Date().toISOString());`,
  }}
/>

        {/* ⬇️ CHATGPT ADS BASE PIXEL SCRIPT ⬇️ */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(w,d,s,u){if(w.oaiq)return;var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=q;var j=d.createElement(s);j.async=1;j.src=u;var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(j,f)}(window,document,"script","https://bzrcdn.openai.com/sdk/oaiq.min.js");oaiq("init",{pixelId:"T7senFxavibVR31NNXUTsK",debug:true});`,
          }}
        />
        {/* ⬇️ GOOGLE ANALYTICS (GA4) ⬇️ */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-PK6Y15X41Q" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-PK6Y15X41Q');`,
          }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
