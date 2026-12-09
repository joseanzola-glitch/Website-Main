import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/articles/selling-miami-home-to-international-buyers')({
  head: () => ({
    meta: [
      { title: 'Selling Your Miami Home to International Buyers: What to Know | Jose Anzola' },
      {
        name: 'description',
        content: 'Thinking about selling your Miami home to international buyers? Learn who they are, how cash and financing work, what paperwork to expect, and how your listing reaches buyers abroad.',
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

      <p style={eyebrowStyle}>Seller Guide</p>
      <h1 style={h1Style}>Selling Your Miami Home to International Buyers: What to Know</h1>
      <p style={bylineStyle}>By Jose Anzola | Compass Real Estate | South Florida</p>

      <img
        src="/articlephoto6.jpg"
        alt="Miami skyline and waterfront homes at sunset"
        style={photoStyle}
      />

      <p style={introStyle}>
        Miami has always attracted buyers from around the world. If you are
        thinking about selling your Miami home to international buyers, it helps
        to know who they are, how they usually buy, and what to expect along the
        way. The process is very similar to any other sale, with a few extra
        steps worth planning for.
      </p>

      <h2 style={h2Style}>1. Who the International Buyers Are</h2>
      <p style={pStyle}>
        Florida is the top destination for international buyers of U.S. homes.
        According to the National Association of Realtors' 2026 international
        report, covering April 2025 through March 2026, Florida drew about 20%
        of foreign buyers nationwide, particularly buyers from Canada and Latin
        America. Nationwide, Canada, Mexico and China were the top three
        countries of origin.
      </p>
      <p style={pStyle}>
        It is also worth knowing that "international buyer" can mean different
        things:
      </p>
      <ul style={listStyle}>
        <li style={liStyle}>
          <strong>Buyers who live abroad</strong> and want a vacation home, a
          place for family, or an investment in Miami.
        </li>
        <li style={liStyle}>
          <strong>Recent immigrants and visa holders</strong> who already live
          in the U.S. NAR reports that this group made up more than half of
          foreign purchases nationwide.
        </li>
      </ul>
      <p style={pStyle}>
        Each type of buyer may have different goals, timelines and financing, so
        it pays to understand who is looking at your home.
      </p>

      <h2 style={h2Style}>2. Cash Purchases and Financing Basics</h2>
      <p style={pStyle}>
        International buyers are more likely to pay cash. NAR found that 48% of
        foreign buyers paid all cash, compared with 28% of all existing-home
        buyers. For a seller, a cash offer can be appealing because it removes
        the lender from the process.
      </p>
      <p style={pStyle}>
        Buyers who do finance often use loan programs designed for non-U.S.
        residents. These loans commonly ask for a larger down payment and extra
        documentation, and lenders may review the buyer's income, assets and
        credit differently than for a typical U.S. buyer.
      </p>
      <div style={tipBoxStyle}>
        <strong>Seller tip:</strong> whether an offer is cash or financed, look
        at the buyer's proof of funds or loan approval, not only the price. A
        strong offer is one that can actually close.
      </div>

      <h2 style={h2Style}>3. Timelines and Paperwork</h2>
      <p style={pStyle}>
        A sale to an international buyer can move just as quickly as any other,
        but some steps can take a little longer. Here is what to plan for:
      </p>
      <ul style={listStyle}>
        <li style={liStyle}>
          <strong>Funds from abroad:</strong> international wire transfers can
          take extra time, so ask the buyer's team how and when the money will
          arrive.
        </li>
        <li style={liStyle}>
          <strong>Identification and documents:</strong> title companies may ask
          for additional identification and information from the buyer.
        </li>
        <li style={liStyle}>
          <strong>Signing from overseas:</strong> some buyers sign remotely or
          through a representative, which can add steps to the closing.
        </li>
        <li style={liStyle}>
          <strong>Association approval:</strong> if you are selling a condo or a
          home in an HOA, the association may need to review the buyer, and
          that can affect timing.
        </li>
      </ul>
      <p style={pStyle}>
        Because requirements can vary, an experienced title company and real
        estate attorney are important members of the team. If you are not a U.S.
        resident yourself, talk to a tax professional early about how tax
        withholding rules may apply to your sale.
      </p>

      <h2 style={h2Style}>4. How Listings Reach Buyers Abroad</h2>
      <p style={pStyle}>
        Many international buyers begin their search online, often long before
        they visit Miami. That makes your listing's online presentation
        especially important. Here is what helps your home get noticed:
      </p>
      <ul style={listStyle}>
        <li style={liStyle}>
          <strong>Professional photos and video:</strong> buyers who cannot
          visit right away rely on strong visuals and virtual tours.
        </li>
        <li style={liStyle}>
          <strong>Clear details:</strong> accurate information on taxes,
          association fees, rental rules and building policies helps buyers
          decide with confidence.
        </li>
        <li style={liStyle}>
          <strong>Wide exposure:</strong> your home is listed on the MLS and
          shared on major listing websites, and I also promote it through
          Compass's marketing tools and my own online channels.
        </li>
        <li style={liStyle}>
          <strong>Agent networks:</strong> many international buyers work with
          their own agent, so connecting with agents who work with overseas
          clients can bring your home to the right people.
        </li>
      </ul>

      <h2 style={h2Style}>5. Working With Jose</h2>
      <p style={pStyle}>
        Selling to an international buyer does not have to feel complicated. As
        a South Florida real estate agent with Compass, I can help you price
        your home, present it well online, review offers carefully, and keep
        the sale on track through closing. If you or your buyers prefer Spanish,
        I can help in Spanish too.
      </p>
      <p style={pStyle}>
        If you are thinking about selling, I am happy to walk you through your
        options. There is no pressure and no obligation.
      </p>

      <div style={ctaBoxStyle}>
        <p style={ctaTitleStyle}>Thinking about selling your Miami home?</p>
        <p style={ctaTextStyle}>
          Contact Jose to talk through your timing, your price and how to reach
          the right buyers.
        </p>
        <a href="/contact" style={buttonStyle}>
          Talk to Jose
        </a>
      </div>

      <p style={noteStyle}>
        Source note: buyer statistics are from the National Association of
        Realtors' 2026 International Transactions in U.S. Residential Real
        Estate report (April 2025 to March 2026) and reflect nationwide data.
      </p>
      <p style={noteStyle}>
        This article is general information and is not legal, tax or financial
        advice. Please consult a licensed attorney and tax professional about
        your situation.
      </p>
      <p style={noteStyle}>
        Jose Anzola is a South Florida real estate agent with Compass, helping
        homeowners and buyers across Miami-Dade and the surrounding area.
      </p>
    </main>
  )
}
