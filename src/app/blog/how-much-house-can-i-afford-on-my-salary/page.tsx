import type { Metadata } from 'next'
import ArticleFooter from '@/components/ArticleFooter'
import ArticleMeta from '@/components/ArticleMeta'

export const metadata: Metadata = {
  title: { absolute: 'How Much House Can I Afford on My Salary? 2026 Take-Home Pay Math' },
  description:
    'On a $75,000 salary the 28% rule allows a $1,750 house payment, which is 34% to 38% of your 2026 take-home pay. See prices by salary and all 50 states.',
  alternates: { canonical: '/blog/how-much-house-can-i-afford-on-my-salary' },
  keywords:
    'how much house can I afford on my salary, how much house can I afford based on take home pay, 28/36 rule take home pay, how much house can I afford making 75k, how much house can I afford with 100k salary, mortgage percentage of take home pay, house affordability by state',
  openGraph: {
    type: 'article',
    url: '/blog/how-much-house-can-i-afford-on-my-salary',
    images: [{ url: '/og/blog/how-much-house-can-i-afford-on-my-salary', width: 1200, height: 630 }],
    title: 'How Much House Can I Afford on My Salary? 2026 Take-Home Pay Math',
    description:
      'Lenders use gross pay. Your budget runs on net pay. At $75,000, a $1,750 payment is 34.1% of take-home in Texas and 37.8% in Oregon. All 50 states compared.',
  },
}

const p = { fontSize: '1.0625rem', lineHeight: 1.75, color: '#1e293b', marginBottom: '1.5rem' } as const
const h2 = { fontSize: '1.375rem', fontWeight: 700, color: '#1e293b', marginTop: '2.5rem', marginBottom: '0.75rem' } as const
const h3 = { fontSize: '1.125rem', fontWeight: 600, color: '#1e293b', marginTop: '1.5rem', marginBottom: '0.75rem' } as const
const link = { color: '#2563eb', textDecoration: 'underline' } as const
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const
const ul = { fontSize: '1.0625rem', lineHeight: 1.75, color: '#1e293b', marginBottom: '1.5rem', paddingLeft: '1.5rem' } as const
const li = { marginBottom: '0.5rem' } as const
const table = { width: '100%', borderCollapse: 'collapse', fontSize: '0.9375rem', border: '1px solid #e2e8f0' } as const
const th = { padding: '0.75rem 1rem', textAlign: 'left', borderBottom: '2px solid #e2e8f0', fontWeight: 600, color: '#1e293b' } as const
const thR = { ...th, textAlign: 'right' } as const
const td = { padding: '0.625rem 1rem', borderBottom: '1px solid #e2e8f0', color: '#475569' } as const
const tdR = { ...td, textAlign: 'right', fontFamily: "'JetBrains Mono', monospace" } as const
const mono = {
  background: '#f8fafc',
  border: '1px solid #e2e8f0',
  borderRadius: '8px',
  padding: '1rem 1.25rem',
  marginBottom: '1.5rem',
  fontFamily: "'JetBrains Mono', monospace",
  fontSize: '0.9375rem',
  color: '#1e293b',
  lineHeight: 1.8,
  overflowX: 'auto',
} as const
const note = { fontSize: '0.875rem', lineHeight: 1.6, color: '#94a3b8', marginBottom: '1.5rem' } as const

// Rows from this site's calculator: single filer, standard deduction, 2026 figures.
// Price assumes a 30-year fixed loan at 7.15%, 20% down, taxes and insurance at 1.5% of price a year.
const bySalary: [string, string, string, string, string, string, string][] = [
  ['$50,000', '$1,166.67', '$3,529.58', '33.1%', '$3,422.03', '34.1%', '$175,353'],
  ['$60,000', '$1,400.00', '$4,199.17', '33.3%', '$4,040.98', '34.6%', '$210,423'],
  ['$75,000', '$1,750.00', '$5,132.71', '34.1%', '$4,873.32', '35.9%', '$263,029'],
  ['$100,000', '$2,333.33', '$6,598.33', '35.4%', '$6,145.20', '38.0%', '$350,706'],
  ['$125,000', '$2,916.67', '$8,058.63', '36.2%', '$7,411.74', '39.4%', '$438,382'],
  ['$150,000', '$3,500.00', '$9,482.58', '36.9%', '$8,641.95', '40.5%', '$526,058'],
]

const take25: [string, string, string, string, string][] = [
  ['$50,000', '$882.40', '$132,626', '$855.51', '$128,585'],
  ['$60,000', '$1,049.79', '$157,786', '$1,010.25', '$151,842'],
  ['$75,000', '$1,283.18', '$192,865', '$1,218.33', '$183,118'],
  ['$100,000', '$1,649.58', '$247,936', '$1,536.30', '$230,909'],
  ['$125,000', '$2,014.66', '$302,808', '$1,852.93', '$278,501'],
  ['$150,000', '$2,370.65', '$356,314', '$2,160.49', '$324,726'],
]

// $75,000 salary in every state, sorted by monthly take-home.
const allStates: [string, string, string, string, string, string][] = [
  ['Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington, Wyoming', '', '$5,132.71', '34.1%', '$1,283.18', '$192,865'],
  ['North Dakota', 'north-dakota', '$5,022.15', '34.8%', '$1,255.54', '$188,710'],
  ['Ohio', 'ohio', '$5,020.53', '34.9%', '$1,255.13', '$188,649'],
  ['Arizona', 'arizona', '$5,006.88', '35.0%', '$1,251.72', '$188,136'],
  ['Louisiana', 'louisiana', '$4,976.46', '35.2%', '$1,244.11', '$186,993'],
  ['Indiana', 'indiana', '$4,942.08', '35.4%', '$1,235.52', '$185,702'],
  ['Iowa', 'iowa', '$4,941.44', '35.4%', '$1,235.36', '$185,678'],
  ['Pennsylvania', 'pennsylvania', '$4,940.83', '35.4%', '$1,235.21', '$185,655'],
  ['Rhode Island', 'rhode-island', '$4,931.30', '35.5%', '$1,232.83', '$185,297'],
  ['North Carolina', 'north-carolina', '$4,925.73', '35.5%', '$1,231.43', '$185,087'],
  ['Vermont', 'vermont', '$4,923.47', '35.5%', '$1,230.87', '$185,002'],
  ['New Jersey', 'new-jersey', '$4,911.77', '35.6%', '$1,227.94', '$184,563'],
  ['Colorado', 'colorado', '$4,911.24', '35.6%', '$1,227.81', '$184,543'],
  ['New Mexico', 'new-mexico', '$4,909.37', '35.6%', '$1,227.34', '$184,472'],
  ['Arkansas', 'arkansas', '$4,903.16', '35.7%', '$1,225.79', '$184,239'],
  ['Missouri', 'missouri', '$4,900.26', '35.7%', '$1,225.07', '$184,130'],
  ['Nebraska', 'nebraska', '$4,895.92', '35.7%', '$1,223.98', '$183,967'],
  ['Kentucky', 'kentucky', '$4,893.24', '35.8%', '$1,223.31', '$183,866'],
  ['Wisconsin', 'wisconsin', '$4,892.11', '35.8%', '$1,223.03', '$183,824'],
  ['West Virginia', 'west-virginia', '$4,886.75', '35.8%', '$1,221.69', '$183,623'],
  ['South Carolina', 'south-carolina', '$4,882.68', '35.8%', '$1,220.67', '$183,470'],
  ['Oklahoma', 'oklahoma', '$4,876.68', '35.9%', '$1,219.17', '$183,244'],
  ['California', 'california', '$4,873.32', '35.9%', '$1,218.33', '$183,118'],
  ['Michigan', 'michigan', '$4,867.08', '36.0%', '$1,216.77', '$182,884'],
  ['Mississippi', 'mississippi', '$4,866.14', '36.0%', '$1,216.54', '$182,848'],
  ['Georgia', 'georgia', '$4,860.23', '36.0%', '$1,215.06', '$182,626'],
  ['Montana', 'montana', '$4,856.24', '36.0%', '$1,214.06', '$182,476'],
  ['Utah', 'utah', '$4,851.46', '36.1%', '$1,212.86', '$182,296'],
  ['Maryland', 'maryland', '$4,850.30', '36.1%', '$1,212.58', '$182,253'],
  ['Idaho', 'idaho', '$4,840.78', '36.2%', '$1,210.19', '$181,895'],
  ['Alabama', 'alabama', '$4,833.96', '36.2%', '$1,208.49', '$181,639'],
  ['Virginia', 'virginia', '$4,833.13', '36.2%', '$1,208.28', '$181,608'],
  ['Kansas', 'kansas', '$4,831.21', '36.2%', '$1,207.80', '$181,536'],
  ['Minnesota', 'minnesota', '$4,828.59', '36.2%', '$1,207.15', '$181,437'],
  ['Connecticut', 'connecticut', '$4,826.46', '36.3%', '$1,206.61', '$181,357'],
  ['Delaware', 'delaware', '$4,824.25', '36.3%', '$1,206.06', '$181,274'],
  ['New York', 'new-york', '$4,823.89', '36.3%', '$1,205.97', '$181,260'],
  ['Illinois', 'illinois', '$4,823.33', '36.3%', '$1,205.83', '$181,240'],
  ['Massachusetts', 'massachusetts', '$4,820.21', '36.3%', '$1,205.05', '$181,122'],
  ['Maine', 'maine', '$4,813.58', '36.4%', '$1,203.40', '$180,873'],
  ['Hawaii', 'hawaii', '$4,694.41', '37.3%', '$1,173.60', '$176,395'],
  ['Oregon', 'oregon', '$4,630.93', '37.8%', '$1,157.73', '$174,010'],
]

export default function HowMuchHouseCanIAfford() {
  return (
    <article style={{ maxWidth: '800px', margin: '0 auto' }}>
      <nav className="crumbs" aria-label="Breadcrumb">
        <a href="/">Home</a>
        <span className="sep">/</span>
        <a href="/blog">Guides</a>
      </nav>
      {/* Hero SVG */}
      <div style={{ marginBottom: '2rem' }}>
        <svg
          viewBox="0 0 600 200"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: '100%', height: 'auto', borderRadius: '12px' }}
          role="img"
          aria-label="A paycheck split into a house payment slice and the rest of the budget, next to a house outline"
        >
          <rect width="600" height="200" rx="12" fill="#059669" />
          <rect x="20" y="20" width="560" height="160" rx="8" fill="rgba(255,255,255,0.1)" />
          {/* House */}
          <polygon points="60,100 130,45 200,100" fill="rgba(255,255,255,0.3)" />
          <rect x="75" y="100" width="110" height="65" rx="3" fill="rgba(255,255,255,0.2)" />
          <rect x="118" y="125" width="24" height="40" rx="2" fill="rgba(255,255,255,0.45)" />
          <rect x="88" y="112" width="20" height="18" rx="2" fill="rgba(255,255,255,0.4)" />
          <rect x="152" y="112" width="20" height="18" rx="2" fill="rgba(255,255,255,0.4)" />
          {/* Arrow */}
          <line x1="215" y1="105" x2="255" y2="105" stroke="rgba(255,255,255,0.6)" strokeWidth="3" />
          <polygon points="255,97 270,105 255,113" fill="rgba(255,255,255,0.6)" />
          {/* Paycheck bar */}
          <text x="420" y="50" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff" fontFamily="sans-serif">$75,000 SALARY, MONTHLY</text>
          <rect x="285" y="65" width="270" height="34" rx="5" fill="rgba(255,255,255,0.2)" />
          <rect x="285" y="65" width="76" height="34" rx="5" fill="rgba(255,255,255,0.6)" />
          <text x="323" y="87" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46" fontFamily="monospace">28%</text>
          <text x="458" y="87" textAnchor="middle" fontSize="11" fill="#fff" fontFamily="sans-serif">Gross $6,250</text>
          <rect x="285" y="112" width="222" height="34" rx="5" fill="rgba(255,255,255,0.2)" />
          <rect x="285" y="112" width="76" height="34" rx="5" fill="rgba(255,255,255,0.6)" />
          <text x="323" y="134" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46" fontFamily="monospace">34%</text>
          <text x="434" y="134" textAnchor="middle" fontSize="11" fill="#fff" fontFamily="sans-serif">Take-home $5,133</text>
          <text x="420" y="168" textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.75)" fontFamily="sans-serif">Same $1,750 payment, bigger bite</text>
        </svg>
      </div>

      <h1
        style={{
          fontSize: 'clamp(1.75rem, 3.5vw, 2.25rem)',
          fontWeight: 700,
          lineHeight: 1.2,
          color: '#1e293b',
          marginBottom: '0.5rem',
        }}
      >
        How Much House Can I Afford on My Salary? 2026 Take-Home Pay Math
      </h1>

      <ArticleMeta slug="how-much-house-can-i-afford-on-my-salary" />

      {/* In short */}
      <div
        style={{
          background: '#fffbeb',
          border: '1px solid #fde68a',
          borderRadius: '12px',
          padding: '1.25rem 1.5rem',
          marginBottom: '2rem',
        }}
      >
        <p style={{ fontSize: '0.8125rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#b45309', marginBottom: '0.5rem' }}>
          In short
        </p>
        <p style={{ fontSize: '1.0625rem', lineHeight: 1.7, color: '#1e293b', margin: 0 }}>
          The common 28% rule lets you spend about <strong>28% of your gross monthly pay</strong> on the full house payment. On a $75,000 salary that is <strong>$1,750 a month</strong>, which buys roughly a <strong>$263,000 home</strong> at a 7.15% rate with 20% down. But $1,750 is <strong>34.1% of your 2026 take-home pay</strong> in Texas and 37.8% in Oregon. If you want the payment to stay at 25% of what actually lands in your account, aim closer to <strong>$175,000 to $193,000</strong>.
        </p>
      </div>

      <p style={p}>
        Every house affordability calculator starts with your salary. Your lender does too. The problem is that you never see your salary. You see your paycheck, after federal income tax, Social Security, Medicare, and state tax have come out. A payment that looks comfortable as a share of gross pay can feel tight when you hold it up against net pay.
      </p>

      <p style={p}>
        This guide does what most affordability guides skip. It runs the rules lenders use against your real take-home pay, salary by salary and state by state, so you can pick a payment you can live with, not only one you can qualify for. All take-home figures come from this site&rsquo;s own paycheck calculator for a single filer who takes the 2026 standard deduction of $16,100 and has no pre-tax deductions unless a section says otherwise.
      </p>

      <h2 style={h2}>What is the 28/36 rule, and is it based on gross or net pay?</h2>

      <p style={p}>
        The 28/36 rule is a rule of thumb, not a law. It says your housing payment should be no more than 28% of your gross monthly income, and all of your monthly debt payments together, housing included, should be no more than 36%. The housing payment here means principal, interest, property taxes, and homeowners insurance, often shortened to PITI.
      </p>

      <p style={p}>
        Both numbers use gross pay. The Consumer Financial Protection Bureau defines your debt-to-income ratio as all your monthly debt payments divided by your gross monthly income, which it describes as what you earn before taxes and other deductions come out{' '}
        <a href="https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-to-income-ratio-en-1791/" {...ext} style={link}>
          (CFPB, What is a debt-to-income ratio?)
        </a>
        . The CFPB also notes that different loan products and lenders set different limits.
      </p>

      <p style={p}>
        Lenders often allow more than 36%. Fannie Mae, which buys a large share of U.S. mortgages, caps total debt-to-income at 36% for manually underwritten loans, up to 45% for borrowers who meet its credit score and cash reserve requirements, and up to 50% for loans run through its automated Desktop Underwriter system{' '}
        <a href="https://selling-guide.fanniemae.com/sel/b3-6-02/debt-income-ratios" {...ext} style={link}>
          (Fannie Mae Selling Guide B3-6-02)
        </a>
        . So the amount a lender approves can be far larger than the amount the 28/36 rule suggests. That gap is exactly why your take-home pay matters.
      </p>

      <h2 style={h2}>How much house can I afford on my salary?</h2>

      <p style={p}>
        The table below applies the 28% rule to six salaries. It then shows what that payment means against your actual monthly take-home pay in a state with no income tax (Texas) and in California. The last column turns the 28% payment into a home price.
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Salary</th>
              <th style={thR}>28% of gross (monthly)</th>
              <th style={thR}>Take-home, Texas</th>
              <th style={thR}>Share of take-home</th>
              <th style={thR}>Take-home, California</th>
              <th style={thR}>Share of take-home</th>
              <th style={thR}>Home price at 28%</th>
            </tr>
          </thead>
          <tbody>
            {bySalary.map(([sal, g28, tx, txPct, ca, caPct, price], i) => (
              <tr key={sal} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={{ ...td, fontWeight: 600, color: '#1e293b' }}>{sal}</td>
                <td style={tdR}>{g28}</td>
                <td style={tdR}>{tx}</td>
                <td style={{ ...tdR, color: '#dc2626' }}>{txPct}</td>
                <td style={tdR}>{ca}</td>
                <td style={{ ...tdR, color: '#dc2626' }}>{caPct}</td>
                <td style={{ ...tdR, fontWeight: 600, color: '#1e293b' }}>{price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        Take-home from this site&rsquo;s calculator, 2026, single filer, standard deduction, no pre-tax deductions. Home price assumes a 30-year fixed loan at 7.15%, 20% down, and property taxes plus insurance equal to 1.5% of the price per year.
      </p>

      <p style={p}>
        Notice the pattern. The 28% payment never stays at 28% of what you take home. At $50,000 it is about a third of your net pay. At $150,000 in California it is more than 40%, because higher earners pay a larger share of their income in tax. The higher your salary and the higher your state&rsquo;s tax, the more the gross-pay rule understates how much of your paycheck the house will eat.
      </p>

      <p style={p}>
        The 7.15% rate is the Freddie Mac average for a 30-year fixed mortgage as of December 17, 2026{' '}
        <a href="https://www.freddiemac.com/pmms" {...ext} style={link}>
          (Freddie Mac Primary Mortgage Market Survey)
        </a>
        . Your rate will depend on your credit, down payment, and the week you lock. The tax and insurance figure is an assumption to keep the math simple. Swap in your county&rsquo;s property tax rate and a real insurance quote before you shop.
      </p>

      <h2 style={h2}>What percentage of take-home pay should go to a mortgage?</h2>

      <p style={p}>
        There is no official answer, but a common conservative target is 25% of take-home pay for the whole house payment. The reasoning is simple. Your take-home pay is what has to cover the mortgage, food, a car, childcare, retirement savings, and the repairs every house needs. Keeping housing at a quarter of that leaves room for the rest.
      </p>

      <p style={p}>
        Here is what 25% of take-home buys at the same six salaries:
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Salary</th>
              <th style={thR}>25% of take-home, Texas</th>
              <th style={thR}>Home price, Texas</th>
              <th style={thR}>25% of take-home, California</th>
              <th style={thR}>Home price, California</th>
            </tr>
          </thead>
          <tbody>
            {take25.map(([sal, tx, txP, ca, caP], i) => (
              <tr key={sal} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={{ ...td, fontWeight: 600, color: '#1e293b' }}>{sal}</td>
                <td style={tdR}>{tx}</td>
                <td style={{ ...tdR, fontWeight: 600, color: '#1e293b' }}>{txP}</td>
                <td style={tdR}>{ca}</td>
                <td style={{ ...tdR, fontWeight: 600, color: '#1e293b' }}>{caP}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>Same assumptions as the table above. Monthly payment includes principal, interest, property taxes, and insurance.</p>

      <p style={p}>
        At $75,000 in Texas, the 28% rule points to a $263,029 home. The 25%-of-take-home rule points to $192,865. That is a $70,164 difference in price from the same salary, and it comes entirely from whether you measure against gross pay or net pay. Neither number is wrong. One is the most a careful lender might want you to spend. The other is what a careful household might want to spend.
      </p>

      <h2 style={h2}>Worked example: $75,000 salary in Texas, from gross pay to home price</h2>

      <p style={p}>
        Here is every step, so you can repeat it with your own numbers. First, the paycheck. These are the 2026 federal figures: a $16,100 standard deduction, brackets of 10% to $12,400, 12% to $50,400, and 22% to $105,700, Social Security at 6.2% up to $184,500, and Medicare at 1.45%{' '}
        <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" {...ext} style={link}>
          (IRS Rev. Proc. 2025-32)
        </a>{' '}
        <a href="https://www.ssa.gov/oact/cola/cbb.html" {...ext} style={link}>
          (SSA, Contribution and Benefit Base)
        </a>
        . Texas has no state income tax.
      </p>

      <div style={mono}>
        <strong>Step 1: Federal income tax (annual)</strong>
        <br />
        Taxable income: $75,000 &minus; $16,100 = $58,900
        <br />
        10% &times; $12,400 = $1,240.00
        <br />
        12% &times; ($50,400 &minus; $12,400) = $4,560.00
        <br />
        22% &times; ($58,900 &minus; $50,400) = $1,870.00
        <br />
        Federal income tax = <strong>$7,670.00</strong>
        <br />
        <br />
        <strong>Step 2: FICA (annual)</strong>
        <br />
        Social Security: $75,000 &times; 6.2% = $4,650.00
        <br />
        Medicare: $75,000 &times; 1.45% = $1,087.50
        <br />
        <br />
        <strong>Step 3: Monthly take-home</strong>
        <br />
        Gross: $75,000 &divide; 12 = $6,250.00
        <br />
        Taxes: ($7,670 + $4,650 + $1,087.50) &divide; 12 = $1,117.29
        <br />
        Take-home: $6,250.00 &minus; $1,117.29 = <strong>$5,132.71</strong>
        <br />
        <br />
        <strong>Step 4: Payment budgets</strong>
        <br />
        28% of gross: $6,250.00 &times; 28% = $1,750.00
        <br />
        As a share of take-home: $1,750.00 &divide; $5,132.71 = 34.1%
        <br />
        25% of take-home: $5,132.71 &times; 25% = $1,283.18
        <br />
        <br />
        <strong>Step 5: Payment to price (7.15%, 30 years, 20% down)</strong>
        <br />
        Monthly P&amp;I per $1 borrowed = 0.0067541
        <br />
        Cost per $1 of price = (0.80 &times; 0.0067541) + (1.5% &divide; 12)
        <br />
        = 0.0054033 + 0.0012500 = 0.0066533
        <br />
        Price at $1,750: $1,750 &divide; 0.0066533 = <strong>$263,029</strong>
        <br />
        Check: loan $210,423 &rarr; P&amp;I $1,421.21 + taxes and insurance $328.79 = $1,750.00
      </div>

      <p style={p}>
        After a $1,750 house payment, this buyer has $3,382.71 a month left for everything else. In California at the same salary, the leftover is $3,123.32. In Oregon it is $2,880.93. Same salary, same house, $501.78 a month less breathing room in Oregon than in Texas, purely from state income tax. You can see where that money goes on the{' '}
        <a href="/texas" style={link}>Texas paycheck calculator</a> and the{' '}
        <a href="/oregon" style={link}>Oregon paycheck calculator</a>.
      </p>

      <h2 style={h2}>How does your state change what you can afford?</h2>

      <p style={p}>
        Lenders do not care which state taxes your wages. A $75,000 salary qualifies for the same payment in Florida and in Oregon. Your budget cares a lot. This table runs a $75,000 salary through all 50 states and shows how much of your take-home a $1,750 payment would claim, plus what 25% of take-home buys.
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>State</th>
              <th style={thR}>Monthly take-home</th>
              <th style={thR}>$1,750 as share of take-home</th>
              <th style={thR}>25% of take-home</th>
              <th style={thR}>Home price at 25%</th>
            </tr>
          </thead>
          <tbody>
            {allStates.map(([name, slug, mt, pct, b25, price], i) => (
              <tr key={name} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={{ ...td, color: '#1e293b' }}>
                  {slug ? (
                    <a href={`/${slug}`} style={{ color: '#2563eb', textDecoration: 'none' }}>{name}</a>
                  ) : (
                    name
                  )}
                </td>
                <td style={tdR}>{mt}</td>
                <td style={{ ...tdR, color: '#dc2626' }}>{pct}</td>
                <td style={tdR}>{b25}</td>
                <td style={{ ...tdR, fontWeight: 600, color: '#1e293b' }}>{price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        $75,000 salary, 2026, single filer, standard deduction, state income tax only (no city or county income tax). Home price uses the same loan assumptions as above.
      </p>

      <p style={p}>
        The spread is $18,855 in home price between the nine no-income-tax states and Oregon. That is real money, but it is smaller than the gap between the 28% and 25% rules. The bigger lesson is that in every state, the lender&rsquo;s 28% payment takes more than a third of your take-home pay. If you live in a city with its own income tax, such as New York City or several Ohio and Pennsylvania cities, your take-home is lower still. Our guide to{' '}
        <a href="/blog/local-income-taxes-2026" style={link}>local income taxes</a> covers those. For the full tax picture at this salary, see{' '}
        <a href="/blog/75000-salary-after-taxes-by-state" style={link}>$75,000 salary after taxes by state</a>.
      </p>

      <h2 style={h2}>Does a 401(k) contribution lower how much house you can afford?</h2>

      <p style={p}>
        Not on paper. Lenders count your gross pay, so a 401(k) deferral does not shrink your qualifying income. It does shrink your paycheck, and that is the part that pays the mortgage.
      </p>

      <p style={p}>
        At $75,000 in Texas, putting 6% into a traditional 401(k) moves $375 a month into your retirement account. Because it also lowers your federal income tax, your take-home drops by less than that: from $5,132.71 to $4,840.21, or $292.50 a month. Add $3,000 a year of pre-tax health insurance premiums and take-home falls to $4,664.33. Now the same $1,750 house payment is 37.5% of your paycheck instead of 34.1%. The{' '}
        <a href="/blog/how-401k-contributions-affect-your-paycheck" style={link}>401(k) paycheck guide</a> shows the math at other salaries.
      </p>

      <p style={p}>
        <strong>Common mistake:</strong> cutting your 401(k) to make a mortgage fit. If your employer matches 50% of the first 6%, dropping to zero at $75,000 gives up $2,250 a year of free match. Set your budget from your paycheck with retirement savings already taken out. If the house only works when you stop saving, the house is too expensive.
      </p>

      <h2 style={h2}>What about other debts?</h2>

      <p style={p}>
        The 36% half of the rule caps all monthly debt payments, housing included. At $75,000, 36% of gross is $2,250 a month. If you already pay $350 on student loans and $450 on a car, that is $800 of debt before the house. The most left for housing under the 36% limit is $2,250 &minus; $800 = $1,450. At the same loan terms, that buys about a $217,938 home, not $263,029. Debt you carry now lowers your price ceiling dollar for dollar, which is why paying off a car loan before you apply can matter more than a small raise.
      </p>

      <h2 style={h2}>Will the mortgage interest deduction raise my take-home pay?</h2>

      <p style={p}>
        Often not by much. Mortgage interest is deductible only if you itemize on Schedule A instead of taking the standard deduction{' '}
        <a href="https://www.irs.gov/publications/p936" {...ext} style={link}>
          (IRS Publication 936)
        </a>
        . In the $263,029 Texas example, first-year interest on the $210,423 loan is about $14,978. Add property tax of roughly $2,630 (assuming 1% of the price) and itemized deductions come to about $17,608. That beats the $16,100 standard deduction by only $1,508. At a 22% marginal rate, the tax saving is about $332 for the year, or under $28 a month.
      </p>

      <p style={p}>
        So do not count the deduction as part of your budget. If you will itemize, you can collect the small saving through your paycheck by entering the extra deductions on Step 4(b) of your{' '}
        <a href="https://www.irs.gov/forms-pubs/about-form-w-4" {...ext} style={link}>
          Form W-4
        </a>
        . Our guides to{' '}
        <a href="/blog/standard-deduction-vs-itemized-deductions" style={link}>standard vs itemized deductions</a> and{' '}
        <a href="/blog/understanding-your-w4" style={link}>filling out the W-4</a> walk through it.
      </p>

      <h2 style={h2}>How much does the interest rate change the price?</h2>

      <p style={p}>
        A lot. At $100,000 with the 28% payment of $2,333.33, here is what changes when only the rate moves (20% down, same tax and insurance assumption):
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Rate</th>
              <th style={thR}>P&amp;I per $100,000 borrowed</th>
              <th style={thR}>Home price at $2,333.33</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['6.00%', '$599.55', '$385,904'],
              ['7.15%', '$675.41', '$350,706'],
              ['8.00%', '$733.76', '$327,710'],
            ].map(([r, pi, pr], i) => (
              <tr key={r} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={{ ...td, fontWeight: 600, color: '#1e293b' }}>{r}</td>
                <td style={tdR}>{pi}</td>
                <td style={{ ...tdR, fontWeight: 600, color: '#1e293b' }}>{pr}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={p}>
        Each full point of rate moves the price by roughly $27,000 to $31,000 at this salary. A raise does less than you might think by comparison. Because of taxes, a $5,000 raise adds well under $5,000 to your take-home. The{' '}
        <a href="/blog/what-happens-to-taxes-when-you-get-a-raise" style={link}>raise guide</a> shows how much of a raise you actually keep.
      </p>

      <h2 style={h2}>A simple decision rule</h2>

      <ul style={ul}>
        <li style={li}><strong>Ceiling:</strong> 28% of gross pay for the full payment, and 36% for all debts. Lenders may approve more. Treat that as a warning, not an invitation.</li>
        <li style={li}><strong>Comfort target:</strong> 25% of take-home pay, measured after your 401(k) and health insurance come out.</li>
        <li style={li}><strong>Pick the lower of the two</strong>, then check that you still have three to six months of expenses saved after the down payment and closing costs.</li>
        <li style={li}><strong>Use your real paycheck.</strong> Run your salary through the calculator for your state, such as the{' '}<a href="/california" style={link}>California</a> or{' '}<a href="/ohio" style={link}>Ohio</a> page, with your actual pre-tax deductions.</li>
      </ul>

      {/* FAQ */}
      <h2 style={h2}>Frequently asked questions</h2>

      <h3 style={h3}>How much house can I afford making $75,000 a year?</h3>
      <p style={p}>
        Under the 28% rule, about $263,000 at a 7.15% rate with 20% down, for a $1,750 monthly payment. If you want the payment to be 25% of your take-home pay, the range is about $174,000 in Oregon to $193,000 in states with no income tax. Your debts, down payment, and local property taxes will move these numbers.
      </p>

      <h3 style={h3}>How much house can I afford with a $100,000 salary?</h3>
      <p style={p}>
        The 28% rule gives a $2,333.33 monthly payment, which buys about $350,706 at 7.15% with 20% down. That payment is 35.4% of your take-home pay in Texas and 38.0% in California. At 25% of take-home, the price falls to about $248,000 in Texas and $231,000 in California.
      </p>

      <h3 style={h3}>Should I use gross or net income to figure out how much house I can afford?</h3>
      <p style={p}>
        Use gross income to see what a lender will approve, because that is how debt-to-income ratios are measured. Use net income to decide what you will actually spend, because net pay is what covers the bill every month. When the two answers differ, the lower one is the safer budget.
      </p>

      <h3 style={h3}>Does the 28% include property taxes and insurance?</h3>
      <p style={p}>
        Yes. The 28% is meant to cover principal, interest, property taxes, and homeowners insurance, plus mortgage insurance and HOA dues if you have them. A quote that shows only principal and interest will make a house look cheaper than it is.
      </p>

      <h3 style={h3}>Is 40% of take-home pay too much for a mortgage?</h3>
      <p style={p}>
        For most households, yes. At 40%, a $150,000 earner in California is already at the 28% gross limit, and there is little left for savings, repairs, or a job loss. If you are near 40%, look for a lower price, a larger down payment, or paying off other debt first.
      </p>

      {/* CTA */}
      <div
        style={{
          marginTop: '2.5rem',
          marginBottom: '2rem',
          padding: '1.5rem',
          background: '#ecfdf5',
          border: '1px solid #a7f3d0',
          borderRadius: '12px',
          textAlign: 'center',
        }}
      >
        <p style={{ fontSize: '1.125rem', fontWeight: 600, color: '#1e293b', marginBottom: '0.75rem' }}>
          Find Your Real Monthly Take-Home First
        </p>
        <p style={{ fontSize: '0.9375rem', color: '#475569', marginBottom: '1rem', lineHeight: 1.6 }}>
          Enter your salary, state, filing status, and 401(k) to see what lands in your account each month. Then multiply by 25% for a house payment you can live with.
        </p>
        <a
          href="/"
          style={{
            display: 'inline-block',
            padding: '0.75rem 1.5rem',
            background: '#059669',
            color: '#ffffff',
            borderRadius: '8px',
            fontWeight: 600,
            textDecoration: 'none',
            fontSize: '0.9375rem',
          }}
        >
          Try the Free Paycheck Calculator
        </a>
      </div>

      {/* Sources */}
      <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#1e293b', marginTop: '2rem', marginBottom: '0.75rem' }}>
        Sources
      </h3>
      <ul style={{ fontSize: '0.875rem', lineHeight: 1.75, color: '#475569', paddingLeft: '1.5rem', marginBottom: '2rem' }}>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-to-income-ratio-en-1791/" {...ext} style={{ color: '#2563eb' }}>CFPB: What is a debt-to-income ratio?</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://selling-guide.fanniemae.com/sel/b3-6-02/debt-income-ratios" {...ext} style={{ color: '#2563eb' }}>Fannie Mae Selling Guide B3-6-02: Debt-to-Income Ratios</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.freddiemac.com/pmms" {...ext} style={{ color: '#2563eb' }}>Freddie Mac: Primary Mortgage Market Survey (week of December 17, 2026)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" {...ext} style={{ color: '#2563eb' }}>IRS Rev. Proc. 2025-32: 2026 tax brackets and standard deduction</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.ssa.gov/oact/cola/cbb.html" {...ext} style={{ color: '#2563eb' }}>SSA: Contribution and Benefit Base</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/publications/p936" {...ext} style={{ color: '#2563eb' }}>IRS Publication 936: Home Mortgage Interest Deduction</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/forms-pubs/about-form-w-4" {...ext} style={{ color: '#2563eb' }}>IRS: About Form W-4, Employee&rsquo;s Withholding Certificate</a>
        </li>
      </ul>

      <ArticleFooter current="how-much-house-can-i-afford-on-my-salary" />
    </article>
  )
}
