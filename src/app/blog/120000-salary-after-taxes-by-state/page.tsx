import type { Metadata } from 'next'
import ArticleFooter from '@/components/ArticleFooter'
import ArticleMeta from '@/components/ArticleMeta'

export const metadata: Metadata = {
  title: { absolute: '$120,000 Salary After Taxes in 2026: Take-Home Pay in All 50 States' },
  description:
    'A single filer earning $120,000 keeps $93,250 in a no-tax state and $83,291 in Oregon in 2026. All 50 states, the 22% bracket edge, and 401(k) math.',
  alternates: { canonical: '/blog/120000-salary-after-taxes-by-state' },
  keywords:
    '$120000 salary after taxes, 120k salary take home pay 2026, $120k after taxes by state, 120000 a year biweekly paycheck, how much is 120k after taxes, 120k a year monthly take home, 120k salary tax bracket',
  openGraph: {
    type: 'article',
    url: '/blog/120000-salary-after-taxes-by-state',
    images: [{ url: '/og/blog/120000-salary-after-taxes-by-state', width: 1200, height: 630 }],
    title: '$120,000 Salary After Taxes in 2026: Take-Home Pay in All 50 States',
    description:
      'On $120,000 a single filer keeps $93,250 in a no-tax state and $83,291 in Oregon in 2026. All 50 states, raise and bonus math, and what a 401(k) really costs.',
  },
}

const p = { fontSize: '1.0625rem', lineHeight: 1.75, color: '#1e293b', marginBottom: '1.5rem' } as const
const h2 = { fontSize: '1.375rem', fontWeight: 700, color: '#1e293b', marginTop: '2.5rem', marginBottom: '0.75rem' } as const
const h3 = { fontSize: '1.125rem', fontWeight: 600, color: '#1e293b', marginTop: '1.5rem', marginBottom: '0.75rem' } as const
const link = { color: '#2563eb', textDecoration: 'underline' } as const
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

// Output of this site's calculator (calculateTakeHome), single filer, standard deduction, $120,000 gross.
// [rank, state, slug, state tax, take-home, biweekly, monthly, total effective rate]
const stateRows: [number, string, string, string, string, string, string, string][] = [
  [1, 'Alaska', 'alaska', '$0', '$93,250', '$3,587', '$7,771', '22.3%'],
  [1, 'Florida', 'florida', '$0', '$93,250', '$3,587', '$7,771', '22.3%'],
  [1, 'Nevada', 'nevada', '$0', '$93,250', '$3,587', '$7,771', '22.3%'],
  [1, 'New Hampshire', 'new-hampshire', '$0', '$93,250', '$3,587', '$7,771', '22.3%'],
  [1, 'South Dakota', 'south-dakota', '$0', '$93,250', '$3,587', '$7,771', '22.3%'],
  [1, 'Tennessee', 'tennessee', '$0', '$93,250', '$3,587', '$7,771', '22.3%'],
  [1, 'Texas', 'texas', '$0', '$93,250', '$3,587', '$7,771', '22.3%'],
  [1, 'Washington', 'washington', '$0', '$93,250', '$3,587', '$7,771', '22.3%'],
  [1, 'Wyoming', 'wyoming', '$0', '$93,250', '$3,587', '$7,771', '22.3%'],
  [10, 'Ohio', 'ohio', '$2,584', '$90,666', '$3,487', '$7,556', '24.4%'],
  [11, 'North Dakota', 'north-dakota', '$2,632', '$90,618', '$3,485', '$7,552', '24.5%'],
  [12, 'Arizona', 'arizona', '$2,635', '$90,615', '$3,485', '$7,551', '24.5%'],
  [13, 'Louisiana', 'louisiana', '$3,225', '$90,025', '$3,463', '$7,502', '25.0%'],
  [14, 'Indiana', 'indiana', '$3,660', '$89,590', '$3,446', '$7,466', '25.3%'],
  [15, 'Pennsylvania', 'pennsylvania', '$3,684', '$89,566', '$3,445', '$7,464', '25.4%'],
  [16, 'Iowa', 'iowa', '$4,005', '$89,245', '$3,432', '$7,437', '25.6%'],
  [17, 'North Carolina', 'north-carolina', '$4,279', '$88,971', '$3,422', '$7,414', '25.9%'],
  [18, 'Rhode Island', 'rhode-island', '$4,424', '$88,826', '$3,416', '$7,402', '26.0%'],
  [19, 'Arkansas', 'arkansas', '$4,510', '$88,740', '$3,413', '$7,395', '26.1%'],
  [20, 'Colorado', 'colorado', '$4,638', '$88,612', '$3,408', '$7,384', '26.2%'],
  [21, 'Kentucky', 'kentucky', '$4,674', '$88,576', '$3,407', '$7,381', '26.2%'],
  [22, 'New Mexico', 'new-mexico', '$4,885', '$88,365', '$3,399', '$7,364', '26.4%'],
  [23, 'Nebraska', 'nebraska', '$4,889', '$88,361', '$3,399', '$7,363', '26.4%'],
  [24, 'Missouri', 'missouri', '$4,949', '$88,301', '$3,396', '$7,358', '26.4%'],
  [25, 'Michigan', 'michigan', '$5,100', '$88,150', '$3,390', '$7,346', '26.5%'],
  [26, 'Mississippi', 'mississippi', '$5,179', '$88,071', '$3,387', '$7,339', '26.6%'],
  [27, 'Oklahoma', 'oklahoma', '$5,210', '$88,040', '$3,386', '$7,337', '26.6%'],
  [28, 'West Virginia', 'west-virginia', '$5,256', '$87,995', '$3,384', '$7,333', '26.7%'],
  [29, 'Wisconsin', 'wisconsin', '$5,272', '$87,978', '$3,384', '$7,331', '26.7%'],
  [30, 'Utah', 'utah', '$5,400', '$87,850', '$3,379', '$7,321', '26.8%'],
  [31, 'Vermont', 'vermont', '$5,481', '$87,769', '$3,376', '$7,314', '26.9%'],
  [32, 'New Jersey', 'new-jersey', '$5,518', '$87,732', '$3,374', '$7,311', '26.9%'],
  [33, 'Maryland', 'maryland', '$5,570', '$87,680', '$3,372', '$7,307', '26.9%'],
  [34, 'Georgia', 'georgia', '$5,605', '$87,645', '$3,371', '$7,304', '27.0%'],
  [35, 'South Carolina', 'south-carolina', '$5,700', '$87,550', '$3,367', '$7,296', '27.0%'],
  [36, 'Alabama', 'alabama', '$5,835', '$87,415', '$3,362', '$7,285', '27.2%'],
  [37, 'Illinois', 'illinois', '$5,940', '$87,310', '$3,358', '$7,276', '27.2%'],
  [38, 'Montana', 'montana', '$5,973', '$87,277', '$3,357', '$7,273', '27.3%'],
  [39, 'Massachusetts', 'massachusetts', '$6,000', '$87,250', '$3,356', '$7,271', '27.3%'],
  [40, 'Idaho', 'idaho', '$6,113', '$87,137', '$3,351', '$7,261', '27.4%'],
  [41, 'Virginia', 'virginia', '$6,183', '$87,068', '$3,349', '$7,256', '27.4%'],
  [42, 'Kansas', 'kansas', '$6,183', '$87,067', '$3,349', '$7,256', '27.4%'],
  [43, 'Connecticut', 'connecticut', '$6,250', '$87,000', '$3,346', '$7,250', '27.5%'],
  [44, 'New York', 'new-york', '$6,464', '$86,786', '$3,338', '$7,232', '27.7%'],
  [45, 'Delaware', 'delaware', '$6,672', '$86,579', '$3,330', '$7,215', '27.9%'],
  [46, 'Minnesota', 'minnesota', '$6,723', '$86,527', '$3,328', '$7,211', '27.9%'],
  [47, 'Maine', 'maine', '$7,042', '$86,208', '$3,316', '$7,184', '28.2%'],
  [48, 'California', 'california', '$7,298', '$85,952', '$3,306', '$7,163', '28.4%'],
  [49, 'Hawaii', 'hawaii', '$8,972', '$84,278', '$3,241', '$7,023', '29.8%'],
  [50, 'Oregon', 'oregon', '$9,959', '$83,291', '$3,204', '$6,941', '30.6%'],
]

export default function Salary120000AfterTaxes() {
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
          aria-label="A $120,000 salary split into federal income tax, Social Security, Medicare, and $93,250 of take-home pay, with a ruler showing $1,800 of room left in the 22% bracket"
        >
          <rect width="600" height="200" rx="12" fill="#0891b2" />
          <rect x="20" y="20" width="560" height="160" rx="8" fill="rgba(255,255,255,0.1)" />
          <text x="40" y="50" fontSize="13" fontWeight="600" fill="rgba(255,255,255,0.9)" fontFamily="sans-serif">WHERE $120,000 GOES, NO-TAX STATE, 2026</text>
          {/* stacked bar: 520px wide = $120,000 */}
          <rect x="40" y="66" width="404" height="34" rx="3" fill="#ffffff" />
          <rect x="444" y="66" width="76" height="34" fill="#fde68a" />
          <rect x="520" y="66" width="32" height="34" fill="#a5f3fc" />
          <rect x="552" y="66" width="8" height="34" fill="#cffafe" />
          <text x="52" y="88" fontSize="12" fontWeight="700" fill="#0e7490" fontFamily="monospace">Take-home $93,250</text>
          <text x="448" y="120" fontSize="10" fill="#ffffff" fontFamily="monospace">Federal</text>
          <text x="448" y="133" fontSize="10" fill="#ffffff" fontFamily="monospace">$17,570</text>
          {/* bracket ruler */}
          <line x1="40" y1="158" x2="560" y2="158" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
          <line x1="500" y1="150" x2="500" y2="166" stroke="#fde68a" strokeWidth="3" />
          <line x1="540" y1="150" x2="540" y2="166" stroke="#ffffff" strokeWidth="3" />
          <text x="40" y="150" fontSize="11" fill="rgba(255,255,255,0.9)" fontFamily="monospace">FICA $9,180</text>
          <text x="40" y="176" fontSize="11" fill="rgba(255,255,255,0.9)" fontFamily="monospace">22% bracket ends at $121,800 gross</text>
          <text x="520" y="146" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fde68a" fontFamily="monospace">$1,800</text>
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
        $120,000 Salary After Taxes in 2026: Take-Home Pay in All 50 States
      </h1>

      <ArticleMeta slug="120000-salary-after-taxes-by-state" />

      {/* In short */}
      <div
        style={{
          background: '#ecfeff',
          border: '1px solid #a5f3fc',
          borderRadius: '12px',
          padding: '1.25rem 1.5rem',
          marginBottom: '2rem',
        }}
      >
        <p style={{ fontSize: '0.8125rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#0891b2', marginBottom: '0.5rem' }}>
          In short
        </p>
        <p style={{ fontSize: '1.0625rem', lineHeight: 1.7, color: '#1e293b', margin: 0 }}>
          A single filer earning $120,000 in 2026 keeps <strong>$93,250</strong> a year in a state with no income tax, about <strong>$3,587 every two weeks</strong> or $7,771 a month. In states with an income tax, take-home runs from $90,666 in Ohio down to $83,291 in Oregon. Your top federal rate is 22%, and you are only $1,800 of salary away from the 24% bracket.
        </p>
      </div>

      <p style={p}>
        A $120,000 salary puts you in an interesting spot. You pay Social Security on every dollar, because you are well under the $184,500 wage base. You are far from the $200,000 line where the Additional Medicare Tax starts. But you sit right at the top edge of the 22% federal bracket, so the next raise, bonus, or overtime check is taxed a little harder than the pay you already have. This guide shows what you keep in every state, how the federal math works line by line, and how raises, bonuses, a 401(k), and your filing status change the number.
      </p>

      <p style={p}>
        Every figure below comes from this site&rsquo;s own paycheck calculator for the single-filer, standard-deduction case, using the 2026 federal brackets and standard deduction from{' '}
        <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" target="_blank" rel="noopener noreferrer" style={link}>IRS Revenue Procedure 2025-32</a>. It assumes no pre-tax deductions unless a section says otherwise. City, county, and transit taxes are not included. Our{' '}
        <a href="/blog/local-income-taxes-2026" style={link}>local income tax guide</a> covers the places that add one.
      </p>

      <h2 style={h2}>How much is $120,000 a year after taxes?</h2>

      <p style={p}>
        In a state without a wage income tax, $120,000 becomes <strong>$93,250</strong> of take-home pay. You pay $26,750 in taxes, an all-in rate of 22.3%. Here is where the money goes:
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Line item</th>
              <th style={thR}>Annual</th>
              <th style={thR}>Per biweekly check</th>
              <th style={thR}>Share of gross</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Gross salary', '$120,000', '$4,615.38', '100.0%'],
              ['Federal income tax', '$17,570', '$675.77', '14.6%'],
              ['Social Security (6.2%)', '$7,440', '$286.15', '6.2%'],
              ['Medicare (1.45%)', '$1,740', '$66.92', '1.5%'],
              ['State income tax (no-tax state)', '$0', '$0.00', '0.0%'],
            ].map(([label, amt, bw, share], i) => (
              <tr key={label} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>{label}</td>
                <td style={tdR}>{amt}</td>
                <td style={tdR}>{bw}</td>
                <td style={tdR}>{share}</td>
              </tr>
            ))}
            <tr style={{ background: '#ecfdf5' }}>
              <td style={{ ...td, fontWeight: 700, color: '#1e293b', borderTop: '2px solid #e2e8f0' }}>Take-home pay</td>
              <td style={{ ...tdR, fontWeight: 700, color: '#1e293b', borderTop: '2px solid #e2e8f0' }}>$93,250</td>
              <td style={{ ...tdR, fontWeight: 700, color: '#1e293b', borderTop: '2px solid #e2e8f0' }}>$3,586.54</td>
              <td style={{ ...tdR, fontWeight: 700, color: '#1e293b', borderTop: '2px solid #e2e8f0' }}>77.7%</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p style={p}>
        How that lands in your account depends on how often you are paid. The yearly total is the same, but the size of each check is not:
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Pay schedule</th>
              <th style={thR}>Checks a year</th>
              <th style={thR}>Gross per check</th>
              <th style={thR}>Net, no-tax state</th>
              <th style={thR}>Net, California</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Weekly', '52', '$2,307.69', '$1,793.27', '$1,652.92'],
              ['Biweekly', '26', '$4,615.38', '$3,586.54', '$3,305.85'],
              ['Semimonthly', '24', '$5,000.00', '$3,885.42', '$3,581.33'],
              ['Monthly', '12', '$10,000.00', '$7,770.83', '$7,162.67'],
            ].map(([label, n, g, a, b], i) => (
              <tr key={label} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>{label}</td>
                <td style={tdR}>{n}</td>
                <td style={tdR}>{g}</td>
                <td style={tdR}>{a}</td>
                <td style={tdR}>{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={p}>
        A common budgeting mistake is to treat a biweekly check as half a month. It is not. A biweekly check of $3,586.54 is $298.88 smaller than a semimonthly one, because the year is split into 26 pieces instead of 24. If you build a monthly budget from two biweekly checks, you plan on $7,173 instead of the real $7,771 average and get two &ldquo;extra&rdquo; checks a year. That is fine as long as rent is not set to a number that only works in a three-check month. Our{' '}
        <a href="/blog/weekly-vs-biweekly-vs-monthly-pay" style={link}>pay frequency guide</a> covers the trade-offs.
      </p>

      <h2 style={h2}>How is federal tax calculated on a $120,000 salary?</h2>

      <p style={p}>
        The IRS first subtracts the 2026 standard deduction of $16,100. The rest is taxed in layers, and each layer keeps its own rate. At $120,000 you touch three of the seven brackets. Here is the full calculation from gross pay to net pay:
      </p>

      <div style={mono}>
        <div><strong>Step 1. Taxable income</strong></div>
        <div>$120,000 gross &minus; $16,100 standard deduction = $103,900</div>
        <div style={{ marginTop: '0.75rem' }}><strong>Step 2. Federal income tax by bracket</strong></div>
        <div>10% on the first $12,400 = $1,240</div>
        <div>12% on $12,400 to $50,400 ($38,000) = $4,560</div>
        <div>22% on $50,400 to $103,900 ($53,500) = $11,770</div>
        <div>Federal income tax = <strong>$17,570</strong></div>
        <div style={{ marginTop: '0.75rem' }}><strong>Step 3. FICA</strong></div>
        <div>Social Security: $120,000 &times; 6.2% = $7,440</div>
        <div>Medicare: $120,000 &times; 1.45% = $1,740</div>
        <div style={{ marginTop: '0.75rem' }}><strong>Step 4. Net pay (no state income tax)</strong></div>
        <div>$120,000 &minus; $17,570 &minus; $7,440 &minus; $1,740 = <strong>$93,250</strong></div>
        <div>Average biweekly: $93,250 &divide; 26 = <strong>$3,586.54</strong></div>
      </div>

      <p style={p}>
        Your average federal rate is 14.6%, even though your top rate is 22%. That gap is why &ldquo;I&rsquo;m in the 22% bracket&rdquo; does not mean you lose 22% of your pay to federal tax. Only the slice above $50,400 of taxable income is taxed at 22%. Our{' '}
        <a href="/blog/tax-brackets-explained" style={link}>tax brackets explainer</a> walks through the idea in more depth.
      </p>

      <h2 style={h2}>What is $120,000 after taxes in each state?</h2>

      <p style={p}>
        Federal tax and FICA are identical in all 50 states, so the state income tax decides the ranking. On $120,000 the gap between the best and worst state is <strong>$9,959 a year</strong>, or about $383 per biweekly paycheck. Click any state to run your own numbers.
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Rank</th>
              <th style={th}>State</th>
              <th style={thR}>State tax</th>
              <th style={thR}>Take-home</th>
              <th style={thR}>Biweekly</th>
              <th style={thR}>Monthly</th>
              <th style={thR}>All-in rate</th>
            </tr>
          </thead>
          <tbody>
            {stateRows.map(([rank, name, slug, st, net, bw, mo, eff], i) => (
              <tr key={slug} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>{rank}</td>
                <td style={td}>
                  <a href={`/${slug}`} style={link}>{name}</a>
                </td>
                <td style={tdR}>{st}</td>
                <td style={{ ...tdR, color: '#1e293b', fontWeight: 600 }}>{net}</td>
                <td style={tdR}>{bw}</td>
                <td style={tdR}>{mo}</td>
                <td style={tdR}>{eff}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={p}>
        A few patterns stand out. The flat-tax states sit right behind the nine no-tax states. <a href="/ohio" style={link}>Ohio</a>, <a href="/arizona" style={link}>Arizona</a>, and <a href="/pennsylvania" style={link}>Pennsylvania</a> all keep you within $3,700 of <a href="/texas" style={link}>Texas</a>. The middle of the table is tight: 34 states fall between $86,000 and $90,000, so for most moves the state tax matters less than rent. And the West Coast splits hard. Moving from <a href="/oregon" style={link}>Oregon</a> to <a href="/washington" style={link}>Washington</a> is worth $9,959 a year at this salary, while <a href="/california" style={link}>California</a> costs $7,298 compared with Nevada.
      </p>

      <p style={p}>
        Why is Oregon last at this income and not California? Oregon reaches its 8.75% rate at only $10,750 of taxable income, so almost all of your pay is taxed at that rate. California&rsquo;s rate on your top dollars is higher, 9.3% in this calculator&rsquo;s table, but its 1% to 8% brackets cover the first $68,350 of taxable income. Here is the Oregon math from the state table this site uses:
      </p>

      <div style={mono}>
        <div><strong>Oregon state income tax on $120,000</strong></div>
        <div>$120,000 &minus; $2,745 standard deduction = $117,255 taxable</div>
        <div>4.75% on the first $4,300 = $204.25</div>
        <div>6.75% on $4,300 to $10,750 ($6,450) = $435.38</div>
        <div>8.75% on $10,750 to $117,255 ($106,505) = $9,319.19</div>
        <div>Oregon tax = <strong>$9,958.81</strong></div>
        <div style={{ marginTop: '0.75rem' }}>Take-home: $93,250 &minus; $9,959 = <strong>$83,291</strong></div>
      </div>

      <p style={p}>
        Flat-tax states are simpler. Pennsylvania taxes wages at 3.07% with no standard deduction in this calculator, so the state line is $120,000 &times; 3.07% = $3,684, and take-home is $89,566. Washington has no wage income tax but does run its own payroll programs. Our{' '}
        <a href="/blog/state-disability-insurance-sdi-paycheck" style={link}>state disability insurance guide</a> covers payroll deductions in California, Washington, and other states that are not in this table.
      </p>

      <h2 style={h2}>How close is $120,000 to the 24% tax bracket?</h2>

      <p style={p}>
        Very close. For a single filer, the 24% bracket starts at $105,700 of taxable income. Add back the $16,100 standard deduction and that is <strong>$121,800 of gross salary</strong>. You have $1,800 of room. Every dollar past that point costs you 24% federal plus 7.65% FICA instead of 22% plus 7.65%.
      </p>

      <p style={p}>
        This does not mean a raise can shrink your take-home. Only the dollars above the line get the higher rate. But it does change how much of a raise you keep. Here is what the calculator shows for a single filer in Texas:
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Gross salary</th>
              <th style={thR}>Federal income tax</th>
              <th style={thR}>Take-home</th>
              <th style={thR}>All-in rate</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['$100,000', '$13,170', '$79,180', '20.8%'],
              ['$110,000', '$15,370', '$86,215', '21.6%'],
              ['$120,000', '$17,570', '$93,250', '22.3%'],
              ['$121,800 (top of 22%)', '$17,966', '$94,516', '22.4%'],
              ['$125,000', '$18,734', '$96,704', '22.6%'],
              ['$130,000', '$19,934', '$100,121', '23.0%'],
              ['$150,000', '$24,734', '$113,791', '24.1%'],
            ].map(([g, f, t, e], i) => (
              <tr key={g} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>{g}</td>
                <td style={tdR}>{f}</td>
                <td style={{ ...tdR, color: '#1e293b', fontWeight: 600 }}>{t}</td>
                <td style={tdR}>{e}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={p}>
        The first $1,800 of a raise keeps 70.35 cents per dollar, which is $1,266 of take-home. The next $3,200, up to $125,000, keeps 68.35 cents per dollar, which is $2,188. So a $5,000 raise from $120,000 is worth $3,454 a year in Texas, or about $133 more per biweekly check. In a state with an income tax, subtract your state&rsquo;s top rate too. Our{' '}
        <a href="/blog/what-happens-to-taxes-when-you-get-a-raise" style={link}>raise guide</a> and{' '}
        <a href="/blog/1-dollar-raise-after-taxes" style={link}>$1 raise breakdown</a> show the same math at other incomes.
      </p>

      <h2 style={h2}>Will a bonus be under-withheld at $120,000?</h2>

      <p style={p}>
        Slightly. Employers usually withhold federal tax on a bonus at a flat 22% supplemental rate, a rate the IRS says remains 22% (
        <a href="https://www.irs.gov/publications/p15" target="_blank" rel="noopener noreferrer" style={link}>IRS Publication 15</a>
        ). Because a bonus pushes you past $121,800, part of it is really taxed at 24%. On a $5,000 bonus in Texas:
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Tax on a $5,000 bonus</th>
              <th style={thR}>Withheld at 22%</th>
              <th style={thR}>Actually owed</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Federal income tax', '$1,100.00', '$1,164.00'],
              ['Social Security 6.2%', '$310.00', '$310.00'],
              ['Medicare 1.45%', '$72.50', '$72.50'],
              ['Bonus you keep', '$3,517.50', '$3,453.50'],
            ].map(([label, w, o], i) => (
              <tr key={label} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>{label}</td>
                <td style={tdR}>{w}</td>
                <td style={tdR}>{o}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={p}>
        The federal owed figure is $1,800 &times; 22% plus $3,200 &times; 24%, which is $396 plus $768. The $64 gap will not hurt anyone on its own. On a $10,000 bonus it grows to $164, and if your regular withholding was already a bit light, the two can add up to a small bill in April. The fix is an extra few dollars per check on line 4(c) of your{' '}
        <a href="/blog/understanding-your-w4" style={link}>Form W-4</a>. Our{' '}
        <a href="/blog/how-bonuses-are-taxed" style={link}>bonus tax guide</a> covers the aggregate method some employers use instead.
      </p>

      <h2 style={h2}>What does a 401(k) do to a $120,000 paycheck?</h2>

      <p style={p}>
        The 2026 employee deferral limit is $24,500, plus an $8,000 catch-up if you are 50 or older (
        <a href="https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" target="_blank" rel="noopener noreferrer" style={link}>IRS, 2026 limits</a>
        ). A traditional 401(k) lowers federal and state taxable income but not Social Security or Medicare. Here is what the calculator shows for a 5% contribution ($6,000) and for the full $24,500, which is 20.4% of pay:
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>State</th>
              <th style={thR}>No 401(k)</th>
              <th style={thR}>5% ($6,000)</th>
              <th style={thR}>Real cost of 5%</th>
              <th style={thR}>Max ($24,500)</th>
              <th style={thR}>Real cost of max</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Texas', 'texas', '$93,250', '$88,570', '$4,680', '$74,140', '$19,110'],
              ['Illinois', 'illinois', '$87,310', '$82,927', '$4,383', '$69,413', '$17,897'],
              ['New York', 'new-york', '$86,786', '$82,481', '$4,305', '$69,208', '$17,578'],
              ['California', 'california', '$85,952', '$81,830', '$4,122', '$69,121', '$16,831'],
              ['Oregon', 'oregon', '$83,291', '$79,136', '$4,155', '$66,325', '$16,966'],
            ].map(([name, slug, a, b, c, d, e], i) => (
              <tr key={slug} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>
                  <a href={`/${slug}`} style={link}>{name}</a>
                </td>
                <td style={tdR}>{a}</td>
                <td style={tdR}>{b}</td>
                <td style={{ ...tdR, color: '#1e293b', fontWeight: 600 }}>{c}</td>
                <td style={tdR}>{d}</td>
                <td style={{ ...tdR, color: '#1e293b', fontWeight: 600 }}>{e}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={p}>
        A 5% contribution sends $6,000 to your retirement account but only cuts your Texas take-home by $4,680, about $180 per biweekly check. The other $1,320 is federal tax you no longer pay. Maxing out saves $5,390 of federal tax, which is $24,500 &times; 22%. A useful side effect: contributions push your taxable income further below the 24% line, so a later raise or bonus stays in the 22% bracket longer. Our{' '}
        <a href="/blog/how-401k-contributions-affect-your-paycheck" style={link}>401(k) paycheck guide</a> shows other contribution rates.
      </p>

      <h3 style={h3}>The IRA rule that trips people up at $120,000</h3>

      <p style={p}>
        If you have a 401(k) at work, a traditional IRA contribution is only fully deductible for single filers with modified adjusted gross income under $81,000, and the deduction is gone at $91,000 in 2026 (
        <a href="https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" target="_blank" rel="noopener noreferrer" style={link}>IRS, 2026 limits</a>
        ). At $120,000 you are well past that, so a traditional IRA gives you no tax break this year. A Roth IRA is still open to you: the single-filer phase-out does not start until $153,000. You can put in up to $7,500. The decision rule is simple. At this salary, use the 401(k) for the upfront deduction and a Roth IRA for extra savings, not a traditional IRA. Our{' '}
        <a href="/blog/roth-ira-vs-traditional-ira-2026" style={link}>Roth vs traditional IRA guide</a> explains the trade-off.
      </p>

      <h2 style={h2}>Does filing status change take-home on $120,000?</h2>

      <p style={p}>
        Yes, by thousands of dollars. These are the calculator&rsquo;s results for one $120,000 salary with no other household income:
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Filing status</th>
              <th style={thR}>Federal tax</th>
              <th style={thR}>Top bracket</th>
              <th style={thR}>Take-home, Texas</th>
              <th style={thR}>Take-home, California</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Single', '$17,570', '22%', '$93,250', '$85,952'],
              ['Head of household', '$13,988', '22%', '$96,832', '$89,534'],
              ['Married filing jointly (one earner)', '$10,040', '12%', '$100,780', '$96,984'],
            ].map(([label, f, b, t, c], i) => (
              <tr key={label} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>{label}</td>
                <td style={tdR}>{f}</td>
                <td style={tdR}>{b}</td>
                <td style={tdR}>{t}</td>
                <td style={tdR}>{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={p}>
        A married couple with one $120,000 earner keeps $7,530 more in Texas than a single filer, because the joint standard deduction is $32,200 and the joint brackets are twice as wide. That couple never leaves the 12% bracket. If both spouses work, the second income stacks on top of the first, and your W-4s need the two-earner box checked to avoid under-withholding. Our{' '}
        <a href="/blog/how-marriage-changes-your-taxes" style={link}>marriage and taxes guide</a> covers two-income households.
      </p>

      <h2 style={h2}>Frequently asked questions</h2>

      <h3 style={h3}>How much is $120,000 a year biweekly after taxes?</h3>
      <p style={p}>
        A single filer in a no-tax state takes home about $3,587 every two weeks on $120,000 in 2026. In states with an income tax, it runs from $3,487 in Ohio down to $3,204 in Oregon. Health insurance and retirement deductions will lower the number on your actual stub.
      </p>

      <h3 style={h3}>How much is $120,000 a year per month after taxes?</h3>
      <p style={p}>
        About $7,771 a month in a no-tax state, $7,276 in Illinois, and $7,163 in California for a single filer. If you are paid biweekly, most months bring two checks totaling about $7,173, and two months a year bring a third check.
      </p>

      <h3 style={h3}>What tax bracket is a $120,000 salary in?</h3>
      <p style={p}>
        A single filer has $103,900 of taxable income after the $16,100 standard deduction, so the top dollar is in the 22% bracket. The 24% bracket starts at $121,800 of gross salary. A married couple filing jointly on one $120,000 salary is in the 12% bracket.
      </p>

      <h3 style={h3}>How much is $120,000 a year per hour?</h3>
      <p style={p}>
        At 40 hours a week for 52 weeks, $120,000 is $57.69 an hour before taxes. After taxes in a no-tax state, $93,250 works out to about $44.83 per hour worked. Our{' '}
        <a href="/blog/how-to-calculate-hourly-rate-from-salary" style={link}>hourly rate guide</a> shows the math for other schedules.
      </p>

      <h3 style={h3}>Is $120,000 a good salary for a single person?</h3>
      <p style={p}>
        By take-home alone it is comfortable in every state, since even Oregon leaves you $83,291. Whether it feels that way depends on housing. Our{' '}
        <a href="/blog/good-salary-by-state" style={link}>good salary by state guide</a> and{' '}
        <a href="/blog/how-much-house-can-i-afford-on-my-salary" style={link}>house affordability guide</a> test it against local costs. For nearby salary levels, see the{' '}
        <a href="/blog/100000-salary-after-taxes-by-state" style={link}>$100,000</a> and{' '}
        <a href="/blog/150000-salary-after-taxes-by-state" style={link}>$150,000</a> guides.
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
          Run Your Own $120,000 Paycheck
        </p>
        <p style={{ fontSize: '0.9375rem', color: '#475569', marginBottom: '1rem', lineHeight: 1.6 }}>
          Choose your state, filing status, pay schedule, and 401(k) percentage to see your exact take-home per check.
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
          <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>IRS, Revenue Procedure 2025-32 (2026 brackets and standard deductions)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.ssa.gov/oact/cola/cbb.html" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>SSA, Contribution and Benefit Base (2026 Social Security wage base)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/publications/p15" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>IRS, Publication 15, Employer&rsquo;s Tax Guide (22% supplemental wage rate)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>IRS, 401(k) limit increases to $24,500 for 2026, IRA limit increases to $7,500 (catch-up, IRA deduction and Roth IRA phase-outs)</a>
        </li>
      </ul>

      <ArticleFooter current="120000-salary-after-taxes-by-state" />
    </article>
  )
}
