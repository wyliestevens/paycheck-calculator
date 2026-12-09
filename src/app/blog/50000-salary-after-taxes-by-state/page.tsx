import type { Metadata } from 'next'
import ArticleFooter from '@/components/ArticleFooter'
import ArticleMeta from '@/components/ArticleMeta'

export const metadata: Metadata = {
  title: { absolute: '$50,000 a Year After Taxes: Take-Home Pay in Every State (2026)' },
  description:
    '$50,000 a year is $42,355 after taxes in a no-tax state in 2026, or $1,629.04 every two weeks. See all 50 states, per-paycheck math, and 401(k) effects.',
  alternates: { canonical: '/blog/50000-salary-after-taxes-by-state' },
  keywords:
    '$50,000 a year after taxes, 50k salary after taxes, 50000 salary take home pay, $50,000 biweekly paycheck after taxes, 50k a year is how much an hour after taxes, $50,000 after taxes by state, 50000 a year monthly take home',
  openGraph: {
    type: 'article',
    url: '/blog/50000-salary-after-taxes-by-state',
    images: [{ url: '/og/blog/50000-salary-after-taxes-by-state', width: 1200, height: 630 }],
    title: '$50,000 a Year After Taxes: Take-Home Pay in Every State (2026)',
    description:
      'A $50,000 salary keeps $42,355 in a no-tax state and $38,521.19 in Oregon in 2026. See every state, every pay frequency, and the worked math.',
  },
}

const p = { fontSize: '1.0625rem', lineHeight: 1.75, color: '#1e293b', marginBottom: '1.5rem' } as const
const h2 = { fontSize: '1.375rem', fontWeight: 700, color: '#1e293b', marginTop: '2.5rem', marginBottom: '0.75rem' } as const
const h3 = { fontSize: '1.125rem', fontWeight: 600, color: '#1e293b', marginTop: '1.5rem', marginBottom: '0.75rem' } as const
const link = { color: '#2563eb', textDecoration: 'underline' } as const
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const
const table = { width: '100%', borderCollapse: 'collapse', fontSize: '0.9375rem', border: '1px solid #e2e8f0' } as const
const th = { padding: '0.75rem 1rem', textAlign: 'left', borderBottom: '2px solid #e2e8f0', fontWeight: 600, color: '#1e293b' } as const
const thR = { ...th, textAlign: 'right' } as const
const td = { padding: '0.625rem 1rem', borderBottom: '1px solid #e2e8f0', color: '#475569' } as const
const tdR = { ...td, textAlign: 'right', fontFamily: "'JetBrains Mono', monospace" } as const
const note = { fontSize: '0.875rem', lineHeight: 1.6, color: '#94a3b8', marginBottom: '1.5rem' } as const
const ul = { fontSize: '1.0625rem', lineHeight: 1.75, color: '#1e293b', marginBottom: '1.5rem', paddingLeft: '1.5rem' } as const
const li = { marginBottom: '0.5rem' } as const
const mono = {
  background: '#f8fafc',
  border: '1px solid #e2e8f0',
  borderRadius: '8px',
  padding: '1rem 1.25rem',
  marginBottom: '1.5rem',
  fontFamily: "'JetBrains Mono', monospace",
  fontSize: '0.9rem',
  color: '#1e293b',
  lineHeight: 1.9,
} as const
const rule = { borderTop: '1px solid #e2e8f0', marginTop: '0.5rem', paddingTop: '0.5rem' } as const

// From this site's calculator (calculateTakeHome), single filer, 2026, $50,000, no pre-tax deductions.
// [rank, state, slug, state tax, annual take-home, biweekly, monthly], sorted by take-home.
const stateRows: [string, string, string, string, string, string, string][] = [
  ['1 (tie)', 'Alaska', 'alaska', '$0.00', '$42,355.00', '$1,629.04', '$3,529.58'],
  ['1 (tie)', 'Florida', 'florida', '$0.00', '$42,355.00', '$1,629.04', '$3,529.58'],
  ['1 (tie)', 'Nevada', 'nevada', '$0.00', '$42,355.00', '$1,629.04', '$3,529.58'],
  ['1 (tie)', 'New Hampshire', 'new-hampshire', '$0.00', '$42,355.00', '$1,629.04', '$3,529.58'],
  ['1 (tie)', 'South Dakota', 'south-dakota', '$0.00', '$42,355.00', '$1,629.04', '$3,529.58'],
  ['1 (tie)', 'Tennessee', 'tennessee', '$0.00', '$42,355.00', '$1,629.04', '$3,529.58'],
  ['1 (tie)', 'Texas', 'texas', '$0.00', '$42,355.00', '$1,629.04', '$3,529.58'],
  ['1 (tie)', 'Washington', 'washington', '$0.00', '$42,355.00', '$1,629.04', '$3,529.58'],
  ['1 (tie)', 'Wyoming', 'wyoming', '$0.00', '$42,355.00', '$1,629.04', '$3,529.58'],
  ['10', 'Ohio', 'ohio', '$658.63', '$41,696.38', '$1,603.71', '$3,474.70'],
  ['11', 'North Dakota', 'north-dakota', '$690.30', '$41,664.70', '$1,602.49', '$3,472.06'],
  ['12', 'Arizona', 'arizona', '$885.00', '$41,470.00', '$1,595.00', '$3,455.83'],
  ['13', 'Louisiana', 'louisiana', '$1,125.00', '$41,230.00', '$1,585.77', '$3,435.83'],
  ['14', 'Vermont', 'vermont', '$1,185.90', '$41,169.10', '$1,583.43', '$3,430.76'],
  ['15', 'New Jersey', 'new-jersey', '$1,270.00', '$41,085.00', '$1,580.19', '$3,423.75'],
  ['16', 'California', 'california', '$1,290.62', '$41,064.38', '$1,579.40', '$3,422.03'],
  ['17', 'Iowa', 'iowa', '$1,345.20', '$41,009.80', '$1,577.30', '$3,417.48'],
  ['18', 'New Mexico', 'new-mexico', '$1,455.10', '$40,899.90', '$1,573.07', '$3,408.33'],
  ['19', 'Rhode Island', 'rhode-island', '$1,479.38', '$40,875.63', '$1,572.14', '$3,406.30'],
  ['20', 'North Carolina', 'north-carolina', '$1,486.28', '$40,868.73', '$1,571.87', '$3,405.73'],
  ['21', 'South Carolina', 'south-carolina', '$1,500.30', '$40,854.70', '$1,571.33', '$3,404.56'],
  ['22', 'Indiana', 'indiana', '$1,525.00', '$40,830.00', '$1,570.38', '$3,402.50'],
  ['23', 'Pennsylvania', 'pennsylvania', '$1,535.00', '$40,820.00', '$1,570.00', '$3,401.67'],
  ['24', 'Colorado', 'colorado', '$1,557.60', '$40,797.40', '$1,569.13', '$3,399.78'],
  ['25', 'Wisconsin', 'wisconsin', '$1,562.17', '$40,792.83', '$1,568.96', '$3,399.40'],
  ['26', 'Missouri', 'missouri', '$1,589.36', '$40,765.64', '$1,567.91', '$3,397.14'],
  ['27', 'Nebraska', 'nebraska', '$1,703.96', '$40,651.04', '$1,563.50', '$3,387.59'],
  ['28', 'West Virginia', 'west-virginia', '$1,711.50', '$40,643.50', '$1,563.21', '$3,386.96'],
  ['29', 'Arkansas', 'arkansas', '$1,779.54', '$40,575.46', '$1,560.59', '$3,381.29'],
  ['30', 'Montana', 'montana', '$1,842.60', '$40,512.40', '$1,558.17', '$3,376.03'],
  ['31', 'Kentucky', 'kentucky', '$1,873.60', '$40,481.40', '$1,556.98', '$3,373.45'],
  ['32', 'Oklahoma', 'oklahoma', '$1,884.88', '$40,470.13', '$1,556.54', '$3,372.51'],
  ['33', 'Minnesota', 'minnesota', '$1,949.40', '$40,405.60', '$1,554.06', '$3,367.13'],
  ['34', 'Georgia', 'georgia', '$1,972.20', '$40,382.80', '$1,553.18', '$3,365.23'],
  ['35', 'Idaho', 'idaho', '$2,053.20', '$40,301.80', '$1,550.07', '$3,358.48'],
  ['36', 'Mississippi', 'mississippi', '$2,098.80', '$40,256.20', '$1,548.32', '$3,354.68'],
  ['37', 'Michigan', 'michigan', '$2,125.00', '$40,230.00', '$1,547.31', '$3,352.50'],
  ['38', 'Maine', 'maine', '$2,142.03', '$40,212.98', '$1,546.65', '$3,351.08'],
  ['39', 'Virginia', 'virginia', '$2,157.50', '$40,197.50', '$1,546.06', '$3,349.79'],
  ['40', 'Kansas', 'kansas', '$2,193.00', '$40,162.00', '$1,544.69', '$3,346.83'],
  ['41', 'Delaware', 'delaware', '$2,197.25', '$40,157.75', '$1,544.53', '$3,346.48'],
  ['42', 'Maryland', 'maryland', '$2,201.38', '$40,153.63', '$1,544.37', '$3,346.14'],
  ['43', 'New York', 'new-york', '$2,243.35', '$40,111.65', '$1,542.76', '$3,342.64'],
  ['44', 'Utah', 'utah', '$2,250.00', '$40,105.00', '$1,542.50', '$3,342.08'],
  ['45', 'Connecticut', 'connecticut', '$2,300.00', '$40,055.00', '$1,540.58', '$3,337.92'],
  ['46', 'Alabama', 'alabama', '$2,335.00', '$40,020.00', '$1,539.23', '$3,335.00'],
  ['47', 'Illinois', 'illinois', '$2,475.00', '$39,880.00', '$1,533.85', '$3,323.33'],
  ['48', 'Massachusetts', 'massachusetts', '$2,500.00', '$39,855.00', '$1,532.88', '$3,321.25'],
  ['49', 'Hawaii', 'hawaii', '$3,197.80', '$39,157.20', '$1,506.05', '$3,263.10'],
  ['50', 'Oregon', 'oregon', '$3,833.81', '$38,521.19', '$1,481.58', '$3,210.10'],
]

// Texas, single filer, $50,000, traditional 401(k) at each rate. calculatePaycheck output.
const k401Rows: [string, string, string, string, string][] = [
  ['0%', '$0', '$3,820.00', '$42,355.00', '$1,629.04'],
  ['3%', '$1,500', '$3,640.00', '$41,035.00', '$1,578.27'],
  ['6%', '$3,000', '$3,460.00', '$39,715.00', '$1,527.50'],
  ['10%', '$5,000', '$3,220.00', '$37,955.00', '$1,459.81'],
]

// Net per check at $50,000, single filer. Gross per check = $50,000 / checks.
const periodRows: [string, string, string, string, string, string][] = [
  ['Weekly', '52', '$961.54', '$814.52', '$789.70', '$740.79'],
  ['Biweekly', '26', '$1,923.08', '$1,629.04', '$1,579.40', '$1,481.58'],
  ['Semimonthly', '24', '$2,083.33', '$1,764.79', '$1,711.02', '$1,605.05'],
  ['Monthly', '12', '$4,166.67', '$3,529.58', '$3,422.03', '$3,210.10'],
]

export default function FiftyThousandAfterTaxes() {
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
          aria-label="A $50,000 salary splitting into $42,355 of take-home pay and $7,645 of federal taxes and FICA"
        >
          <rect width="600" height="200" rx="12" fill="#0891b2" />
          <rect x="20" y="20" width="560" height="160" rx="8" fill="rgba(255,255,255,0.1)" />
          {/* Gross column */}
          <text x="110" y="45" textAnchor="middle" fontSize="12" fontWeight="600" fill="rgba(255,255,255,0.75)" fontFamily="sans-serif">GROSS SALARY</text>
          <rect x="60" y="55" width="100" height="110" rx="6" fill="rgba(255,255,255,0.25)" />
          <text x="110" y="117" textAnchor="middle" fontSize="20" fontWeight="700" fill="#fff" fontFamily="monospace">$50,000</text>
          {/* Arrow */}
          <line x1="180" y1="110" x2="235" y2="110" stroke="rgba(255,255,255,0.6)" strokeWidth="3" />
          <polygon points="235,102 250,110 235,118" fill="rgba(255,255,255,0.6)" />
          {/* Split bar */}
          <text x="410" y="45" textAnchor="middle" fontSize="12" fontWeight="600" fill="rgba(255,255,255,0.75)" fontFamily="sans-serif">WHERE IT GOES (NO-TAX STATE)</text>
          <rect x="270" y="55" width="280" height="80" rx="6" fill="rgba(255,255,255,0.15)" />
          <rect x="270" y="55" width="237" height="80" rx="6" fill="rgba(255,255,255,0.35)" />
          <text x="388" y="90" textAnchor="middle" fontSize="13" fontWeight="600" fill="#fff" fontFamily="sans-serif">Take-home</text>
          <text x="388" y="115" textAnchor="middle" fontSize="18" fontWeight="700" fill="#fff" fontFamily="monospace">$42,355</text>
          <text x="529" y="90" textAnchor="middle" fontSize="10" fontWeight="600" fill="#fff" fontFamily="sans-serif">Taxes</text>
          <text x="529" y="110" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="monospace">$7,645</text>
          <text x="410" y="160" textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.75)" fontFamily="sans-serif">$1,629.04 every two weeks</text>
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
        $50,000 a Year After Taxes: Take-Home Pay in Every State (2026)
      </h1>

      <ArticleMeta slug="50000-salary-after-taxes-by-state" />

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
        <p style={{ fontSize: '0.8125rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#d97706', marginBottom: '0.5rem' }}>
          In short
        </p>
        <p style={{ fontSize: '1.0625rem', lineHeight: 1.7, color: '#1e293b', margin: 0 }}>
          A single filer earning $50,000 in 2026 keeps <strong>$42,355 a year</strong> in a state with no income tax. That is <strong>$3,529.58 a month</strong> or <strong>$1,629.04 every two weeks</strong>. In the middle state you keep about $40,790, and in Oregon, the costliest state at this salary, you keep $38,521.19. Federal income tax, Social Security, and Medicare take $7,645 everywhere.
        </p>
      </div>

      <p style={p}>
        $50,000 is a common first salary after college and a common offer for administrative, retail management, and skilled trade jobs. It is also a salary where small choices matter a lot. A wrong filing status or a forgotten benefit election can move your take-home by more than $1,000 a year. This guide shows the exact numbers for every state and every common pay schedule, then walks through the decisions that change them.
      </p>

      <p style={p}>
        Every figure below comes from this site&rsquo;s own paycheck calculator for a single filer taking the standard deduction, with no pre-tax deductions unless a section says otherwise. Federal figures use the 2026 brackets and standard deduction in{' '}
        <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" {...ext} style={link}>IRS Revenue Procedure 2025-32</a>. Social Security is 6.2% and Medicare is 1.45% of wages, per{' '}
        <a href="https://www.irs.gov/taxtopics/tc751" {...ext} style={link}>IRS Topic 751</a>.
      </p>

      <h2 style={h2}>How much is $50,000 a year after taxes?</h2>

      <p style={p}>
        In the nine states with no tax on wages, a single filer keeps $42,355. That covers Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, <a href="/texas" style={link}>Texas</a>, Washington, and Wyoming. Your total tax bill is $7,645, or 15.29% of your salary. Here is every step.
      </p>

      <div style={mono}>
        <div>Gross salary &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$50,000.00</div>
        <div>Standard deduction &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&minus;$16,100.00</div>
        <div style={rule}>Federal taxable income &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$33,900.00</div>
        <div style={{ marginTop: '0.5rem' }}>10% on first $12,400 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$1,240.00</div>
        <div>12% on next $21,500 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$2,580.00</div>
        <div style={rule}>Federal income tax &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$3,820.00</div>
        <div style={{ marginTop: '0.5rem' }}>Social Security (6.2%) &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$3,100.00</div>
        <div>Medicare (1.45%) &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$725.00</div>
        <div style={rule}>Total taxes &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$7,645.00</div>
        <div><strong>Take-home pay &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$42,355.00</strong></div>
        <div>Per biweekly check (&divide; 26) &nbsp;&nbsp;$1,629.04</div>
      </div>

      <p style={p}>
        Two details in that box are worth knowing. First, your federal income tax is only 7.64% of your salary, even though you are &ldquo;in the 12% bracket.&rdquo; The $16,100 standard deduction is never taxed, and the first $12,400 after it is taxed at 10%. Only the slice above that pays 12%. Our{' '}
        <a href="/blog/tax-brackets-explained" style={link}>tax brackets guide</a> explains why a raise can never push your total pay down.
      </p>

      <p style={p}>
        Second, FICA takes more than federal income tax at this salary. Social Security and Medicare total $3,825, slightly above the $3,820 of income tax. No tax credit and no W-4 change reduces FICA. Only Section 125 benefits, such as health premiums, lower it. Our{' '}
        <a href="/blog/fica-taxes-explained" style={link}>FICA guide</a> covers how those two taxes work.
      </p>

      <h2 style={h2}>$50,000 after taxes in every state</h2>

      <p style={p}>
        State income tax is the only line that changes when you move. At $50,000 the spread from best to worst is $3,833.81 a year, or about $319 a month. Ohio and North Dakota take the least among states that tax wages. Oregon takes the most because its 8.75% rate starts at just $10,750 of taxable income, so almost all of a $50,000 salary is taxed at that rate. The table ranks every state by take-home pay. Click a state name to run your own numbers.
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Rank</th>
              <th style={th}>State</th>
              <th style={thR}>State tax</th>
              <th style={thR}>Take-home</th>
              <th style={thR}>Biweekly</th>
              <th style={thR}>Monthly</th>
            </tr>
          </thead>
          <tbody>
            {stateRows.map(([rank, name, slug, tax, home, bi, mo], i) => (
              <tr key={slug} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>{rank}</td>
                <td style={td}>
                  <a href={`/${slug}`} style={link}>{name}</a>
                </td>
                <td style={tdR}>{tax}</td>
                <td style={{ ...tdR, color: '#059669', fontWeight: 600 }}>{home}</td>
                <td style={tdR}>{bi}</td>
                <td style={tdR}>{mo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        Single filer, 2026, standard deduction, no pre-tax deductions. Federal income tax ($3,820), Social Security ($3,100), and Medicare ($725) are the same in every state. Local income taxes and state payroll programs are not included.
      </p>

      <p style={p}>
        Two states in the table deserve a caution. <a href="/california" style={link}>California</a> ranks 16th on income tax, but most California workers also pay State Disability Insurance through payroll, which is not in this table. See our{' '}
        <a href="/blog/state-disability-insurance-sdi-paycheck" style={link}>SDI guide</a> for the current rate. <a href="/ohio" style={link}>Ohio</a> ranks 10th, but many Ohio cities charge their own income tax on wages. If you live or work in one, your real check is smaller. Our{' '}
        <a href="/blog/local-income-taxes-2026" style={link}>local income tax guide</a> lists where that applies.
      </p>

      <h3 style={h3}>Oregon state tax on $50,000, step by step</h3>

      <div style={mono}>
        <div>Gross salary &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$50,000.00</div>
        <div>Oregon standard deduction &nbsp;&nbsp;&minus;$2,745.00</div>
        <div style={rule}>Oregon taxable income &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$47,255.00</div>
        <div style={{ marginTop: '0.5rem' }}>4.75% on first $4,300 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$204.25</div>
        <div>6.75% on next $6,450 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$435.38</div>
        <div>8.75% on next $36,505 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$3,194.19</div>
        <div style={rule}>Oregon income tax &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$3,833.81</div>
        <div><strong>Take-home ($42,355 &minus; $3,833.81) &nbsp;$38,521.19</strong></div>
      </div>

      <p style={p}>
        That is why Oregon trails even states with higher top rates. A state&rsquo;s top rate tells you little at $50,000. What matters is the rate on income between about $15,000 and $50,000, and where the state&rsquo;s first high bracket begins.
      </p>

      <h2 style={h2}>How much is a $50,000 paycheck every two weeks?</h2>

      <p style={p}>
        Your yearly take-home does not change with your pay schedule, but each check does. The table shows net pay per check in a no-tax state, in California, and in Oregon, which brackets the range most readers will see.
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Pay frequency</th>
              <th style={thR}>Checks</th>
              <th style={thR}>Gross per check</th>
              <th style={thR}>Net, no-tax state</th>
              <th style={thR}>Net, California</th>
              <th style={thR}>Net, Oregon</th>
            </tr>
          </thead>
          <tbody>
            {periodRows.map(([freq, n, gross, tx, ca, or], i) => (
              <tr key={freq} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>{freq}</td>
                <td style={tdR}>{n}</td>
                <td style={tdR}>{gross}</td>
                <td style={{ ...tdR, color: '#059669', fontWeight: 600 }}>{tx}</td>
                <td style={tdR}>{ca}</td>
                <td style={tdR}>{or}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>Annual take-home divided by the number of checks. Single filer, 2026, no pre-tax deductions.</p>

      <p style={p}>
        If you are paid biweekly, two months a year bring three paychecks instead of two. Build your budget on two checks a month, $3,258.08 in a no-tax state, and treat the extra checks as savings. Semimonthly pay gives you exactly 24 even checks, so the monthly math is simpler. Our{' '}
        <a href="/blog/weekly-vs-biweekly-vs-monthly-pay" style={link}>pay frequency guide</a> compares the schedules in detail.
      </p>

      <p style={p}>
        Your actual check may differ from these figures by a few dollars. Employers withhold using the IRS percentage method in{' '}
        <a href="https://www.irs.gov/publications/p15t" {...ext} style={link}>Publication 15-T</a>, which spreads the annual calculation across pay periods with rounding. The difference settles when you file your return.
      </p>

      <h3 style={h3}>What is $50,000 a year per hour?</h3>

      <p style={p}>
        A full-time year is 2,080 hours (40 hours times 52 weeks). $50,000 divided by 2,080 is <strong>$24.04 an hour</strong> before taxes. After taxes you keep $20.36 an hour in a no-tax state and $18.52 an hour in Oregon. That after-tax hourly figure is the honest number to use when you weigh overtime against time off, or a side job against a raise.
      </p>

      <h2 style={h2}>Does filing status change take-home on $50,000?</h2>

      <p style={p}>
        Yes, and by more than most people expect. The table above assumes a single filer. Here is the same $50,000 salary in a no-tax state under each filing status, using the 2026 deductions and brackets from IRS Revenue Procedure 2025-32.
      </p>

      <ul style={ul}>
        <li style={li}><strong>Single:</strong> $16,100 deduction, $3,820 federal tax, <strong>$42,355</strong> take-home.</li>
        <li style={li}><strong>Head of household:</strong> $24,150 deduction, $2,748 federal tax, <strong>$43,427</strong> take-home.</li>
        <li style={li}><strong>Married filing jointly, one earner:</strong> $32,200 deduction, $1,780 federal tax, <strong>$44,395</strong> take-home.</li>
      </ul>

      <div style={mono}>
        <div>Head of household on $50,000</div>
        <div>$50,000 &minus; $24,150 deduction &nbsp;&nbsp;= $25,850 taxable</div>
        <div>10% on first $17,700 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= $1,770.00</div>
        <div>12% on next $8,150 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= &nbsp;&nbsp;$978.00</div>
        <div style={rule}>Federal income tax &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= $2,748.00</div>
        <div><strong>Saved vs. single &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= $1,072.00 a year</strong></div>
      </div>

      <p style={p}>
        Head of household is for unmarried people who pay more than half the cost of keeping up a home for a qualifying person, usually a child. The rules are in{' '}
        <a href="https://www.irs.gov/publications/p501" {...ext} style={link}>IRS Publication 501</a>. A single parent who checks &ldquo;Single&rdquo; on the W-4 has $1,072 a year, about $41 a biweekly check, withheld that they do not owe. They get it back as a refund, but only months later. Our{' '}
        <a href="/blog/tax-filing-status-explained" style={link}>filing status guide</a> walks through who qualifies for each status.
      </p>

      <h2 style={h2}>How much does a 401(k) cost you on a $50,000 salary?</h2>

      <p style={p}>
        Less than you put in. A traditional 401(k) contribution comes out before federal income tax, so each dollar you save lowers your tax bill. It does not lower Social Security or Medicare. At $50,000 every dollar you save would otherwise be taxed at 12% federally, so a $100 contribution costs $88 of take-home in a no-tax state. Here is the effect in Texas.
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>401(k) rate</th>
              <th style={thR}>Saved per year</th>
              <th style={thR}>Federal tax</th>
              <th style={thR}>Take-home</th>
              <th style={thR}>Biweekly check</th>
            </tr>
          </thead>
          <tbody>
            {k401Rows.map(([rate, saved, fed, home, bi], i) => (
              <tr key={rate} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>{rate}</td>
                <td style={tdR}>{saved}</td>
                <td style={tdR}>{fed}</td>
                <td style={{ ...tdR, color: '#059669', fontWeight: 600 }}>{home}</td>
                <td style={tdR}>{bi}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>Texas, single filer, 2026, traditional (pre-tax) 401(k). Social Security and Medicare stay at $3,825 at every rate.</p>

      <p style={p}>
        Saving 6% puts $3,000 a year into your account but lowers your take-home by only $2,640, or $101.54 a check. The other $360 is federal tax you no longer pay. In a state that also lets you deduct 401(k) contributions, the cost drops further. At 6% the take-home cost is $2,460 in California, $2,464.50 in <a href="/new-york" style={link}>New York</a>, and $2,377.50 in <a href="/oregon" style={link}>Oregon</a>, because each state&rsquo;s rate on that money is saved too. A few states tax 401(k) contributions anyway, so check your state&rsquo;s rules before counting on the state savings.
      </p>

      <p style={p}>
        Health premiums work even better. Premiums taken through a Section 125 plan skip income tax and FICA. If your share is $200 a month, that is $2,400 a year, but your Texas take-home falls by only $1,928.40, to $40,426.60. You save $471.60 in taxes. Our{' '}
        <a href="/blog/health-insurance-premiums-and-your-paycheck" style={link}>health premiums guide</a> and{' '}
        <a href="/blog/how-401k-contributions-affect-your-paycheck" style={link}>401(k) paycheck guide</a> go deeper on each.
      </p>

      <h2 style={h2}>How much rent can you afford on $50,000?</h2>

      <p style={p}>
        The common rule says to spend no more than 30% of income on housing. It comes from how federal housing agencies measure cost burden. The{' '}
        <a href="https://www.census.gov/newsroom/press-releases/2024/renter-households-cost-burdened-race.html" {...ext} style={link}>U.S. Census Bureau</a> notes that HUD considers a household cost-burdened when it spends more than 30% of its income on housing. That rule is measured against gross income, and that is the catch.
      </p>

      <ul style={ul}>
        <li style={li}>30% of $50,000 gross is <strong>$1,250 a month</strong>.</li>
        <li style={li}>In a no-tax state, $1,250 is <strong>35.4%</strong> of your $3,529.58 monthly take-home.</li>
        <li style={li}>In Oregon, $1,250 is <strong>38.9%</strong> of your $3,210.10 monthly take-home.</li>
        <li style={li}>30% of take-home is <strong>$1,058.87</strong> in a no-tax state and <strong>$963.03</strong> in Oregon.</li>
      </ul>

      <p style={p}>
        A simple decision rule: if your rent is above 30% of your take-home, not your gross, treat everything else in your budget as tight. Plan to cut elsewhere, or add a roommate, before you add a car payment.
      </p>

      <h2 style={h2}>What is a raise from $50,000 worth?</h2>

      <p style={p}>
        At $50,000 your next dollar is taxed at 12% federal plus 7.65% FICA, a combined 19.65% in a no-tax state. A $5,000 raise to $55,000 adds <strong>$4,017.50</strong> to your yearly take-home in Texas, or $154.52 a biweekly check. In California the same raise adds $3,717.50, because the 6% state bracket applies on top. You stay in the federal 12% bracket until your taxable income passes $50,400, which for a single filer means a salary of $66,500. See{' '}
        <a href="/blog/what-happens-to-taxes-when-you-get-a-raise" style={link}>what happens to taxes when you get a raise</a> for the bigger picture, and compare with our{' '}
        <a href="/blog/60000-salary-after-taxes-by-state" style={link}>$60,000 after taxes guide</a> if you are weighing a new offer.
      </p>

      <h2 style={h2}>Common mistakes that cost $50,000 earners money</h2>

      <ul style={ul}>
        <li style={li}>
          <strong>Budgeting from gross pay.</strong> Your gross is $4,166.67 a month, but your take-home is $3,529.58 at best. Budget from the higher number and you are $637.09 short every month in a no-tax state.
        </li>
        <li style={li}>
          <strong>Filing as single when you qualify as head of household.</strong> That costs $1,072 a year in withholding you do not owe, shown above.
        </li>
        <li style={li}>
          <strong>Skipping the 401(k) match.</strong> If your employer matches 50 cents per dollar on the first 6% of pay, skipping it leaves $1,500 a year on the table. Saving that 6% costs you $2,640 of take-home but puts $4,500 in your account.
        </li>
        <li style={li}>
          <strong>Fearing a raise will &ldquo;bump you into a higher bracket.&rdquo;</strong> Only the dollars above a bracket line pay the higher rate. At $50,000 you keep at least 71 cents of each raise dollar in every state. Oregon, at 71.6 cents, is the lowest.
        </li>
      </ul>

      <h2 style={h2}>Frequently asked questions</h2>

      <h3 style={h3}>How much is $50,000 a year after taxes per month?</h3>
      <p style={p}>
        A single filer keeps $3,529.58 a month in a state with no income tax. In most income-tax states the monthly figure lands between $3,320 and $3,475. Oregon is the lowest at $3,210.10.
      </p>

      <h3 style={h3}>What tax bracket is $50,000 in?</h3>
      <p style={p}>
        For a single filer in 2026, $50,000 of salary leaves $33,900 of taxable income after the $16,100 standard deduction. That falls in the 12% bracket, which runs from $12,400 to $50,400 of taxable income. Your effective federal income tax rate is only 7.64%.
      </p>

      <h3 style={h3}>How much federal tax is taken out of a $50,000 paycheck?</h3>
      <p style={p}>
        Over a full year, about $3,820 of federal income tax plus $3,825 of Social Security and Medicare. On a biweekly schedule that is about $146.92 of federal income tax and $147.12 of FICA per check, before any state tax.
      </p>

      <h3 style={h3}>Is $50,000 after taxes enough to live on alone?</h3>
      <p style={p}>
        It depends mostly on rent. With $3,529.58 a month in a no-tax state, rent under about $1,060 keeps you at 30% of take-home. Where typical one-bedroom rents run well above that, $50,000 is tight for one person without a roommate.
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
          See Your Exact Take-Home for $50,000
        </p>
        <p style={{ fontSize: '0.9375rem', color: '#475569', marginBottom: '1rem', lineHeight: 1.6 }}>
          Enter your state, filing status, 401(k) rate, and health premiums to see your real net pay per check.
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
          <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" {...ext} style={{ color: '#2563eb' }}>IRS Revenue Procedure 2025-32: 2026 tax brackets and standard deductions</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/taxtopics/tc751" {...ext} style={{ color: '#2563eb' }}>IRS Topic 751: Social Security and Medicare withholding rates</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.ssa.gov/oact/cola/cbb.html" {...ext} style={{ color: '#2563eb' }}>Social Security Administration: contribution and benefit base ($184,500 for 2026)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/publications/p15t" {...ext} style={{ color: '#2563eb' }}>IRS Publication 15-T: Federal income tax withholding methods</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/publications/p501" {...ext} style={{ color: '#2563eb' }}>IRS Publication 501: Dependents, standard deduction, and filing information</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.census.gov/newsroom/press-releases/2024/renter-households-cost-burdened-race.html" {...ext} style={{ color: '#2563eb' }}>U.S. Census Bureau: renter households and housing cost burden</a>
        </li>
      </ul>

      <ArticleFooter current="50000-salary-after-taxes-by-state" />
    </article>
  )
}
