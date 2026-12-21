import type { Metadata } from 'next'
import ArticleFooter from '@/components/ArticleFooter'
import ArticleMeta from '@/components/ArticleMeta'

export const metadata: Metadata = {
  title: { absolute: 'Software Engineer Take-Home Pay by State: 2026 Salary After Taxes' },
  description:
    'The median software developer earns $135,980 and keeps $104,208 in a no-tax state in 2026. See all 50 states, RSU withholding gaps, and 401(k) math.',
  alternates: { canonical: '/blog/software-engineer-take-home-pay-by-state' },
  keywords:
    'software engineer take home pay, software engineer salary after taxes, software developer take home pay by state, how much do software engineers make after taxes, software engineer biweekly paycheck, RSU withholding 22%, software engineer salary 2026',
  openGraph: {
    type: 'article',
    url: '/blog/software-engineer-take-home-pay-by-state',
    images: [{ url: '/og/blog/software-engineer-take-home-pay-by-state', width: 1200, height: 630 }],
    title: 'Software Engineer Take-Home Pay by State: 2026 Salary After Taxes',
    description:
      'A Washington developer at the state median keeps $125,096. A California developer earns more and keeps $118,117. The 50-state table, RSU math, and 401(k) trade-offs.',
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
  fontSize: '0.9375rem',
  color: '#1e293b',
  lineHeight: 1.8,
  whiteSpace: 'pre-wrap',
} as const

// [state, slug, BLS median wage, state income tax, annual take-home, biweekly, share kept]
// Wages: BLS OEWS May 2025 median annual wage for software developers (15-1252) by state.
// Alaska's median is not published, so the national median is used there (marked *).
// Taxes: this site's calculator, single filer, standard deduction, tax year 2026.
const stateRows: [string, string, string, string, string, string, string][] = [
  ['Washington', 'washington', '$166,540', '$0.00', '$125,096.09', '$4,811.39', '75.1%'],
  ['California', 'california', '$174,410', '$12,357.76', '$118,117.48', '$4,542.98', '67.7%'],
  ['Massachusetts', 'massachusetts', '$165,210', '$8,260.50', '$115,926.54', '$4,458.71', '70.2%'],
  ['New York', 'new-york', '$166,180', '$9,350.00', '$115,500.03', '$4,442.31', '69.5%'],
  ['New Hampshire', 'new-hampshire', '$139,720', '$0.00', '$106,764.62', '$4,106.33', '76.4%'],
  ['Alaska', 'alaska', '$135,980*', '$0.00', '$104,208.33', '$4,008.01', '76.6%'],
  ['Texas', 'texas', '$132,150', '$0.00', '$101,590.53', '$3,907.33', '76.9%'],
  ['Florida', 'florida', '$130,980', '$0.00', '$100,790.83', '$3,876.57', '77.0%'],
  ['Colorado', 'colorado', '$138,390', '$5,446.76', '$100,408.81', '$3,861.88', '72.6%'],
  ['Maryland', 'maryland', '$138,680', '$6,531.83', '$99,521.96', '$3,827.77', '71.8%'],
  ['Nevada', 'nevada', '$128,810', '$0.00', '$99,307.64', '$3,819.52', '77.1%'],
  ['North Carolina', 'north-carolina', '$134,710', '$4,866.20', '$98,474.08', '$3,787.46', '73.1%'],
  ['New Jersey', 'new-jersey', '$135,940', '$6,533.13', '$97,647.86', '$3,755.69', '71.8%'],
  ['Virginia', 'virginia', '$136,460', '$7,128.95', '$97,407.46', '$3,746.44', '71.4%'],
  ['Arizona', 'arizona', '$129,690', '$2,877.25', '$97,031.87', '$3,732.00', '74.8%'],
  ['Oregon', 'oregon', '$142,720', '$12,119.03', '$96,696.10', '$3,719.08', '67.8%'],
  ['Connecticut', 'connecticut', '$134,120', '$7,097.20', '$95,839.82', '$3,686.15', '71.5%'],
  ['Rhode Island', 'rhode-island', '$130,590', '$4,927.40', '$95,596.87', '$3,676.80', '73.2%'],
  ['Illinois', 'illinois', '$132,110', '$6,539.45', '$95,023.74', '$3,654.76', '71.9%'],
  ['Tennessee', 'tennessee', '$122,430', '$0.00', '$94,946.91', '$3,651.80', '77.6%'],
  ['Delaware', 'delaware', '$133,020', '$7,530.82', '$94,654.35', '$3,640.55', '71.2%'],
  ['Georgia', 'georgia', '$131,010', '$6,176.62', '$94,634.72', '$3,639.80', '72.2%'],
  ['Idaho', 'idaho', '$131,590', '$6,785.42', '$94,422.35', '$3,631.63', '71.8%'],
  ['Pennsylvania', 'pennsylvania', '$126,550', '$3,885.09', '$93,877.84', '$3,610.69', '74.2%'],
  ['Utah', 'utah', '$128,810', '$5,796.45', '$93,511.19', '$3,596.58', '72.6%'],
  ['South Carolina', 'south-carolina', '$129,450', '$6,267.30', '$93,477.78', '$3,595.30', '72.2%'],
  ['Minnesota', 'minnesota', '$130,050', '$7,512.34', '$92,642.84', '$3,563.19', '71.2%'],
  ['Missouri', 'missouri', '$126,120', '$5,243.12', '$92,225.90', '$3,547.15', '73.1%'],
  ['Michigan', 'michigan', '$125,570', '$5,336.73', '$91,756.37', '$3,529.09', '73.1%'],
  ['New Mexico', 'new-mexico', '$124,520', '$5,106.58', '$91,268.84', '$3,510.34', '73.3%'],
  ['Vermont', 'vermont', '$125,280', '$5,835.68', '$91,059.20', '$3,502.28', '72.7%'],
  ['Wyoming', 'wyoming', '$115,170', '$0.00', '$89,852.10', '$3,455.85', '78.0%'],
  ['Wisconsin', 'wisconsin', '$122,660', '$5,413.15', '$89,690.96', '$3,449.65', '73.1%'],
  ['Alabama', 'alabama', '$122,540', '$5,962.00', '$89,060.09', '$3,425.39', '72.7%'],
  ['West Virginia', 'west-virginia', '$121,000', '$5,306.70', '$88,646.80', '$3,409.49', '73.3%'],
  ['Montana', 'montana', '$121,990', '$6,090.01', '$88,556.16', '$3,406.01', '72.6%'],
  ['Maine', 'maine', '$123,120', '$7,265.31', '$88,153.22', '$3,390.51', '71.6%'],
  ['Oklahoma', 'oklahoma', '$118,100', '$5,119.63', '$86,793.73', '$3,338.22', '73.5%'],
  ['Hawaii', 'hawaii', '$124,040', '$9,305.40', '$86,741.94', '$3,336.23', '69.9%'],
  ['Ohio', 'ohio', '$114,090', '$2,421.10', '$86,671.22', '$3,333.51', '76.0%'],
  ['Iowa', 'iowa', '$114,890', '$3,811.02', '$85,844.10', '$3,301.70', '74.7%'],
  ['Kansas', 'kansas', '$113,420', '$5,807.94', '$82,813.03', '$3,185.12', '73.0%'],
  ['Nebraska', 'nebraska', '$110,900', '$4,474.91', '$82,373.24', '$3,168.20', '74.3%'],
  ['Kentucky', 'kentucky', '$109,010', '$4,234.00', '$81,284.54', '$3,126.33', '74.6%'],
  ['North Dakota', 'north-dakota', '$105,600', '$2,214.11', '$80,905.49', '$3,111.75', '76.6%'],
  ['Indiana', 'indiana', '$105,920', '$3,230.56', '$80,114.16', '$3,081.31', '75.6%'],
  ['Louisiana', 'louisiana', '$102,800', '$2,709.00', '$78,440.80', '$3,016.95', '76.3%'],
  ['Arkansas', 'arkansas', '$104,490', '$3,904.65', '$78,434.07', '$3,016.70', '75.1%'],
  ['South Dakota', 'south-dakota', '$96,310', '$0.00', '$76,584.08', '$2,945.54', '79.5%'],
  ['Mississippi', 'mississippi', '$95,330', '$4,093.32', '$71,801.33', '$2,761.59', '75.3%'],
]

// [state, slug, state income tax, annual take-home, biweekly] at the national median of $135,980.
const sameSalaryRows: [string, string, string, string, string][] = [
  ['No-tax states (AK, FL, NV, NH, SD, TN, TX, WA, WY)', 'states-with-no-income-tax', '$0.00', '$104,208.33', '$4,008.01'],
  ['Ohio', 'ohio', '$3,023.08', '$101,185.26', '$3,891.74'],
  ['Arizona', 'arizona', '$3,034.50', '$101,173.83', '$3,891.30'],
  ['Pennsylvania', 'pennsylvania', '$4,174.59', '$100,033.74', '$3,847.45'],
  ['North Carolina', 'north-carolina', '$4,916.88', '$99,291.45', '$3,818.90'],
  ['Colorado', 'colorado', '$5,340.72', '$98,867.61', '$3,802.60'],
  ['Georgia', 'georgia', '$6,434.56', '$97,773.77', '$3,760.53'],
  ['Illinois', 'illinois', '$6,731.01', '$97,477.32', '$3,749.13'],
  ['Massachusetts', 'massachusetts', '$6,799.00', '$97,409.33', '$3,746.51'],
  ['Virginia', 'virginia', '$7,101.35', '$97,106.98', '$3,734.88'],
  ['New York', 'new-york', '$7,462.50', '$96,745.83', '$3,720.99'],
  ['California', 'california', '$8,783.77', '$95,424.56', '$3,670.18'],
  ['Hawaii', 'hawaii', '$10,290.45', '$93,917.88', '$3,612.23'],
  ['Oregon', 'oregon', '$11,451.77', '$92,756.57', '$3,567.56'],
]

export default function SoftwareEngineerTakeHomePay() {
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
          aria-label="Code editor window beside a bar chart comparing software developer take-home pay in Washington, California, Texas, and Mississippi"
        >
          <rect width="600" height="200" rx="12" fill="#7c3aed" />
          <rect x="20" y="20" width="560" height="160" rx="8" fill="rgba(255,255,255,0.1)" />
          {/* Code window */}
          <rect x="44" y="40" width="200" height="120" rx="8" fill="rgba(0,0,0,0.25)" />
          <circle cx="60" cy="54" r="4" fill="rgba(255,255,255,0.6)" />
          <circle cx="74" cy="54" r="4" fill="rgba(255,255,255,0.45)" />
          <circle cx="88" cy="54" r="4" fill="rgba(255,255,255,0.3)" />
          <text x="60" y="84" fontSize="12" fill="#fff" fontFamily="monospace">gross = 135980</text>
          <text x="60" y="104" fontSize="12" fill="rgba(255,255,255,0.75)" fontFamily="monospace">fed  -= 21369</text>
          <text x="60" y="124" fontSize="12" fill="rgba(255,255,255,0.75)" fontFamily="monospace">fica -= 10402</text>
          <text x="60" y="146" fontSize="12" fontWeight="700" fill="#fff" fontFamily="monospace">net  = 104208</text>
          {/* Bars */}
          <text x="420" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff" fontFamily="sans-serif">TAKE-HOME AT STATE MEDIAN</text>
          <rect x="300" y="64" width="50" height="96" rx="4" fill="rgba(255,255,255,0.85)" />
          <rect x="365" y="69" width="50" height="91" rx="4" fill="rgba(255,255,255,0.65)" />
          <rect x="430" y="82" width="50" height="78" rx="4" fill="rgba(255,255,255,0.5)" />
          <rect x="495" y="105" width="50" height="55" rx="4" fill="rgba(255,255,255,0.35)" />
          <text x="325" y="174" textAnchor="middle" fontSize="11" fill="#fff" fontFamily="sans-serif">WA</text>
          <text x="390" y="174" textAnchor="middle" fontSize="11" fill="#fff" fontFamily="sans-serif">CA</text>
          <text x="455" y="174" textAnchor="middle" fontSize="11" fill="#fff" fontFamily="sans-serif">TX</text>
          <text x="520" y="174" textAnchor="middle" fontSize="11" fill="#fff" fontFamily="sans-serif">MS</text>
          <text x="325" y="58" textAnchor="middle" fontSize="10" fill="#fff" fontFamily="monospace">$125K</text>
          <text x="390" y="63" textAnchor="middle" fontSize="10" fill="#fff" fontFamily="monospace">$118K</text>
          <text x="455" y="76" textAnchor="middle" fontSize="10" fill="#fff" fontFamily="monospace">$102K</text>
          <text x="520" y="99" textAnchor="middle" fontSize="10" fill="#fff" fontFamily="monospace">$72K</text>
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
        Software Engineer Take-Home Pay by State: 2026 Salary After Taxes
      </h1>

      <ArticleMeta slug="software-engineer-take-home-pay-by-state" />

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
        <p style={{ fontSize: '0.8125rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#92400e', marginBottom: '0.5rem' }}>
          In short
        </p>
        <p style={{ fontSize: '1.0625rem', lineHeight: 1.7, color: '#1e293b', margin: 0 }}>
          The median software developer earns <strong>$135,980</strong> a year. As a single filer in a state with no income tax, that becomes <strong>$104,208.33</strong> after 2026 taxes, or <strong>$4,008.01 every two weeks</strong>. At each state&rsquo;s own median wage, take-home runs from $125,096.09 in Washington down to $71,801.33 in Mississippi. If part of your pay comes as RSUs, expect your employer to under-withhold on them, often by thousands of dollars.
        </p>
      </div>

      <p style={p}>
        Software offers are quoted in gross pay, and the gap between gross and what lands in your account is bigger than most people expect at this income. A developer at the national median pays 22% and 24% federal rates on the top of their salary, plus 7.65% for Social Security and Medicare, plus whatever their state takes. This guide shows the 2026 numbers for all 50 states, works through one paycheck line by line, and covers the two things that trip up engineers most: stock vests and the Social Security cap.
      </p>

      <p style={p}>
        Every tax figure below comes from this site&rsquo;s own paycheck calculator, for a single filer taking the standard deduction with no pre-tax deductions unless a section says otherwise. Wage figures come from the Bureau of Labor Statistics.
      </p>

      <h2 style={h2}>How much does a software engineer make after taxes?</h2>

      <p style={p}>
        The BLS reports that the median annual wage for software developers was <strong>$135,980</strong> in May 2025, according to the{' '}
        <a href="https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm" style={link} {...ext}>Occupational Outlook Handbook</a>. The lowest 10% earned less than $82,460 and the highest 10% earned more than $214,670. About 1.7 million people held these jobs in 2025. That is base wage only. BLS wage data leaves out stock grants and most bonuses, which matters a lot in this field.
      </p>

      <p style={p}>
        Industry moves the number too. The same BLS page lists a median of $164,550 at software publishers and $132,050 in computer systems design and related services. Here is what four points on the pay scale look like after 2026 taxes in the three states with the most software jobs:
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Salary</th>
              <th style={thR}>Texas</th>
              <th style={thR}>New York</th>
              <th style={thR}>California</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ background: '#ffffff' }}>
              <td style={td}>$82,460 (10th percentile)</td>
              <td style={tdR}>$66,840.61</td>
              <td style={tdR}>$62,698.35</td>
              <td style={tdR}>$63,034.20</td>
            </tr>
            <tr style={{ background: '#f8fafc' }}>
              <td style={td}>$135,980 (national median)</td>
              <td style={tdR}>$104,208.33</td>
              <td style={tdR}>$96,745.83</td>
              <td style={tdR}>$95,424.56</td>
            </tr>
            <tr style={{ background: '#ffffff' }}>
              <td style={td}>$164,550 (software publishers median)</td>
              <td style={tdR}>$123,735.93</td>
              <td style={tdR}>$114,487.80</td>
              <td style={tdR}>$112,295.15</td>
            </tr>
            <tr style={{ background: '#f8fafc' }}>
              <td style={td}>$214,670 (90th percentile)</td>
              <td style={tdR}>$159,731.45</td>
              <td style={tdR}>$147,350.83</td>
              <td style={tdR}>$143,629.52</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style={note}>
        Annual take-home, single filer, standard deduction, 2026. New York figures include state tax only. New York City adds its own income tax on top, covered in our guide to{' '}
        <a href="/blog/local-income-taxes-2026" style={link}>local income taxes</a>.
      </p>

      <p style={p}>
        At the 10th percentile, New York and California take almost the same bite. Higher up, California&rsquo;s 9.3% bracket, which covers taxable income from $68,350 to $349,137 in this site&rsquo;s state data, pulls it below New York. By $214,670 a Texas developer keeps $16,101.93 more per year than a California developer with the same paycheck.
      </p>

      <h2 style={h2}>How much does a software engineer take home in each state?</h2>

      <p style={p}>
        The table below uses each state&rsquo;s own median wage for software developers from the BLS Occupational Employment and Wage Statistics program, not the national figure. That is the honest comparison, because pay varies far more between states than tax rates do. It is sorted by take-home pay, highest first.
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>State</th>
              <th style={thR}>Median wage</th>
              <th style={thR}>State income tax</th>
              <th style={thR}>Take-home</th>
              <th style={thR}>Biweekly</th>
              <th style={thR}>Share kept</th>
            </tr>
          </thead>
          <tbody>
            {stateRows.map(([name, slug, wage, tax, home, bi, kept], i) => (
              <tr key={slug} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>
                  <a href={`/${slug}`} style={link}>{name}</a>
                </td>
                <td style={tdR}>{wage}</td>
                <td style={tdR}>{tax}</td>
                <td style={{ ...tdR, color: '#059669', fontWeight: 600 }}>{home}</td>
                <td style={tdR}>{bi}</td>
                <td style={tdR}>{kept}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        Wages: BLS OEWS, May 2025, software developers (SOC 15-1252), state median annual wage. *BLS does not publish an Alaska median for this job, so the national median is used. Taxes: this site&rsquo;s calculator, single filer, standard deduction, tax year 2026. Local income taxes and state payroll programs are not included.
      </p>

      <p style={p}>
        Three patterns stand out. First, the high-wage tech states win on take-home even after state tax. A California developer at the state median of $174,410 keeps $118,117.48, which is $13,909.15 more than a developer earning the national median in a no-tax state. Second, the no-tax states with moderate pay, such as{' '}
        <a href="/texas" style={link}>Texas</a> at $132,150 and Florida at $130,980, land in the top ten because nothing comes off for state tax. Third, the gap between the top and the bottom is $53,294.76 a year, and almost all of that is wages, not taxes.
      </p>

      <h3 style={h3}>Washington versus California: the classic offer comparison</h3>

      <p style={p}>
        <a href="/california" style={link}>California</a> has the highest median wage on the list, $7,870 more than{' '}
        <a href="/washington" style={link}>Washington</a>. Yet the Washington developer takes home $6,978.61 more, because California charges $12,357.76 in state income tax and Washington charges none.
      </p>

      <p style={p}>
        Washington is not completely free of payroll deductions, though. Employees pay a WA Cares long-term care premium of{' '}
        <a href="https://wacaresfund.wa.gov/news/employers-role-wa-cares" style={link} {...ext}>0.58% of gross wages</a>, and the 2026 Paid Family and Medical Leave premium is{' '}
        <a href="https://esd.wa.gov/node/1109" style={link} {...ext}>1.13% of wages, with employees paying 71.43% of it</a>. On $166,540 that is $965.93 for WA Cares and $1,344.24 for paid leave, which brings Washington take-home to about $122,785.92. That is still $4,668.44 ahead of California, and California workers also pay State Disability Insurance, explained in our{' '}
        <a href="/blog/state-disability-insurance-sdi-paycheck" style={link}>SDI paycheck guide</a>, so the real gap is wider.
      </p>

      <h2 style={h2}>What if the salary is the same in every state?</h2>

      <p style={p}>
        Remote roles and companies with national pay bands often pay the same salary wherever you live. In that case the state income tax is the only thing that changes. Here is the national median of $135,980 in a sample of states:
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>State</th>
              <th style={thR}>State income tax</th>
              <th style={thR}>Take-home</th>
              <th style={thR}>Biweekly</th>
            </tr>
          </thead>
          <tbody>
            {sameSalaryRows.map(([name, slug, tax, home, bi], i) => (
              <tr key={slug} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>
                  <a href={slug === 'states-with-no-income-tax' ? '/blog/states-with-no-income-tax' : `/${slug}`} style={link}>{name}</a>
                </td>
                <td style={tdR}>{tax}</td>
                <td style={{ ...tdR, color: '#059669', fontWeight: 600 }}>{home}</td>
                <td style={tdR}>{bi}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>Salary $135,980 in every row. Single filer, standard deduction, tax year 2026, this site&rsquo;s calculator.</p>

      <p style={p}>
        On the same salary, the spread between a no-tax state and{' '}
        <a href="/oregon" style={link}>Oregon</a> is $11,451.77 a year, or about $440 per biweekly check. That is real money, but it is smaller than the gap between a typical and a strong offer. If you are choosing between a higher offer in a taxed state and a lower one in a no-tax state, run both through the calculator before you decide. Our guide to{' '}
        <a href="/blog/compare-job-offers-across-states" style={link}>comparing job offers across states</a> walks through the method, and{' '}
        <a href="/blog/remote-work-and-state-taxes" style={link}>remote work and state taxes</a> covers which state gets to tax you when you work from home.
      </p>

      <h2 style={h2}>How is a software engineer&rsquo;s paycheck calculated, step by step?</h2>

      <p style={p}>
        Here is the full math for a single developer earning the national median of $135,980 in a state with no income tax. Every figure is a 2026 figure. The federal standard deduction is $16,100 and the brackets come from{' '}
        <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" style={link} {...ext}>IRS Revenue Procedure 2025-32</a>. The FICA rates are on{' '}
        <a href="https://www.irs.gov/taxtopics/tc751" style={link} {...ext}>IRS Topic 751</a>.
      </p>

      <div style={mono}>
{`Gross salary                         $135,980.00
Standard deduction                  - $16,100.00
Federal taxable income               $119,880.00

Federal income tax
  10% on first $12,400                 $1,240.00
  12% on $12,400 to $50,400            $4,560.00
  22% on $50,400 to $105,700          $12,166.00
  24% on $105,700 to $119,880          $3,403.20
  Total federal tax                   $21,369.20

Social Security  $135,980 x 6.2%       $8,430.76
Medicare         $135,980 x 1.45%      $1,971.71
State income tax (no-tax state)            $0.00

Take-home  135,980 - 21,369.20
           - 8,430.76 - 1,971.71     $104,208.33
Per biweekly check (/26)               $4,008.01
Per month (/12)                        $8,684.03
Effective rate                             23.4%`}
      </div>

      <p style={p}>
        Notice that the effective rate is 23.4%, but the next dollar you earn is taxed at 24% federal plus 7.65% FICA, or 31.65%. That is why a $10,000 raise at this salary adds $6,835 to take-home in Texas or Washington. The same raise adds $6,210 in New York and $5,905 in California, where the 9.3% state bracket applies on top.
      </p>

      <p style={p}>
        A per-check view helps when you check your first pay stub. Gross per biweekly check is $5,230.00. Federal withholding should be close to $821.89, Social Security $324.26, and Medicare $75.84. If your W-4 is filled in as a single filer with no extra adjustments, your real check should be near $4,008.01 before benefits. Our guide to{' '}
        <a href="/blog/how-to-read-your-pay-stub" style={link}>reading your pay stub</a> explains each line.
      </p>

      <h2 style={h2}>Why do software engineers owe taxes when RSUs vest?</h2>

      <p style={p}>
        Restricted stock units are taxed as ordinary wages on the day they vest, at the share price that day. They show up on your pay stub and your W-2 like salary, and Social Security and Medicare apply to them. The trouble is withholding. Pay outside your regular salary counts as supplemental wages, and{' '}
        <a href="https://www.irs.gov/publications/p15" style={link} {...ext}>IRS Publication 15</a> lets employers withhold federal tax on it at a flat <strong>22%</strong> (37% once supplemental wages pass $1 million in a year). Many employers use that flat rate for stock vests.
      </p>

      <p style={p}>
        If your top bracket is 24% or 32%, 22% is not enough. Here is what that costs on a $40,000 vest, using the 2026 brackets:
      </p>

      <div style={mono}>
{`Developer A: salary $164,550 + $40,000 RSU vest
  Taxable income  204,550 - 16,100 = $188,450
  Whole vest falls in the 24% bracket
  Tax owed on vest   $40,000 x 24%      $9,600.00
  Withheld at 22%    $40,000 x 22%      $8,800.00
  Shortfall                               $800.00

Developer B: salary $214,670 + $40,000 RSU vest
  Taxable salary  214,670 - 16,100 = $198,570
  Vest from $198,570 to $238,570
    $3,205 at 24% (up to $201,775)        $769.20
    $36,795 at 32%                     $11,774.40
  Tax owed on vest                     $12,543.60
  Withheld at 22%                       $8,800.00
  Shortfall                             $3,743.60`}
      </div>

      <p style={p}>
        Developer B finds a $3,743.60 bill in April from one vest, before state tax. Quarterly vests make it worse. The fix is simple: raise your W-4 extra withholding (step 4(c)) or set money aside from each vest. Our guide to{' '}
        <a href="/blog/how-rsus-are-taxed" style={link}>how RSUs are taxed</a> covers sell-to-cover and cost basis, and{' '}
        <a href="/blog/how-bonuses-are-taxed" style={link}>how bonuses are taxed</a> explains the same 22% rule for cash bonuses.
      </p>

      <h2 style={h2}>Why does a developer&rsquo;s paycheck get bigger late in the year?</h2>

      <p style={p}>
        Social Security tax stops once your wages for the year reach the 2026{' '}
        <a href="https://www.ssa.gov/oact/cola/cbb.html" style={link} {...ext}>wage base of $184,500</a>. A developer at the 90th percentile, $214,670, earns $8,256.54 per biweekly check. After 22 checks they have earned $181,643.85, so the 23rd check crosses the cap. From the 24th check on, no Social Security comes out, and each check grows by $511.91.
      </p>

      <p style={p}>
        That raise is temporary. It resets on January 1. Stock vests count toward the cap too, so engineers with large RSU grants often hit it by midyear. Medicare has no cap, and once your wages pass $200,000 your employer must withhold an extra 0.9% on the excess, per{' '}
        <a href="https://www.irs.gov/taxtopics/tc751" style={link} {...ext}>IRS Topic 751</a>. At $214,670 that adds $132.03 to the year&rsquo;s Medicare tax. Both rules are covered in our guides to the{' '}
        <a href="/blog/social-security-wage-base-2026" style={link}>Social Security wage base</a> and the{' '}
        <a href="/blog/additional-medicare-tax-paycheck" style={link}>Additional Medicare Tax</a>.
      </p>

      <h2 style={h2}>How much does a 401(k) cut a developer&rsquo;s take-home pay?</h2>

      <p style={p}>
        Most tech employers offer a 401(k), and the IRS set the{' '}
        <a href="https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" style={link} {...ext}>2026 employee limit at $24,500</a>, with an $8,000 catch-up at age 50 and over. Traditional 401(k) money comes out before federal and most state income tax, but Social Security and Medicare still apply. So every dollar you save costs you less than a dollar of take-home.
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>401(k) on $135,980</th>
              <th style={thR}>Contribution</th>
              <th style={thR}>Texas take-home</th>
              <th style={thR}>California take-home</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ background: '#ffffff' }}>
              <td style={td}>None</td>
              <td style={tdR}>$0.00</td>
              <td style={tdR}>$104,208.33</td>
              <td style={tdR}>$95,424.56</td>
            </tr>
            <tr style={{ background: '#f8fafc' }}>
              <td style={td}>6%</td>
              <td style={tdR}>$8,158.80</td>
              <td style={tdR}>$98,007.64</td>
              <td style={tdR}>$89,982.64</td>
            </tr>
            <tr style={{ background: '#ffffff' }}>
              <td style={td}>10%</td>
              <td style={tdR}>$13,598.00</td>
              <td style={tdR}>$93,873.85</td>
              <td style={tdR}>$86,354.69</td>
            </tr>
            <tr style={{ background: '#f8fafc' }}>
              <td style={td}>Maximum</td>
              <td style={tdR}>$24,500.00</td>
              <td style={tdR}>$85,381.93</td>
              <td style={tdR}>$78,876.66</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style={note}>Single filer, standard deduction, 2026, this site&rsquo;s calculator with the 401(k) percentage set. Employer match not included.</p>

      <p style={p}>
        Maxing out costs a Texas developer $18,826.40 of take-home to put $24,500 away, so taxes cover $5,673.60 of it. In California the take-home cost is $16,547.90 and the tax savings are $7,952.10, because state tax drops too. The maximum also pulls this developer&rsquo;s taxable income down from the 24% bracket into the 22% bracket. Our guide to{' '}
        <a href="/blog/how-401k-contributions-affect-your-paycheck" style={link}>how 401(k) contributions affect your paycheck</a> goes deeper, including Roth versus traditional.
      </p>

      <h2 style={h2}>What else shows up on a tech pay stub?</h2>

      <ul style={ul}>
        <li style={li}><strong>Health, dental, and HSA:</strong> Section 125 premiums come out before income tax and FICA, so they shrink your taxes as well as your check.</li>
        <li style={li}><strong>ESPP:</strong> employee stock purchase plan contributions come out after tax. Our{' '}<a href="/blog/espp-employee-stock-purchase-plan-taxes-2026" style={link}>ESPP guide</a> explains the discount and how it is taxed.</li>
        <li style={li}><strong>Imputed income:</strong> some perks, such as group term life coverage above the tax-free amount, add phantom wages to your stub. See{' '}<a href="/blog/imputed-income-explained-2026" style={link}>imputed income explained</a>.</li>
        <li style={li}><strong>Contract work:</strong> if you are paid on a 1099 instead of a W-2, no tax is withheld and you owe both halves of FICA. Our{' '}<a href="/blog/w2-vs-1099-taxes" style={link}>W-2 vs 1099 guide</a> compares the two.</li>
      </ul>

      <h2 style={h2}>Frequently asked questions</h2>

      <h3 style={h3}>How much does a software engineer make biweekly after taxes?</h3>
      <p style={p}>
        At the national median of $135,980, a single filer in a no-tax state takes home $4,008.01 every two weeks in 2026. At each state&rsquo;s own median, the biweekly check runs from $4,811.39 in Washington to $2,761.59 in Mississippi. Pre-tax benefits and a 401(k) lower those numbers.
      </p>

      <h3 style={h3}>Do software engineers take home more in Washington or California?</h3>
      <p style={p}>
        At each state&rsquo;s median wage, Washington wins. A Washington developer at $166,540 keeps $125,096.09 before state payroll premiums, and a California developer at $174,410 keeps $118,117.48. California&rsquo;s higher pay does not make up for $12,357.76 in state income tax.
      </p>

      <h3 style={h3}>Is RSU income taxed differently from salary?</h3>
      <p style={p}>
        No. Vested RSUs are ordinary wages taxed at your regular rates. Only the withholding is different: employers often withhold a flat 22% federal, which is too little if your top bracket is 24% or higher. Raising your W-4 extra withholding is the easiest fix.
      </p>

      <h3 style={h3}>How much is $200,000 a year after taxes for a software engineer?</h3>
      <p style={p}>
        Our closest computed figure is the 90th percentile salary of $214,670, which leaves $159,731.45 in Texas and $143,629.52 in California for a single filer in 2026. For other round salaries, see our{' '}
        <a href="/blog/150000-salary-after-taxes-by-state" style={link}>$150,000 after taxes guide</a> or enter your exact number in the calculator.
      </p>

      {/* CTA */}
      <div
        style={{
          background: '#ecfdf5',
          border: '1px solid #a7f3d0',
          borderRadius: '12px',
          padding: '1.5rem',
          marginTop: '2.5rem',
          marginBottom: '2rem',
          textAlign: 'center',
        }}
      >
        <p style={{ fontSize: '1.125rem', fontWeight: 700, color: '#1e293b', marginBottom: '0.5rem' }}>
          Check Your Own Offer
        </p>
        <p style={{ fontSize: '0.9375rem', color: '#475569', marginBottom: '1rem', lineHeight: 1.6 }}>
          Enter your base salary, state, filing status, and 401(k) rate to see your real take-home per check before you sign.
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
          <a href="https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>BLS, Occupational Outlook Handbook: Software Developers (May 2025 pay, percentiles, industry medians)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.bls.gov/oes/current/oes151252.htm" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>BLS, Occupational Employment and Wages: Software Developers (15-1252), May 2025, state medians</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>IRS, Revenue Procedure 2025-32 (2026 tax brackets and standard deduction)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/taxtopics/tc751" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>IRS, Topic 751: Social Security and Medicare Withholding Rates</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.ssa.gov/oact/cola/cbb.html" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>SSA, Contribution and Benefit Base (2026 wage base of $184,500)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/publications/p15" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>IRS, Publication 15 (Circular E): supplemental wage withholding at 22% and 37%</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>IRS, 401(k) limit increases to $24,500 for 2026</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://wacaresfund.wa.gov/news/employers-role-wa-cares" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>WA Cares Fund: employer role and the 0.58% premium</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://esd.wa.gov/node/1109" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>Washington Employment Security Department: 2026 Paid Family and Medical Leave premium rate</a>
        </li>
      </ul>

      <ArticleFooter current="software-engineer-take-home-pay-by-state" />
    </article>
  )
}
