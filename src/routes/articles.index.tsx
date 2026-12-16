import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/articles/')({
  head: () => ({
    meta: [
      { title: 'Articles | Jose Anzola' },
      {
        name: 'description',
        content: 'Real estate articles and tips for Miami-Dade and South Florida home sellers, from Jose Anzola at Compass.',
      },
    ],
  }),
  component: ArticlesPage,
})

// ---- YOUR ARTICLES LIST (add new articles here later) ----
const articles = [
   {
    link: '/articles/should-you-list-your-home-over-the-holidays',
    photo: '/articlephoto7.jpg',
    photoAlt: 'Welcoming home exterior with simple holiday lights at dusk',
    label: 'Market Timing',
    title: 'Should You List Your Home Over the Holidays?',
    preview:
      'Fewer competing homes and serious buyers, but busier schedules too. See the pros and cons of listing in late December, plus decor, showing and pricing tips.',
  },
  {
    link: '/articles/selling-miami-home-to-international-buyers',
    photo: '/articlephoto6.jpg',
    photoAlt: 'Miami skyline and waterfront homes at sunset',
    label: 'Seller Guide',
    title: 'Selling Your Miami Home to International Buyers: What to Know',
    preview:
      'Who international buyers are, how cash and financing work, what paperwork to expect, and how your listing reaches buyers abroad.',
  },
  {
  link: '/articles/selling-a-condo-in-miami',
  photo: '/articlephoto5.jpg',
  photoAlt: 'Bright modern Miami waterfront condo with HOA documents prepared for a property sale',
  label: 'Miami Condo Seller Guide',
  title: 'Selling a Condo in Miami: HOA Documents, Reserves and What Buyers Ask For',
  preview:
    'Selling a condo in Miami? Learn which HOA documents to prepare, how reserves and special assessments affect buyers, and what building rules can mean for your sale.',
},  
  {
    link: '/articles/getting-your-miami-home-ready-to-sell-before-the-holidays',
    photo: '/articlephoto4.jpg',
    photoAlt: 'Bright, clean living room ready for a home sale in Miami',
    label: 'Seller Checklist',
    title: 'Getting Your Miami Home Ready to Sell Before the Holidays: A 10-Step Checklist',
    preview:
      'From decluttering and curb appeal to photos, paperwork and pricing, here is a simple 10-step checklist to get your Miami home ready to sell.',
  },
    {
    link: '/articles/living-in-miami-shores-neighborhood-guide',
    photo: '/living-in-miami-shores-guide.jpg',
    photoAlt: 'Tree-lined street in Miami Shores, Florida',
    label: 'Neighborhood Guide',
    title: 'Living in Miami Shores: A Neighborhood Guide for Buyers and Sellers',
    preview:
      'Tree-lined streets, small-town charm and quick access to Miami. See home types and prices, parks, dining, schools and commute times in the Village Beautiful.',
  },
   {
    link: '/articles/best-time-to-sell-a-home-in-south-florida',
    photo: '/articlephoto2.jpg',
    photoAlt: 'South Florida home in sunny winter weather',
    label: 'Market Timing',
    title: 'Best Time to Sell a Home in South Florida: Does Winter Help?',
    preview:
      'Winter is a strong season to sell in South Florida. See how listing now compares with waiting for spring, plus a simple prep timeline and pricing tips.',
  },
  {
    link: '/articles/what-is-my-home-worth-in-miami-dade',
    photo: '/articlephoto1.jpg',
    photoAlt: 'Miami-Dade home with a For Sale sign',
    label: 'Seller Guide',
    title: 'What Is My Home Worth in Miami-Dade? 5 Ways to Find Out',
    preview:
      'Online estimates are a start, but they cannot see inside your home. Here are five ways to find out what your Miami-Dade home is really worth.',
  },
]


// ---- COLORS ----
const GOLD = '#9a7429'
const DARK = '#1a1a1a'
const TEXT = '#333333'
const GRAY = '#6b6b6b'
const LINE = '#e5e2dc'
const BEIGE = '#f3f1ec'

// ---- STYLES ----
const pageStyle = { maxWidth: '1000px', margin: '0 auto', padding: '56px 24px 80px' }

const eyebrowStyle = {
  fontSize: '13px',
  fontWeight: 600,
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  color: GOLD,
  marginBottom: '16px',
}

const h1Style = {
  fontSize: 'clamp(32px, 5vw, 46px)',
  fontWeight: 700,
  lineHeight: 1.15,
  color: DARK,
  marginBottom: '16px',
}

const introStyle = {
  fontSize: '19px',
  lineHeight: 1.7,
  color: TEXT,
  maxWidth: '640px',
  marginBottom: '48px',
}

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
  gap: '28px',
}

const cardStyle = {
  display: 'block',
  textDecoration: 'none',
  backgroundColor: '#ffffff',
  border: `1px solid ${LINE}`,
  borderRadius: '14px',
  overflow: 'hidden',
  boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
}

const cardPhotoStyle = {
  width: '100%',
  aspectRatio: '16 / 10',
  objectFit: 'cover',
  display: 'block',
  backgroundColor: BEIGE,
}

const cardBodyStyle = { padding: '24px' }

const cardLabelStyle = {
  fontSize: '12px',
  fontWeight: 600,
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  color: GOLD,
  marginBottom: '10px',
}

const cardTitleStyle = {
  fontSize: '22px',
  fontWeight: 700,
  lineHeight: 1.3,
  color: DARK,
  marginBottom: '12px',
}

const cardPreviewStyle = {
  fontSize: '16px',
  lineHeight: 1.65,
  color: TEXT,
  marginBottom: '18px',
}

const cardLinkStyle = { fontSize: '15px', fontWeight: 600, color: GOLD }

const bottomBoxStyle = {
  backgroundColor: BEIGE,
  border: `1px solid ${LINE}`,
  borderRadius: '12px',
  padding: '32px 28px',
  marginTop: '56px',
  textAlign: 'center',
}

const bottomTitleStyle = { fontSize: '22px', fontWeight: 700, color: DARK, marginBottom: '8px' }

const bottomTextStyle = { fontSize: '16px', lineHeight: 1.6, color: TEXT, marginBottom: '20px' }

const buttonStyle = {
  display: 'inline-block',
  backgroundColor: GOLD,
  color: '#ffffff',
  fontSize: '16px',
  fontWeight: 600,
  padding: '14px 28px',
  borderRadius: '8px',
  textDecoration: 'none',
}

function ArticlesPage() {
  return (
    <main style={pageStyle}>
      <p style={eyebrowStyle}>Jose Anzola · Compass</p>
      <h1 style={h1Style}>Articles</h1>
      <p style={introStyle}>
        Straight answers and practical tips for Miami-Dade and South Florida
        homeowners who are thinking about selling.
      </p>

      <div style={gridStyle}>
        {articles.map((article) => (
          <a key={article.link} href={article.link} style={cardStyle}>
            <img src={article.photo} alt={article.photoAlt} style={cardPhotoStyle} />
            <div style={cardBodyStyle}>
              <p style={cardLabelStyle}>{article.label}</p>
              <p style={cardTitleStyle}>{article.title}</p>
              <p style={cardPreviewStyle}>{article.preview}</p>
              <span style={cardLinkStyle}>Read article →</span>
            </div>
          </a>
        ))}
      </div>

      <div style={bottomBoxStyle}>
        <p style={bottomTitleStyle}>Curious what your home is worth?</p>
        <p style={bottomTextStyle}>
          Get a free, no-obligation home value from Jose.
        </p>
        <a href="/contact" style={buttonStyle}>
          Get My Home Value
        </a>
      </div>
    </main>
  )
}
