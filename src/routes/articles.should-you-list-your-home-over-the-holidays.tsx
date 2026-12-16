import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/articles/should-you-list-your-home-over-the-holidays')({
  head: () => ({
    meta: [
      { title: 'Should You List Your Home Over the Holidays? | Jose Anzola' },
      {
        name: 'description',
        content: 'Thinking about selling a house during the holidays? Learn the pros and cons of listing in late December, how to handle showings, what holiday decor helps, and how to price.',
      },
    ],
  }),
  component: ArticlePage,
})

// ---- COLORS ----
const GOLD = '#9a7429'
const DARK = '#1a1a1a'
const TEXT = '#333333'
const GRAY = '#6b6b6b'
const LINE = '#e5e2dc'
const BEIGE = '#f3f1ec'

// ---- STYLES ----
const pageStyle = { maxWidth: '740px', margin: '0 auto', padding: '56px 24px 80px' }

const backLinkStyle = {
  display: 'inline-block',
  marginBottom: '28px',
  fontSize: '15px',
  color: GOLD,
  textDecoration: 'none',
  fontWeight: 600,
}

const eyebrowStyle = {
  fontSize: '13px',
  fontWeight: 600,
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  color: GOLD,
  marginBottom: '16px',
}

const h1Style = {
  fontSize: 'clamp(30px, 5vw, 44px)',
  fontWeight: 700,
  lineHeight: 1.15,
  color: DARK,
  marginBottom: '20px',
}

const bylineStyle = {
  fontSize: '15px',
  color: GRAY,
  paddingBottom: '28px',
  marginBottom: '36px',
  borderBottom: `1px solid ${LINE}`,
}

const photoStyle = {
  width: '100%',
  height: 'auto',
  borderRadius: '12px',
  marginBottom: '36px',
  display: 'block',
}

const h2Style = {
  fontSize: '26px',
  fontWeight: 700,
  lineHeight: 1.25,
  color: DARK,
  marginTop: '48px',
  marginBottom: '14px',
}

const h3Style = {
  fontSize: '20px',
  fontWeight: 700,
  color: DARK,
  marginTop: '28px',
  marginBottom: '10px',
}

const pStyle = {
  fontSize: '18px',
  lineHeight: 1.75,
  color: TEXT,
  marginBottom: '20px',
}

const introStyle = { ...pStyle, fontSize: '20px', color: DARK }

const listStyle = {
  listStyleType: 'disc',
  paddingLeft: '26px',
  marginBottom: '20px',
}

const liStyle = {
  fontSize: '18px',
  lineHeight: 1.7,
  color: TEXT,
  marginBottom: '12px',
}

const linkStyle = { color: GOLD, fontWeight: 600, textDecoration: 'underline' }

const tipBoxStyle = {
  backgroundColor: BEIGE,
  border: `1px solid ${LINE}`,
  borderLeft: `4px solid ${GOLD}`,
  borderRadius: '8px',
  padding: '18px 22px',
  marginBottom: '24px',
  fontSize: '17px',
  lineHeight: 1.65,
  color: TEXT,
}

const ctaBoxStyle = {
  backgroundColor: BEIGE,
  border: `1px solid ${LINE}`,
  borderRadius: '12px',
  padding: '36px 28px',
  marginTop: '56px',
  textAlign: 'center',
}

const ctaTitleStyle = { fontSize: '24px', fontWeight: 700, color: DARK, marginBottom: '10px' }

const ctaTextStyle = { fontSize: '17px', lineHeight: 1.6, color: TEXT, marginBottom: '24px' }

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

const noteStyle = { fontSize: '14px', color: GRAY, marginTop: '32px', lineHeight: 1.6 }

function ArticlePage() {
  return (
    <main style={pageStyle}>
      <a href="/articles" style={backLinkStyle}>
        ← All Articles
      </a>

      <p style={eyebrowStyle}>Market Timing</p>
      <h1 style={h1Style}>Should You List Your Home Over the Holidays?</h1>
      <p style={bylineStyle}>By Jose Anzola | Compass Real Estate | South Florida</p>

      <img
        src="/articlephoto7.jpg"
        alt="Welcoming home exterior with simple holiday lights at dusk"
        style={photoStyle}
      />

      <p style={introStyle}>
        Selling a house during the holidays surprises a lot of homeowners. Many
        assume that late December is a dead zone, so they decide to wait until
        spring. The truth is more balanced. Listing over the holidays can work
        well for the right home and the right plan, and it can also be a poor
        fit if your schedule or your property is not ready. Here is how to
        decide.
      </p>

      <h2 style={h2Style}>1. Pros and Cons of Listing in Late December</h2>

      <h3 style={h3Style}>The pros</h3>
      <ul style={listStyle}>
        <li style={liStyle}>
          <strong>Less competition:</strong> many sellers wait until after the
          new year, so there are usually fewer homes for buyers to choose from.
          Your home can stand out.
        </li>
        <li style={liStyle}>
          <strong>Motivated buyers:</strong> people who keep house hunting
          during the holidays are often serious. Some are relocating, some have
          time off from work, and some are visiting South Florida for the season
          and ready to buy.
        </li>
        <li style={liStyle}>
          <strong>Great weather:</strong> South Florida's dry, sunny winter days
          help homes look their best, in person and in photos.
        </li>
      </ul>

      <h3 style={h3Style}>The cons</h3>
      <ul style={listStyle}>
        <li style={liStyle}>
          <strong>Busy calendars:</strong> travel, family gatherings and events
          can mean fewer showings on certain days.
        </li>
        <li style={liStyle}>
          <strong>Slower responses:</strong> lenders, title companies and
          inspectors may have reduced hours around the holidays, which can
          stretch parts of the timeline.
        </li>
        <li style={liStyle}>
          <strong>Your own schedule:</strong> keeping a home show-ready while
          hosting family or traveling takes effort.
        </li>
      </ul>

      <p style={pStyle}>
        For a bigger-picture look at timing, see our guide to the{' '}
        <a href="/articles/best-time-to-sell-a-home-in-south-florida" style={linkStyle}>
          best time to sell a home in South Florida
        </a>
        .
      </p>

      <h2 style={h2Style}>2. Showings Around Holidays</h2>
      <p style={pStyle}>
        The key to holiday showings is flexibility. Buyers have limited time, so
        the easier you make it for them to see your home, the better. A few
        simple habits help:
      </p>
      <ul style={listStyle}>
        <li style={liStyle}>
          Be open to short-notice showings, including evenings and weekends.
        </li>
        <li style={liStyle}>
          Plan ahead for the biggest holiday days. Decide which days are
          off-limits, and let your agent share that schedule in advance.
        </li>
        <li style={liStyle}>
          Keep the home show-ready each day with the beds made, counters clear
          and trash taken out.
        </li>
        <li style={liStyle}>
          Offer strong photos, video and virtual tours for buyers who are
          traveling or out of town.
        </li>
      </ul>
      <div style={tipBoxStyle}>
        <strong>Tip:</strong> be flexible with offer deadlines and closing dates
        too. A slightly longer timeline over the holidays is normal, and a
        flexible seller is attractive to buyers.
      </div>

      <h2 style={h2Style}>3. Holiday Decor: What Helps, What Hurts</h2>
      <p style={pStyle}>
        A little holiday warmth can make a home feel welcoming. Too much can
        distract from the home itself. The goal is for buyers to picture their
        own holidays here.
      </p>

      <h3 style={h3Style}>What helps</h3>
      <ul style={listStyle}>
        <li style={liStyle}>
          Simple, tasteful touches such as a wreath, soft white lights or one
          small tree.
        </li>
        <li style={liStyle}>
          Neutral colors that match your home's style.
        </li>
        <li style={liStyle}>
          Warm lighting inside, with every lamp and light turned on for showings.
        </li>
      </ul>

      <h3 style={h3Style}>What hurts</h3>
      <ul style={listStyle}>
        <li style={liStyle}>
          Large displays, inflatables or decorations that block walkways and
          hide your home's best features.
        </li>
        <li style={liStyle}>
          Heavy personal or religious decor that makes it harder for every buyer
          to picture themselves living there.
        </li>
        <li style={liStyle}>
          Clutter, cords and crowded surfaces that make rooms look smaller.
        </li>
        <li style={liStyle}>
          Strong holiday scents that can overwhelm buyers.
        </li>
      </ul>
      <p style={pStyle}>
        If you are taking listing photos, keep decor to a minimum. Photos stay
        online long after the holidays are over, and a clean, timeless look
        works all year.
      </p>

      <h2 style={h2Style}>4. Pricing for Fewer Competing Homes</h2>
      <p style={pStyle}>
        Fewer competing listings can work in your favor, but it is not a reason
        to overprice. Buyers still compare your home with recent sales, and an
        inflated price can keep your home sitting while the best early interest
        fades.
      </p>
      <p style={pStyle}>
        A smart price starts with recent comparable sales in your neighborhood
        or building, the homes currently for sale near you, and the condition
        and features of your home. When there is less competition, a
        well-priced home can attract attention quickly.
      </p>

      <h2 style={h2Style}>5. Talk to Jose About a January Plan</h2>
      <p style={pStyle}>
        You do not have to choose between listing right now and waiting until
        spring. Many sellers use the holidays to prepare, then list in early
        January when buyers return to the market with fresh plans for the new
        year. That way your home is ready, your photos are done and your price
        is set before the next wave of buyers starts looking.
      </p>
      <p style={pStyle}>
        As a South Florida real estate agent with Compass, I can look at your
        home, your neighborhood and your goals, and help you decide whether to
        list now or build a plan for January. No pressure and no obligation.
      </p>

      <div style={ctaBoxStyle}>
        <p style={ctaTitleStyle}>Thinking about selling?</p>
        <p style={ctaTextStyle}>
          Contact Jose to build a timing plan that fits your home and your
          schedule.
        </p>
        <a href="/contact" style={buttonStyle}>
          Plan My January Listing
        </a>
      </div>

      <p style={noteStyle}>
        This article is general information. Market conditions and timing vary
        by neighborhood and property.
      </p>
      <p style={noteStyle}>
        Jose Anzola is a South Florida real estate agent with Compass, helping
        homeowners and buyers across Miami-Dade and the surrounding area.
      </p>
    </main>
  )
}
