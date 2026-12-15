import type { CSSProperties, ReactNode } from 'react'
import { pageLink } from '../lib/language'
import type { Lang } from '../lib/language'

/*
  SHARED ARTICLE LAYOUT
  Every Spanish article uses this one layout, so they all look like the
  English articles and the design only lives in one place.

  Each Spanish article file only provides its words (the "content").
  In the words, you can write:
    **bold text**            -> bold
    [link text](/address)    -> a gold link
*/

export type Block = { h2: string } | { h3: string } | { p: string } | { ul: string[] }

export type ArticleContent = {
  eyebrow: string
  title: string
  byline: string
  photo: string
  photoAlt: string
  intro: string
  blocks: Block[]
  cta: { title: string; text: string; button: string }
  notes: string[]
}

const TEXT = {
  en: { back: '← All Articles' },
  es: { back: '← Todos los Artículos' },
}

// ---- COLORS ----
const GOLD = '#9a7429'
const DARK = '#1a1a1a'
const TEXT_COLOR = '#333333'
const GRAY = '#6b6b6b'
const LINE = '#e5e2dc'
const BEIGE = '#f3f1ec'

// ---- STYLES (the same as the English articles) ----
const pageStyle: CSSProperties = { maxWidth: '740px', margin: '0 auto', padding: '56px 24px 80px' }

const backLinkStyle: CSSProperties = {
  display: 'inline-block',
  marginBottom: '28px',
  fontSize: '15px',
  color: GOLD,
  textDecoration: 'none',
  fontWeight: 600,
}

const eyebrowStyle: CSSProperties = {
  fontSize: '13px',
  fontWeight: 600,
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  color: GOLD,
  marginBottom: '16px',
}

const h1Style: CSSProperties = {
  fontSize: 'clamp(30px, 5vw, 44px)',
  fontWeight: 700,
  lineHeight: 1.15,
  color: DARK,
  marginBottom: '20px',
}

const bylineStyle: CSSProperties = {
  fontSize: '15px',
  color: GRAY,
  paddingBottom: '28px',
  marginBottom: '36px',
  borderBottom: `1px solid ${LINE}`,
}

const photoStyle: CSSProperties = {
  width: '100%',
  height: 'auto',
  borderRadius: '12px',
  marginBottom: '36px',
  display: 'block',
}

const h2Style: CSSProperties = {
  fontSize: '26px',
  fontWeight: 700,
  lineHeight: 1.25,
  color: DARK,
  marginTop: '48px',
  marginBottom: '14px',
}

const h3Style: CSSProperties = {
  fontSize: '20px',
  fontWeight: 700,
  color: DARK,
  marginTop: '28px',
  marginBottom: '10px',
}

const pStyle: CSSProperties = {
  fontSize: '18px',
  lineHeight: 1.75,
  color: TEXT_COLOR,
  marginBottom: '20px',
}

const introStyle: CSSProperties = { ...pStyle, fontSize: '20px', color: DARK }

const listStyle: CSSProperties = {
  listStyleType: 'disc',
  paddingLeft: '26px',
  marginBottom: '20px',
}

const liStyle: CSSProperties = {
  fontSize: '18px',
  lineHeight: 1.7,
  color: TEXT_COLOR,
  marginBottom: '12px',
}

const linkStyle: CSSProperties = { color: GOLD, fontWeight: 600, textDecoration: 'underline' }

const ctaBoxStyle: CSSProperties = {
  backgroundColor: BEIGE,
  border: `1px solid ${LINE}`,
  borderRadius: '12px',
  padding: '36px 28px',
  marginTop: '56px',
  textAlign: 'center',
}

const ctaTitleStyle: CSSProperties = { fontSize: '24px', fontWeight: 700, color: DARK, marginBottom: '10px' }

const ctaTextStyle: CSSProperties = { fontSize: '17px', lineHeight: 1.6, color: TEXT_COLOR, marginBottom: '24px' }

const buttonStyle: CSSProperties = {
  display: 'inline-block',
  backgroundColor: GOLD,
  color: '#ffffff',
  fontSize: '16px',
  fontWeight: 600,
  padding: '14px 28px',
  borderRadius: '8px',
  textDecoration: 'none',
}

const noteStyle: CSSProperties = { fontSize: '14px', color: GRAY, marginTop: '32px', lineHeight: 1.6 }

// Turns **bold** and [link](/address) in the text into real bold text and links
function inline(text: string): ReactNode[] {
  return text
    .split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)
    .filter(Boolean)
    .map((part, i) => {
      const bold = part.match(/^\*\*([^*]+)\*\*$/)
      if (bold) return <strong key={i}>{bold[1]}</strong>
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      if (link) {
        return (
          <a key={i} href={link[2]} style={linkStyle}>
            {link[1]}
          </a>
        )
      }
      return part
    })
}

export function ArticleLayout({ content, lang }: { content: ArticleContent; lang: Lang }) {
  const t = TEXT[lang]

  return (
    <main style={pageStyle}>
      <a href={pageLink('/articles', lang)} style={backLinkStyle}>
        {t.back}
      </a>

      <p style={eyebrowStyle}>{content.eyebrow}</p>
      <h1 style={h1Style}>{content.title}</h1>
      <p style={bylineStyle}>{content.byline}</p>

      <img src={content.photo} alt={content.photoAlt} style={photoStyle} />

      <p style={introStyle}>{inline(content.intro)}</p>

      {content.blocks.map((block, i) => {
        if ('h2' in block) {
          return (
            <h2 key={i} style={h2Style}>
              {block.h2}
            </h2>
          )
        }
        if ('h3' in block) {
          return (
            <h3 key={i} style={h3Style}>
              {block.h3}
            </h3>
          )
        }
        if ('ul' in block) {
          return (
            <ul key={i} style={listStyle}>
              {block.ul.map((item, j) => (
                <li key={j} style={liStyle}>
                  {inline(item)}
                </li>
              ))}
            </ul>
          )
        }
        return (
          <p key={i} style={pStyle}>
            {inline(block.p)}
          </p>
        )
      })}

      <div style={ctaBoxStyle}>
        <p style={ctaTitleStyle}>{content.cta.title}</p>
        <p style={ctaTextStyle}>{content.cta.text}</p>
        <a href={pageLink('/contact', lang)} style={buttonStyle}>
          {content.cta.button}
        </a>
      </div>

      {content.notes.map((note, i) => (
        <p key={i} style={noteStyle}>
          {note}
        </p>
      ))}
    </main>
  )
}
