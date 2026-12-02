
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/articles/selling-a-condo-in-miami')({
  head: () => ({
    meta: [
      {
        title: 'Selling a Condo in Miami: HOA Documents, Reserves and Buyer Questions | Jose Anzola',
      },
      {
        name: 'description',
        content:
          'Selling a condo in Miami? Learn which HOA documents to prepare, how reserves and special assessments affect buyers, and how to price your condo strategically.',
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
const pageStyle = {
  maxWidth: '740px',
  margin: '0 auto',
  padding: '56px 24px 80px',
}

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
  textTransform: 'uppercase' as const,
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
  marginTop: '44px',
  marginBottom: '14px',
}

const pStyle = {
  fontSize: '18px',
  lineHeight: 1.75,
  color: TEXT,
  marginBottom: '20px',
}

const introStyle = {
  ...pStyle,
  fontSize: '20px',
  color: DARK,
}

const listStyle = {
  listStyleType: 'disc' as const,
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
  textAlign: 'center' as const,
}

const ctaTitleStyle = {
  fontSize: '24px',
  fontWeight: 700,
  color: DARK,
  marginBottom: '10px',
}

const ctaTextStyle = {
  fontSize: '17px',
  lineHeight: 1.6,
  color: TEXT,
  marginBottom: '24px',
}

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

const noteStyle = {
  fontSize: '14px',
  color: GRAY,
  marginTop: '32px',
  lineHeight: 1.6,
}

function ArticlePage() {
  return (
    <main style={pageStyle}>
      <a href="/articles" style={backLinkStyle}>
        ← All Articles
      </a>

      <p style={eyebrowStyle}>Miami Condo Seller Guide</p>

      <h1 style={h1Style}>
        Selling a Condo in Miami: HOA Documents, Reserves and What Buyers Ask
        For
      </h1>

      <p style={bylineStyle}>
        By Jose Anzola | Compass Real Estate | South Florida
      </p>

      <img
        src="/articlephoto5.jpg"
        alt="Beautiful modern Miami condominium living room with floor-to-ceiling windows and a waterfront view"
        style={photoStyle}
      />

      <p style={introStyle}>
        Selling a condo in Miami involves more than choosing the right price
        and preparing your property for listing. Unlike selling a single-family
        home, a condo sale also requires buyers to evaluate the building, its
        financial health, association rules, and overall condition.
      </p>

      <p style={pStyle}>
        Today's condo buyers are paying close attention to these details before
        making an offer. They want to understand the association's financial
        stability, whether the building has upcoming repairs, and what
        restrictions could affect their ability to use or rent the property.
      </p>

      <p style={pStyle}>
        If you're thinking about selling a condo in Miami, getting these
        details organized early can help prevent delays, build buyer confidence,
        and make your property more attractive in a competitive market.
      </p>

      <p style={pStyle}>
        Here's what every Miami condo seller should know before listing.
      </p>

      <h2 style={h2Style}>
        1. Gather Your Condo Association Documents Early
      </h2>

      <p style={pStyle}>
        One of the first things buyers and their lenders may request is
        information about your condominium association. Having these documents
        available before listing can make the transaction smoother and help
        answer questions quickly.
      </p>

      <p style={pStyle}>
        Some of the most commonly requested documents include:
      </p>

      <ul style={listStyle}>
        <li style={liStyle}>
          <strong>Condominium declaration and bylaws:</strong> These explain
          the association's governing structure, ownership responsibilities,
          and general rules.
        </li>
        <li style={liStyle}>
          <strong>Association budget:</strong> Provides an overview of the
          building's income, expenses, and financial planning.
        </li>
        <li style={liStyle}>
          <strong>Financial statements:</strong> Help buyers understand the
          association's financial position.
        </li>
        <li style={liStyle}>
          <strong>Meeting minutes:</strong> Give buyers insight into
          discussions about building maintenance, repairs, upcoming projects,
          and other important decisions.
        </li>
        <li style={liStyle}>
          <strong>Condominium association questionnaire:</strong> Often
          requested by lenders to evaluate the building's eligibility for
          financing.
        </li>
        <li style={liStyle}>
          <strong>Insurance information:</strong> Includes details about the
          association's master insurance policy and coverage.
        </li>
      </ul>

      <p style={pStyle}>
        You may also want to have your most recent maintenance statements and
        information about any outstanding assessments available.
      </p>

      <div style={tipBoxStyle}>
        <strong>Seller tip:</strong> Don't wait until you have an accepted
        offer to start gathering your condo documents. Preparing them early
        can help avoid unnecessary back-and-forth during the transaction.
      </div>

      <h2 style={h2Style}>
        2. Understand Your Building's Budget, Reserves and Special Assessments
      </h2>

      <p style={pStyle}>
        A condo's value is influenced not only by the unit itself but also by
        the financial health of the building.
      </p>

      <p style={pStyle}>
        Buyers are increasingly interested in understanding how well an
        association manages its finances, particularly when it comes to
        maintenance, repairs, and long-term building expenses.
      </p>

      <p style={pStyle}>
        <strong>Association Budget</strong>
      </p>

      <p style={pStyle}>
        Buyers may review the annual budget to understand the building's
        operating expenses, maintenance costs, and financial obligations.
        They may also compare monthly association fees with similar buildings
        in the area.
      </p>

      <p style={pStyle}>
        <strong>Reserve Funds</strong>
      </p>

      <p style={pStyle}>
        Reserves are funds set aside for major repairs and future replacements,
        such as roofs, elevators, structural components, and other shared
        building systems.
      </p>

      <p style={pStyle}>
        Buyers want to know whether the association has sufficient reserves to
        cover anticipated expenses or whether additional funding may be needed.
      </p>

      <p style={pStyle}>
        Florida condominium buildings may also be subject to specific
        structural inspection and reserve funding requirements. Depending on
        the building's age, size, location, and applicable exemptions, these
        requirements can have a significant impact on association finances.
      </p>

      <p style={pStyle}>
        <strong>Special Assessments</strong>
      </p>

      <p style={pStyle}>
        A special assessment is an additional charge that the association may
        impose on unit owners to cover unexpected expenses or major projects.
      </p>

      <p style={pStyle}>
        Buyers will likely want to know whether there are current assessments,
        upcoming assessments, or recently completed projects that could affect
        their ownership costs.
      </p>

      <div style={tipBoxStyle}>
        <strong>Seller tip:</strong> Be prepared to explain any current or
        upcoming special assessments. Buyers will want to understand the
        amount, purpose, payment schedule, and whether any balance will remain
        after closing.
      </div>

      <h2 style={h2Style}>
        3. Know the Building Rules That Could Affect Buyers
      </h2>

      <p style={pStyle}>
        Every condominium has its own rules and restrictions. For some buyers,
        these details can be just as important as the property's location,
        layout, and price.
      </p>

      <p style={pStyle}>
        Before listing your condo, familiarize yourself with the association's
        policies, particularly in these areas:
      </p>

      <p style={pStyle}>
        <strong>Rental Restrictions</strong>
      </p>

      <p style={pStyle}>
        Some buildings allow immediate rentals, while others have minimum
        ownership periods, annual rental limits, or restrictions on short-term
        rentals.
      </p>

      <p style={pStyle}>
        These rules can significantly affect investors and buyers who may
        want to rent out the property in the future.
      </p>

      <p style={pStyle}>
        <strong>Pet Policies</strong>
      </p>

      <p style={pStyle}>
        Pet restrictions vary between associations. Some buildings limit the
        number, size, or type of pets permitted.
      </p>

      <p style={pStyle}>
        If your condo is in a pet-friendly building, this may be a selling
        point worth highlighting.
      </p>

      <p style={pStyle}>
        <strong>Buyer Approval Requirements</strong>
      </p>

      <p style={pStyle}>
        Some condominium associations require buyers to complete an
        application, submit financial information, pay an application fee, or
        attend an interview before receiving approval.
      </p>

      <p style={pStyle}>
        Understanding the application process and expected timeline can help
        buyers plan ahead.
      </p>

      <p style={pStyle}>
        <strong>Financing Restrictions</strong>
      </p>

      <p style={pStyle}>
        Not every condominium building qualifies for every type of mortgage
        financing. Lenders may evaluate the association's financial condition,
        insurance coverage, owner-occupancy levels, litigation, and other
        building-related factors.
      </p>

      <p style={pStyle}>
        If financing is limited, it could reduce the pool of eligible buyers.
      </p>

      <div style={tipBoxStyle}>
        <strong>Seller tip:</strong> Make sure you know the building's rental
        restrictions, pet policies, and buyer application requirements before
        advertising your condo. These details can help attract buyers who are
        a good fit for the property.
      </div>

      <h2 style={h2Style}>
        4. Price Your Condo Based on Sales in the Same Building
      </h2>

      <p style={pStyle}>
        When determining the right asking price, looking at nearby condos is
        a good starting point, but it shouldn't be the only consideration.
      </p>

      <p style={pStyle}>
        Two units in the same neighborhood can have very different values
        depending on their building, floor, views, condition, amenities, and
        monthly association fees.
      </p>

      <p style={pStyle}>
        For a more accurate pricing strategy, it's important to review recent
        comparable sales, especially units within the same building.
      </p>

      <p style={pStyle}>
        Consider the following factors:
      </p>

      <ul style={listStyle}>
        <li style={liStyle}>
          <strong>Recent closed sales:</strong> What have buyers actually paid
          for similar units?
        </li>
        <li style={liStyle}>
          <strong>Floor and views:</strong> Higher floors, waterfront views,
          and desirable exposures may influence value.
        </li>
        <li style={liStyle}>
          <strong>Unit condition:</strong> Updated kitchens, bathrooms,
          flooring, and overall presentation can make a difference.
        </li>
        <li style={liStyle}>
          <strong>Square footage and layout:</strong> Functional floor plans
          and usable living space are important considerations.
        </li>
        <li style={liStyle}>
          <strong>Association fees:</strong> Buyers often compare monthly
          costs between competing buildings.
        </li>
        <li style={liStyle}>
          <strong>Building condition:</strong> Maintenance history, reserves,
          insurance, and upcoming assessments can influence buyer interest.
        </li>
      </ul>

      <p style={pStyle}>
        It's also important to consider how long comparable properties have
        been on the market and whether sellers have had to reduce their asking
        prices.
      </p>

      <p style={pStyle}>
        A well-supported asking price can attract serious buyers while helping
        you avoid unnecessary time on the market.
      </p>

      <div style={tipBoxStyle}>
        <strong>Pricing tip:</strong> A condo's value is not determined by
        square footage alone. Recent sales within the same building can provide
        a much clearer picture of what buyers are willing to pay.
      </div>

      <h2 style={h2Style}>
        5. Get the Right Guidance Before Listing Your Miami Condo
      </h2>

      <p style={pStyle}>
        Selling a condominium requires preparation beyond cleaning, staging,
        and professional photography. The association's financial condition,
        building requirements, and documentation can all influence how
        smoothly your sale progresses.
      </p>

      <p style={pStyle}>
        Taking the time to organize these details before listing can help you
        identify potential concerns, answer buyer questions confidently, and
        position your property more effectively.
      </p>

      <p style={pStyle}>
        If you're considering selling your condo in Miami, Jose Anzola can
        help you understand the local market, evaluate comparable sales, and
        develop a strategy based on your building and property's unique
        characteristics.
      </p>

      <p style={pStyle}>
        Whether you're selling a waterfront condo, an investment property, or
        your primary residence, having the right information from the
        beginning can make a meaningful difference.
      </p>

      <div style={ctaBoxStyle}>
        <p style={ctaTitleStyle}>Thinking About Selling Your Condo in Miami?</p>

        <p style={ctaTextStyle}>
          Contact Jose Anzola to discuss your property, understand what buyers
          are looking for, and find out what your condo could be worth in
          today's market.
        </p>

        <a href="/contact" style={buttonStyle}>
          Talk to Jose About Your Condo
        </a>
      </div>

      <p style={noteStyle}>
        This article is general information and is not legal, tax, or financial
        advice. Condominium requirements and association rules vary by building.
        Sellers should verify applicable requirements and documents with their
        condominium association and qualified professionals.
      </p>

      <p style={noteStyle}>
        Jose Anzola is a South Florida real estate agent with Compass, helping
        homeowners and buyers across Miami-Dade and the surrounding area.
      </p>
    </main>
  )
}
