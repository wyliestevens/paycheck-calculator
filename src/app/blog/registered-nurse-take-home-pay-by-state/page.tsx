import type { Metadata } from 'next'
import ArticleFooter from '@/components/ArticleFooter'
import ArticleMeta from '@/components/ArticleMeta'

export const metadata: Metadata = {
  title: { absolute: 'Registered Nurse Take-Home Pay by State: 2026 Salary After Taxes' },
  description:
    'The median RN earns $97,550 and keeps $77,456 in a no-tax state in 2026. See take-home pay in all 50 states, 12-hour shift math, and what an extra shift nets.',
  alternates: { canonical: '/blog/registered-nurse-take-home-pay-by-state' },
  keywords:
    'registered nurse take home pay, nurse salary after taxes, RN take home pay by state, how much do nurses make after taxes, nurse biweekly paycheck, nurse overtime taxes, 12 hour shift nurse pay, nurse salary 2026',
  openGraph: {
    type: 'article',
    url: '/blog/registered-nurse-take-home-pay-by-state',
    images: [{ url: '/og/blog/registered-nurse-take-home-pay-by-state', width: 1200, height: 630 }],
    title: 'Registered Nurse Take-Home Pay by State: 2026 Salary After Taxes',
    description:
      'A California RN at the state median keeps $97,957.81. An Alabama RN keeps $59,366.78. The 50-state table, the shift math, and what an extra shift really pays.',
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

// [state, slug, BLS median RN wage, state income tax, annual take-home, biweekly, share kept]
// Wages: BLS OEWS May 2025 median annual wage for registered nurses (29-1141) by state.
// Taxes: this site's calculator, single filer, standard deduction, tax year 2026.
const stateRows: [string, string, string, string, string, string, string][] = [
  ['California', 'california', '$140,270', '$9,182.74', '$97,957.81', '$3,767.61', '69.8%'],
  ['Washington', 'washington', '$124,200', '$0.00', '$96,156.70', '$3,698.33', '77.4%'],
  ['Hawaii', 'hawaii', '$136,320', '$10,318.50', '$94,122.22', '$3,620.09', '69.0%'],
  ['Oregon', 'oregon', '$129,010', '$10,761.74', '$88,682.60', '$3,410.87', '68.7%'],
  ['Alaska', 'alaska', '$109,480', '$0.00', '$85,849.18', '$3,301.89', '78.4%'],
  ['Nevada', 'nevada', '$103,670', '$0.00', '$81,761.85', '$3,144.69', '78.9%'],
  ['New York', 'new-york', '$109,440', '$5,803.75', '$80,017.29', '$3,077.59', '73.1%'],
  ['New Jersey', 'new-jersey', '$106,500', '$4,657.80', '$79,094.95', '$3,042.11', '74.3%'],
  ['New Hampshire', 'new-hampshire', '$99,700', '$0.00', '$78,968.95', '$3,037.27', '79.2%'],
  ['Massachusetts', 'massachusetts', '$104,550', '$5,227.50', '$77,153.43', '$2,967.44', '73.8%'],
  ['Arizona', 'arizona', '$99,500', '$2,122.50', '$76,705.75', '$2,950.22', '77.1%'],
  ['Texas', 'texas', '$95,970', '$0.00', '$76,344.90', '$2,936.34', '79.5%'],
  ['Rhode Island', 'rhode-island', '$100,640', '$3,504.78', '$76,125.47', '$2,927.90', '75.6%'],
  ['Connecticut', 'connecticut', '$102,740', '$5,214.40', '$75,893.19', '$2,918.97', '73.9%'],
  ['Colorado', 'colorado', '$100,260', '$3,769.04', '$75,593.87', '$2,907.46', '75.4%'],
  ['Minnesota', 'minnesota', '$101,510', '$5,452.08', '$74,790.21', '$2,876.55', '73.7%'],
  ['Maryland', 'maryland', '$99,790', '$4,566.40', '$74,465.87', '$2,864.07', '74.6%'],
  ['Pennsylvania', 'pennsylvania', '$96,430', '$2,960.40', '$73,708.10', '$2,834.93', '76.4%'],
  ['Delaware', 'delaware', '$99,520', '$5,319.82', '$73,522.50', '$2,827.79', '73.9%'],
  ['Vermont', 'vermont', '$97,460', '$3,993.26', '$73,399.85', '$2,823.07', '75.3%'],
  ['Wisconsin', 'wisconsin', '$95,530', '$3,975.26', '$72,060.10', '$2,771.54', '75.4%'],
  ['Illinois', 'illinois', '$95,990', '$4,751.51', '$71,607.46', '$2,754.13', '74.6%'],
  ['New Mexico', 'new-mexico', '$94,340', '$3,627.76', '$71,570.43', '$2,752.71', '75.9%'],
  ['Michigan', 'michigan', '$94,300', '$4,007.75', '$71,162.30', '$2,737.01', '75.5%'],
  ['Georgia', 'georgia', '$93,550', '$4,232.45', '$70,409.98', '$2,708.08', '75.3%'],
  ['Virginia', 'virginia', '$93,600', '$4,664.50', '$70,013.10', '$2,692.81', '74.8%'],
  ['Idaho', 'idaho', '$92,460', '$4,515.88', '$69,359.73', '$2,667.68', '75.0%'],
  ['Florida', 'florida', '$84,190', '$0.00', '$68,057.67', '$2,617.60', '80.8%'],
  ['Wyoming', 'wyoming', '$83,760', '$0.00', '$67,755.16', '$2,605.97', '80.9%'],
  ['Tennessee', 'tennessee', '$81,500', '$0.00', '$66,165.25', '$2,544.82', '81.2%'],
  ['Maine', 'maine', '$86,990', '$4,682.01', '$65,345.46', '$2,513.29', '75.1%'],
  ['Ohio', 'ohio', '$82,510', '$1,552.65', '$65,323.13', '$2,512.43', '79.2%'],
  ['North Carolina', 'north-carolina', '$84,350', '$2,856.84', '$65,313.38', '$2,512.05', '77.4%'],
  ['Nebraska', 'nebraska', '$84,730', '$3,284.17', '$65,153.38', '$2,505.90', '76.9%'],
  ['Indiana', 'indiana', '$83,500', '$2,546.75', '$65,025.50', '$2,500.98', '77.9%'],
  ['Montana', 'montana', '$85,280', '$3,924.12', '$64,900.36', '$2,496.17', '76.1%'],
  ['Utah', 'utah', '$84,600', '$3,807.00', '$64,539.10', '$2,482.27', '76.3%'],
  ['North Dakota', 'north-dakota', '$80,730', '$1,492.88', '$64,130.67', '$2,466.56', '79.4%'],
  ['South Dakota', 'south-dakota', '$78,060', '$0.00', '$63,745.21', '$2,451.74', '81.7%'],
  ['Oklahoma', 'oklahoma', '$82,920', '$3,448.58', '$63,715.65', '$2,450.60', '76.8%'],
  ['South Carolina', 'south-carolina', '$82,360', '$3,441.90', '$63,328.36', '$2,435.71', '76.9%'],
  ['Missouri', 'missouri', '$81,780', '$3,114.80', '$63,247.43', '$2,432.59', '77.3%'],
  ['Louisiana', 'louisiana', '$80,230', '$2,031.90', '$63,239.91', '$2,432.30', '78.8%'],
  ['Kentucky', 'kentucky', '$81,040', '$3,115.20', '$62,726.44', '$2,412.56', '77.4%'],
  ['West Virginia', 'west-virginia', '$80,130', '$3,214.16', '$61,987.30', '$2,384.13', '77.4%'],
  ['Iowa', 'iowa', '$78,630', '$2,433.14', '$61,713.07', '$2,373.58', '78.5%'],
  ['Arkansas', 'arkansas', '$78,940', '$2,908.20', '$61,456.09', '$2,363.70', '77.8%'],
  ['Kansas', 'kansas', '$79,320', '$3,864.24', '$60,767.38', '$2,337.21', '76.6%'],
  ['Mississippi', 'mississippi', '$77,090', '$3,290.76', '$59,772.06', '$2,298.93', '77.5%'],
  ['Alabama', 'alabama', '$77,080', '$3,689.00', '$59,366.78', '$2,283.34', '77.0%'],
]

// [state, take-home at 36 h/week, biweekly, take-home at 2,080 h, biweekly, gap]
// $46.90 national median hourly wage (BLS OEWS May 2025).
const hoursRows: [string, string, string, string, string, string][] = [
  ['Texas or Florida', '$70,595.05', '$2,715.19', '$77,457.83', '$2,979.15', '$6,862.78'],
  ['Ohio', '$68,897.01', '$2,649.88', '$75,491.53', '$2,903.52', '$6,594.52'],
  ['California', '$66,292.32', '$2,549.70', '$72,247.87', '$2,778.76', '$5,955.55'],
  ['New York', '$66,140.59', '$2,543.87', '$72,397.08', '$2,784.50', '$6,256.49'],
]

// [state, federal income tax, state income tax, FICA, you keep]
// One extra 12-hour shift on top of a 36-hour week at $46.90: $750.40 gross.
const shiftRows: [string, string, string, string, string][] = [
  ['Texas or Florida', '$165.08', '$0.00', '$57.41', '$527.91'],
  ['Ohio', '$165.08', '$20.63', '$57.41', '$507.27'],
  ['Pennsylvania', '$165.08', '$23.04', '$57.41', '$504.87'],
  ['New York', '$165.08', '$43.90', '$57.41', '$484.00'],
  ['Oregon', '$165.08', '$65.66', '$57.41', '$462.24'],
  ['California', '$165.08', '$69.79', '$57.41', '$458.12'],
]

// [403(b) %, yearly contribution, Texas biweekly, California biweekly]
// $97,550 national median salary.
const retireRows: [string, string, string, string][] = [
  ['0%', '$0', '$2,979.09', '$2,778.72'],
  ['3%', '$2,926.50', '$2,891.30', '$2,701.39'],
  ['6%', '$5,853.00', '$2,803.50', '$2,624.06'],
  ['10%', '$9,755.00', '$2,686.44', '$2,520.96'],
  ['15%', '$14,632.50', '$2,540.12', '$2,392.08'],
]

export default function RegisteredNurseTakeHomePay() {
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
          aria-label="A medical cross beside bars comparing registered nurse take-home pay: $97,958 in California, $96,157 in Washington, $76,345 in Texas, and $59,367 in Alabama"
        >
          <rect width="600" height="200" rx="12" fill="#be185d" />
          <rect x="20" y="20" width="560" height="160" rx="8" fill="rgba(255,255,255,0.1)" />
          <rect x="58" y="62" width="26" height="76" rx="4" fill="#ffffff" />
          <rect x="33" y="87" width="76" height="26" rx="4" fill="#ffffff" />
          <text x="71" y="166" textAnchor="middle" fontSize="12" fontWeight="700" fill="rgba(255,255,255,0.8)" fontFamily="sans-serif">RN 2026</text>
          <text x="150" y="44" fontSize="13" fontWeight="600" fill="rgba(255,255,255,0.75)" fontFamily="sans-serif">TAKE-HOME AT THE STATE MEDIAN WAGE</text>
          <text x="150" y="72" fontSize="12" fontWeight="600" fill="#fff" fontFamily="sans-serif">California</text>
          <rect x="235" y="60" width="250" height="16" rx="4" fill="rgba(255,255,255,0.85)" />
          <text x="492" y="73" fontSize="12" fontWeight="700" fill="#fff" fontFamily="monospace">$97,958</text>
          <text x="150" y="102" fontSize="12" fontWeight="600" fill="#fff" fontFamily="sans-serif">Washington</text>
          <rect x="235" y="90" width="245" height="16" rx="4" fill="rgba(255,255,255,0.7)" />
          <text x="487" y="103" fontSize="12" fontWeight="700" fill="#fff" fontFamily="monospace">$96,157</text>
          <text x="150" y="132" fontSize="12" fontWeight="600" fill="#fff" fontFamily="sans-serif">Texas</text>
          <rect x="235" y="120" width="195" height="16" rx="4" fill="rgba(255,255,255,0.55)" />
          <text x="437" y="133" fontSize="12" fontWeight="700" fill="#fff" fontFamily="monospace">$76,345</text>
          <text x="150" y="162" fontSize="12" fontWeight="600" fill="#fff" fontFamily="sans-serif">Alabama</text>
          <rect x="235" y="150" width="152" height="16" rx="4" fill="rgba(255,255,255,0.4)" />
          <text x="394" y="163" fontSize="12" fontWeight="700" fill="#fff" fontFamily="monospace">$59,367</text>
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
        Registered Nurse Take-Home Pay by State: 2026 Salary After Taxes
      </h1>

      <ArticleMeta slug="registered-nurse-take-home-pay-by-state" />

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
          The median registered nurse earns <strong>$97,550</strong> a year. As a single filer in a state with no income tax, that becomes <strong>$77,456.43</strong> after 2026 taxes, or <strong>$2,979.09 every two weeks</strong>. At each state&rsquo;s own median wage, take-home runs from $97,957.81 in California down to $59,366.78 in Alabama. If you work three 12-hour shifts a week instead of 40 hours, expect $6,000 to $6,900 less take-home than those annual figures suggest.
        </p>
      </div>

      <p style={p}>
        Nursing pay is quoted as a yearly salary almost everywhere, but most nurses do not live on a salary. You are paid by the hour, you often work 12-hour shifts, and your paycheck swings with extra shifts, night differentials, and overtime. So the honest answer to &ldquo;what does a nurse take home?&rdquo; has three parts: what the typical nurse earns in your state, what taxes take from it, and how your schedule changes the real number.
      </p>
      <p style={p}>
        This guide pairs the newest federal wage data with this site&rsquo;s own paycheck engine. Wages come from the Bureau of Labor Statistics{' '}
        <a href="https://www.bls.gov/oes/current/oes291141.htm" {...ext} style={link}>Occupational Employment and Wage Statistics for registered nurses</a>, May 2025 estimates. Taxes come from this site&rsquo;s calculator for a single filer taking the standard deduction with no pre-tax deductions, using the 2026 federal brackets and $16,100 standard deduction from{' '}
        <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" {...ext} style={link}>IRS Revenue Procedure 2025-32</a>, Social Security at 6.2% up to $184,500, and Medicare at 1.45%.
      </p>

      <h2 style={h2}>How much does a registered nurse make after taxes?</h2>
      <p style={p}>
        BLS counts about 3.38 million registered nurses in the United States. The national median wage in May 2025 was <strong>$97,550 a year</strong>, or <strong>$46.90 an hour</strong>. Half of nurses earn more and half earn less. The spread is wide: the 10th percentile is $68,940, the 25th is $80,330, the 75th is $112,350, and the 90th is $137,470, all from the{' '}
        <a href="https://www.bls.gov/oes/current/oes291141.htm" {...ext} style={link}>same BLS release</a>.
      </p>
      <p style={p}>
        At the national median, a single nurse in a no-income-tax state such as{' '}
        <a href="/texas" style={link}>Texas</a> or <a href="/florida" style={link}>Florida</a> keeps $77,456.43 a year. That is $6,454.70 a month, $2,979.09 a biweekly paycheck, or about $37.24 for every hour on a 2,080-hour year. Federal income tax takes $12,631, Social Security takes $6,048.10, and Medicare takes about $1,414.48. Every state with an income tax takes something on top of that.
      </p>

      <h2 style={h2}>How much does a nurse take home in each state?</h2>
      <p style={p}>
        The table below uses each state&rsquo;s own median RN wage, not the national one. That matters because nurse pay varies far more than tax rates do. A California nurse pays the third-highest share of pay in tax on this list and still takes home the most, because the median wage there is $140,270. The table is sorted by take-home pay, highest first.
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>State</th>
              <th style={thR}>Median RN wage</th>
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
        Wages: BLS OEWS May 2025 median annual wage, registered nurses (29-1141). Taxes: this site&rsquo;s calculator, single filer, standard deduction, no pre-tax deductions, tax year 2026. City and county income taxes and state payroll programs are not included.
      </p>

      <h3 style={h3}>What the table tells you</h3>
      <p style={p}>
        <strong>Wage beats tax rate.</strong> The four states at the top are the four highest-paying states, and three of them have some of the highest income taxes in the country. A nurse in{' '}
        <a href="/california" style={link}>California</a> keeps only 69.8% of pay, compared with 81.7% in South Dakota, yet still takes home $34,212.60 more a year. If you are weighing a move, compare take-home dollars, not tax rates.
      </p>
      <p style={p}>
        <strong>Washington is the standout.</strong> <a href="/washington" style={link}>Washington</a> pairs the second-highest median wage, $124,200, with no state income tax. Its nurses keep $96,156.70 at the median, only $1,801.11 less than California nurses who earn $16,070 more in gross pay. Washington does deduct premiums for its paid family and medical leave program and its WA Cares long-term care program, which are not in these figures.
      </p>
      <p style={p}>
        <strong>The middle of the country clusters tightly.</strong> From Georgia down to Alabama, more than 20 states sit between about $59,000 and $70,500 of take-home. The typical state lands around $70,000. Our{' '}
        <a href="/blog/compare-job-offers-across-states" style={link}>guide to comparing job offers across states</a> shows how to put rent and other living costs next to these figures before you sign anything.
      </p>

      <h2 style={h2}>How is a nurse&rsquo;s take-home pay calculated, step by step?</h2>
      <p style={p}>
        Here is the full math for a single nurse earning the national median of $97,550 in a state with no income tax. Every figure is a 2026 figure. You can follow the same steps with your own salary.
      </p>
      <div style={mono}>
        {`Gross pay                            $97,550.00
Less standard deduction             -$16,100.00
Federal taxable income               $81,450.00

Federal income tax (2026 single brackets)
  10% x $12,400                       $1,240.00
  12% x ($50,400 - $12,400)           $4,560.00
  22% x ($81,450 - $50,400)           $6,831.00
  Total federal income tax           $12,631.00

Social Security  6.2% x $97,550       $6,048.10
Medicare         1.45% x $97,550      $1,414.475

Total taxes                          $20,093.57
Take-home pay (year)                 $77,456.43
Per biweekly paycheck (/26)           $2,979.09
Per month (/12)                       $6,454.70`}
      </div>
      <p style={p}>
        Two things stand out. First, your top federal rate is 22%, but your overall federal income tax is only 12.9% of gross pay, because the first dollars are taxed at 10% and 12%. Our{' '}
        <a href="/blog/tax-brackets-explained" style={link}>tax brackets guide</a> explains why a raise never pushes your whole salary into a higher bracket. Second, Social Security and Medicare take a flat 7.65% of every dollar, with no deduction first. That is why they cost you $7,462.58, more than half as much as federal income tax.
      </p>
      <p style={p}>
        A state income tax is figured the same way, with the state&rsquo;s own deduction and brackets. In California at the national median, for example, the calculator adds $5,209.78 of state tax and leaves $72,246.65.
      </p>

      <h2 style={h2}>Why is your paycheck smaller if you work three 12-hour shifts?</h2>
      <p style={p}>
        This is the most common surprise for new nurses. BLS turns hourly wages into a yearly figure by assuming a full-time, year-round schedule of 2,080 hours, which is 40 hours a week for 52 weeks. The{' '}
        <a href="https://www.bls.gov/oes/oes_ques.htm" {...ext} style={link}>OEWS FAQ</a> says so directly. So the $97,550 median is really $46.90 an hour times 2,080 hours.
      </p>
      <p style={p}>
        Many hospital nurses work three 12-hour shifts, which is 36 hours a week. At the same $46.90 an hour, that is 1,872 hours and <strong>$87,796.80</strong> of gross pay, about $9,755 less than the headline figure. Here is what that does to take-home:
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>State</th>
              <th style={thR}>36 hours/week, yearly</th>
              <th style={thR}>36 hours, biweekly</th>
              <th style={thR}>40 hours/week, yearly</th>
              <th style={thR}>40 hours, biweekly</th>
              <th style={thR}>Gap per year</th>
            </tr>
          </thead>
          <tbody>
            {hoursRows.map(([name, a, ab, b, bb, gap], i) => (
              <tr key={name} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>{name}</td>
                <td style={{ ...tdR, color: '#059669', fontWeight: 600 }}>{a}</td>
                <td style={tdR}>{ab}</td>
                <td style={tdR}>{b}</td>
                <td style={tdR}>{bb}</td>
                <td style={tdR}>{gap}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>$46.90 an hour, the BLS national median hourly wage for RNs, May 2025. Single filer, standard deduction, tax year 2026, this site&rsquo;s calculator.</p>
      <p style={p}>
        The gap after tax is smaller than the gap before tax, because the hours you do not work would have been taxed at your top rate. In Texas the 36-hour schedule costs $6,862.78 a year of take-home, or about $264 a paycheck. If an employer quotes you an annual figure, ask whether it assumes 36 or 40 hours. If you are paid hourly, budget from your real hours, not the annual salary on a job board.
      </p>

      <h2 style={h2}>How much of an extra shift do you actually keep?</h2>
      <p style={p}>
        Picking up a fourth 12-hour shift in a week is how many nurses close that gap. Under the federal Fair Labor Standards Act, a nonexempt employee earns time and a half for hours over 40 in a workweek. So a fourth shift on top of 36 hours pays 4 hours at your regular rate and 8 hours at 1.5 times your rate.
      </p>
      <div style={mono}>
        {`Regular rate                         $46.90/hour
4 straight hours  x $46.90             $187.60
8 overtime hours  x $70.35             $562.80
Extra gross pay for the shift          $750.40
  of which overtime premium (8 x $23.45) $187.60`}
      </div>
      <p style={p}>
        Hospitals have one wrinkle that other employers do not. The Department of Labor lets hospitals use an &ldquo;8 and 80&rdquo; system instead of the 40-hour week. Under it, you earn overtime for hours over 8 in a day and over 80 in a fixed 14-day period, and the employer must agree to it with you before the work is done, according to{' '}
        <a href="https://www.dol.gov/agencies/whd/fact-sheets/54-healthcare-overtime" {...ext} style={link}>DOL Fact Sheet #54</a>. Check your handbook, because the system your hospital uses changes which hours count as overtime. Some states also have their own daily overtime rules.
      </p>
      <p style={p}>Here is what that $750.40 shift leaves you after tax, for a nurse who already earns $87,796.80 a year on a 36-hour schedule:</p>

      <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>State</th>
              <th style={thR}>Federal income tax</th>
              <th style={thR}>State income tax</th>
              <th style={thR}>FICA</th>
              <th style={thR}>You keep</th>
            </tr>
          </thead>
          <tbody>
            {shiftRows.map(([name, fed, st, fica, keep], i) => (
              <tr key={name} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>{name}</td>
                <td style={tdR}>{fed}</td>
                <td style={tdR}>{st}</td>
                <td style={tdR}>{fica}</td>
                <td style={{ ...tdR, color: '#059669', fontWeight: 600 }}>{keep}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>Extra shift added to $87,796.80 of yearly wages. The full shift falls in the 22% federal bracket. Before the overtime deduction described below.</p>
      <p style={p}>
        You keep roughly 61 to 70 cents of each extra dollar. There is one more piece for 2025 through 2028. Federal law now lets you deduct the overtime premium, meaning the &ldquo;half&rdquo; in time and a half, up to $12,500 a year ($25,000 on a joint return), with a phase-out above $150,000 of modified adjusted gross income, according to the{' '}
        <a href="https://www.irs.gov/newsroom/one-big-beautiful-bill-act-tax-deductions-for-working-americans-and-seniors" {...ext} style={link}>IRS fact sheet on the new deductions</a>. In this example the premium is $187.60. At a 22% rate, the deduction is worth $41.27 back when you file, which lifts the Texas figure to $569.18 for the shift.
      </p>
      <p style={p}>
        Two catches. The deduction cuts federal income tax only, not Social Security or Medicare, and your state may not follow it. And it shows up on your tax return, not in each paycheck, unless you lower your withholding on Form W-4. Our{' '}
        <a href="/blog/how-overtime-pay-is-taxed" style={link}>guide to how overtime is taxed</a> explains why a big overtime check can look over-withheld, and our{' '}
        <a href="/blog/shift-differential-pay-taxes-2026" style={link}>shift differential guide</a> covers night and weekend premiums, which raise your regular rate and therefore your overtime rate too.
      </p>

      <h2 style={h2}>How much does a 403(b) contribution cost your paycheck?</h2>
      <p style={p}>
        Most nurses at nonprofit and public hospitals get a 403(b) instead of a 401(k). It works the same way on your paycheck. Contributions come out before federal and most state income tax, but Social Security and Medicare still apply. The IRS set the 2026 employee limit at <strong>$24,500</strong>, with a catch-up of up to $8,000 more at age 50 and over, according to the{' '}
        <a href="https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" {...ext} style={link}>IRS 2026 limits announcement</a>.
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>403(b) rate</th>
              <th style={thR}>Yearly contribution</th>
              <th style={thR}>Texas biweekly</th>
              <th style={thR}>California biweekly</th>
            </tr>
          </thead>
          <tbody>
            {retireRows.map(([pct, amt, txb, cab], i) => (
              <tr key={pct} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>{pct}</td>
                <td style={tdR}>{amt}</td>
                <td style={{ ...tdR, color: '#059669', fontWeight: 600 }}>{txb}</td>
                <td style={tdR}>{cab}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>$97,550 salary, single filer, standard deduction, tax year 2026, this site&rsquo;s calculator.</p>
      <p style={p}>
        Saving 6%, or $5,853 a year, lowers a Texas nurse&rsquo;s take-home by only $4,565.35, because $1,287.65 of it would have gone to federal income tax. In California it lowers take-home by $4,021.02, since state tax drops too. If your hospital matches, contributing at least enough to get the full match is the highest return you will find. Our{' '}
        <a href="/blog/how-401k-contributions-affect-your-paycheck" style={link}>401(k) paycheck guide</a> walks through the same math for any rate.
      </p>

      <h2 style={h2}>What else comes out of a nurse&rsquo;s paycheck?</h2>
      <p style={p}>
        The figures above cover income tax, Social Security, and Medicare. A real pay stub usually has more lines. These are the ones nurses ask about most:
      </p>
      <ul style={{ ...p, paddingLeft: '1.5rem' }}>
        <li style={{ marginBottom: '0.5rem' }}>
          <strong>Health, dental, and vision premiums.</strong> Usually pre-tax under a Section 125 plan, which lowers both income tax and FICA a little.
        </li>
        <li style={{ marginBottom: '0.5rem' }}>
          <strong>State payroll programs.</strong> Several states, including California, New York, New Jersey, Washington, Oregon, Massachusetts, and Colorado, withhold for disability or paid leave programs. Our{' '}
          <a href="/blog/state-disability-insurance-sdi-paycheck" style={link}>state disability insurance guide</a> lists each one.
        </li>
        <li style={{ marginBottom: '0.5rem' }}>
          <strong>Union dues.</strong> Many hospital nurses belong to a union. Dues usually come out of each check after tax.
        </li>
        <li style={{ marginBottom: '0.5rem' }}>
          <strong>City income tax.</strong> Nurses working in places like New York City, Philadelphia, or many Ohio cities pay a local tax on top of the state.
        </li>
        <li style={{ marginBottom: '0.5rem' }}>
          <strong>Pension contributions.</strong> Nurses at some public hospitals pay a required share into a state or county pension instead of, or alongside, a 403(b).
        </li>
      </ul>
      <p style={p}>
        Travel nurses face a different setup. Their pay often splits into a taxable hourly rate and housing and meal stipends that can be tax-free. That only works if you keep a real tax home whose costs you are duplicating while you travel, which the IRS explains in{' '}
        <a href="https://www.irs.gov/publications/p463" {...ext} style={link}>Publication 463</a>. Our{' '}
        <a href="/blog/per-diem-pay-taxes-2026" style={link}>per diem pay guide</a> covers the rules.
      </p>

      <h2 style={h2}>Frequently asked questions</h2>

      <h3 style={h3}>How much does a nurse make biweekly after taxes?</h3>
      <p style={p}>
        At the national median of $97,550, a single nurse in a no-income-tax state takes home about <strong>$2,979.09</strong> every two weeks in 2026. On a 36-hour schedule at the same hourly rate it is about $2,715.19. At each state&rsquo;s median wage it ranges from $3,767.61 in California to $2,283.34 in Alabama.
      </p>

      <h3 style={h3}>Which state pays nurses the most after taxes?</h3>
      <p style={p}>
        California, at $97,957.81 of take-home on its $140,270 median wage. Washington is a close second at $96,156.70, helped by having no state income tax. Hawaii and Oregon follow. Alabama and Mississippi are at the bottom, just under $60,000.
      </p>

      <h3 style={h3}>Do nurses pay less tax on overtime in 2026?</h3>
      <p style={p}>
        Yes, for federal income tax only. You can deduct the premium part of FLSA overtime, up to $12,500 a year, from 2025 through 2028. Social Security and Medicare still apply to all of it, your state may tax it in full, and you usually see the savings at tax time rather than in each check.
      </p>

      <h3 style={h3}>Why does my nurse paycheck not match the salary I was quoted?</h3>
      <p style={p}>
        Annual pay quotes usually assume 2,080 hours, but a three-shift week is 1,872 hours. Pre-tax premiums, 403(b) contributions, union dues, and state payroll programs also come out. Our{' '}
        <a href="/blog/how-to-read-your-pay-stub" style={link}>pay stub guide</a> shows where to find each line.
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
          Run Your Own Nursing Paycheck
        </p>
        <p style={{ fontSize: '0.9375rem', color: '#475569', marginBottom: '1rem', lineHeight: 1.6 }}>
          Switch to hourly mode, enter your rate and weekly hours, and add your 403(b) rate and premiums to see your real take-home per check.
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
          <a href="https://www.bls.gov/oes/current/oes291141.htm" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>BLS, Occupational Employment and Wages, Registered Nurses (29-1141), May 2025</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.bls.gov/oes/oes_ques.htm" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>BLS, OEWS Frequently Asked Questions (2,080-hour annual wage assumption)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>IRS, Revenue Procedure 2025-32 (2026 tax brackets and standard deduction)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.ssa.gov/oact/cola/cbb.html" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>SSA, Contribution and Benefit Base (2026 wage base of $184,500)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/taxtopics/tc751" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>IRS, Topic 751: Social Security and Medicare Withholding Rates</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.dol.gov/agencies/whd/fact-sheets/54-healthcare-overtime" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>U.S. Department of Labor, Fact Sheet #54: The Health Care Industry and Calculating Overtime Pay</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/newsroom/one-big-beautiful-bill-act-tax-deductions-for-working-americans-and-seniors" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>IRS, One, Big, Beautiful Bill Act: tax deductions for working Americans and seniors (no tax on overtime)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>IRS, 401(k) limit increases to $24,500 for 2026 (applies to 403(b) plans)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/publications/p463" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>IRS, Publication 463: Travel, Gift, and Car Expenses (tax home rules)</a>
        </li>
      </ul>

      <ArticleFooter current="registered-nurse-take-home-pay-by-state" />
    </article>
  )
}
