import type { Metadata } from 'next'
import ArticleFooter from '@/components/ArticleFooter'
import ArticleMeta from '@/components/ArticleMeta'

export const metadata: Metadata = {
  title: { absolute: 'Teacher Take-Home Pay by State: 2026 Salary After Taxes and Pension' },
  description:
    'A teacher on the $72,040 median keeps $59,510 in a no-tax state in 2026. See all 50 states, pension math for Texas and California, and 10 vs 12 month pay.',
  alternates: { canonical: '/blog/teacher-take-home-pay-by-state' },
  keywords:
    'teacher take home pay, teacher salary after taxes, teacher take home pay by state, how much do teachers make after taxes, teacher biweekly paycheck, teacher pension deduction, teachers social security, 10 month vs 12 month teacher pay',
  openGraph: {
    type: 'article',
    url: '/blog/teacher-take-home-pay-by-state',
    images: [{ url: '/og/blog/teacher-take-home-pay-by-state', width: 1200, height: 630 }],
    title: 'Teacher Take-Home Pay by State: 2026 Salary After Taxes and Pension',
    description:
      'The median high school teacher earns $72,040. See take-home pay in all 50 states, how TRS and CalSTRS pension deductions change it, and what 10 month pay means per check.',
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
  overflowX: 'auto',
} as const

// [state, slug, state income tax, yearly take-home, biweekly]
// $72,040 = BLS national median wage for high school teachers, May 2025.
// This site's calculator, single filer, standard deduction, no pre-tax deductions, 2026.
const stateRows: [string, string, string, string, string][] = [
  ['Alaska', 'alaska', '$0.00', '$59,510.14', '$2,288.85'],
  ['Florida', 'florida', '$0.00', '$59,510.14', '$2,288.85'],
  ['Nevada', 'nevada', '$0.00', '$59,510.14', '$2,288.85'],
  ['New Hampshire', 'new-hampshire', '$0.00', '$59,510.14', '$2,288.85'],
  ['South Dakota', 'south-dakota', '$0.00', '$59,510.14', '$2,288.85'],
  ['Tennessee', 'tennessee', '$0.00', '$59,510.14', '$2,288.85'],
  ['Texas', 'texas', '$0.00', '$59,510.14', '$2,288.85'],
  ['Washington', 'washington', '$0.00', '$59,510.14', '$2,288.85'],
  ['Wyoming', 'wyoming', '$0.00', '$59,510.14', '$2,288.85'],
  ['North Dakota', 'north-dakota', '$1,240.87', '$58,269.27', '$2,241.13'],
  ['Ohio', 'ohio', '$1,264.72', '$58,245.42', '$2,240.21'],
  ['Arizona', 'arizona', '$1,436.00', '$58,074.14', '$2,233.62'],
  ['Louisiana', 'louisiana', '$1,786.20', '$57,723.94', '$2,220.15'],
  ['Iowa', 'iowa', '$2,182.72', '$57,327.42', '$2,204.90'],
  ['Indiana', 'indiana', '$2,197.22', '$57,312.92', '$2,204.34'],
  ['Pennsylvania', 'pennsylvania', '$2,211.63', '$57,298.51', '$2,203.79'],
  ['Rhode Island', 'rhode-island', '$2,305.88', '$57,204.27', '$2,200.16'],
  ['Vermont', 'vermont', '$2,315.54', '$57,194.60', '$2,199.79'],
  ['North Carolina', 'north-carolina', '$2,365.67', '$57,144.47', '$2,197.86'],
  ['New Jersey', 'new-jersey', '$2,487.71', '$57,022.43', '$2,193.17'],
  ['Colorado', 'colorado', '$2,527.36', '$56,982.78', '$2,191.65'],
  ['New Mexico', 'new-mexico', '$2,535.06', '$56,975.08', '$2,191.35'],
  ['Arkansas', 'arkansas', '$2,639.10', '$56,871.04', '$2,187.35'],
  ['Missouri', 'missouri', '$2,647.28', '$56,862.86', '$2,187.03'],
  ['Nebraska', 'nebraska', '$2,706.78', '$56,803.36', '$2,184.74'],
  ['Wisconsin', 'wisconsin', '$2,730.29', '$56,779.85', '$2,183.84'],
  ['Kentucky', 'kentucky', '$2,755.20', '$56,754.94', '$2,182.88'],
  ['West Virginia', 'west-virginia', '$2,799.95', '$56,710.19', '$2,181.16'],
  ['South Carolina', 'south-carolina', '$2,822.70', '$56,687.44', '$2,180.29'],
  ['California', 'california', '$2,861.40', '$56,648.74', '$2,178.80'],
  ['Oklahoma', 'oklahoma', '$2,931.78', '$56,578.37', '$2,176.09'],
  ['Michigan', 'michigan', '$3,061.70', '$56,448.44', '$2,171.09'],
  ['Mississippi', 'mississippi', '$3,068.56', '$56,441.58', '$2,170.83'],
  ['Georgia', 'georgia', '$3,116.08', '$56,394.06', '$2,169.00'],
  ['Montana', 'montana', '$3,142.96', '$56,367.18', '$2,167.97'],
  ['Utah', 'utah', '$3,241.80', '$56,268.34', '$2,164.17'],
  ['Maryland', 'maryland', '$3,248.28', '$56,261.87', '$2,163.92'],
  ['Idaho', 'idaho', '$3,331.52', '$56,178.62', '$2,160.72'],
  ['Virginia', 'virginia', '$3,424.80', '$56,085.34', '$2,157.13'],
  ['Alabama', 'alabama', '$3,437.00', '$56,073.14', '$2,156.66'],
  ['Minnesota', 'minnesota', '$3,448.12', '$56,062.03', '$2,156.23'],
  ['Kansas', 'kansas', '$3,449.28', '$56,060.86', '$2,156.19'],
  ['Delaware', 'delaware', '$3,506.14', '$56,004.00', '$2,154.00'],
  ['Connecticut', 'connecticut', '$3,512.20', '$55,997.94', '$2,153.77'],
  ['New York', 'new-york', '$3,532.69', '$55,977.45', '$2,152.98'],
  ['Illinois', 'illinois', '$3,565.98', '$55,944.16', '$2,151.70'],
  ['Massachusetts', 'massachusetts', '$3,602.00', '$55,908.14', '$2,150.31'],
  ['Maine', 'maine', '$3,629.73', '$55,880.42', '$2,149.25'],
  ['Hawaii', 'hawaii', '$5,015.40', '$54,494.74', '$2,095.95'],
  ['Oregon', 'oregon', '$5,762.31', '$53,747.83', '$2,067.22'],
]

// [scenario, pension, Social Security, federal income tax, take-home, biweekly]
// $72,040 salary, single filer, 2026.
const pensionRows: [string, string, string, string, string, string][] = [
  ['Texas, no pension, pays Social Security (calculator default)', '$0.00', '$4,466.48', '$7,018.80', '$59,510.14', '$2,288.85'],
  ['Texas, TRS 8.25%, no Social Security', '$5,943.30', '$0.00', '$5,751.60', '$59,300.52', '$2,280.79'],
  ['Texas, TRS 8.25% and Social Security', '$5,943.30', '$4,466.48', '$5,751.60', '$54,834.04', '$2,109.00'],
  ['California, no pension, pays Social Security (calculator default)', '$0.00', '$4,466.48', '$7,018.80', '$56,648.74', '$2,178.80'],
  ['California, CalSTRS 10.25%, no Social Security', '$7,384.10', '$0.00', '$5,578.71', '$55,761.94', '$2,144.69'],
]

// [pay schedule, checks per year, per check at $59,510.14 take-home]
const scheduleRows: [string, string, string][] = [
  ['10 months, paid monthly', '10', '$5,951.01'],
  ['12 months, paid monthly', '12', '$4,959.18'],
  ['10 months, paid twice a month', '20', '$2,975.51'],
  ['12 months, paid twice a month', '24', '$2,479.59'],
  ['12 months, paid every two weeks', '26', '$2,288.85'],
]

export default function TeacherTakeHomePay() {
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
          aria-label="A chalkboard showing a $72,040 teacher salary becoming $59,510 of take-home pay in a no-tax state and $53,748 in Oregon, with a pension deduction line"
        >
          <rect width="600" height="200" rx="12" fill="#4f46e5" />
          <rect x="20" y="20" width="560" height="160" rx="8" fill="rgba(255,255,255,0.1)" />
          {/* Chalkboard */}
          <rect x="40" y="40" width="200" height="120" rx="6" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.6)" strokeWidth="3" />
          <text x="140" y="70" textAnchor="middle" fontSize="12" fontWeight="600" fill="rgba(255,255,255,0.8)" fontFamily="sans-serif">MEDIAN TEACHER</text>
          <text x="140" y="104" textAnchor="middle" fontSize="26" fontWeight="700" fill="#fff" fontFamily="monospace">$72,040</text>
          <text x="140" y="132" textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.7)" fontFamily="sans-serif">gross, May 2025</text>
          <rect x="110" y="160" width="60" height="8" rx="2" fill="rgba(255,255,255,0.5)" />
          {/* Arrow */}
          <line x1="255" y1="100" x2="295" y2="100" stroke="rgba(255,255,255,0.6)" strokeWidth="3" />
          <polygon points="295,92 310,100 295,108" fill="rgba(255,255,255,0.6)" />
          {/* Results */}
          <text x="330" y="52" fontSize="12" fontWeight="600" fill="rgba(255,255,255,0.75)" fontFamily="sans-serif">TAKE-HOME, 2026</text>
          <text x="330" y="82" fontSize="12" fontWeight="600" fill="#fff" fontFamily="sans-serif">No-tax state</text>
          <rect x="420" y="70" width="90" height="16" rx="4" fill="rgba(255,255,255,0.85)" />
          <text x="516" y="83" fontSize="11" fontWeight="700" fill="#fff" fontFamily="monospace">$59,510</text>
          <text x="330" y="114" fontSize="12" fontWeight="600" fill="#fff" fontFamily="sans-serif">Oregon</text>
          <rect x="420" y="102" width="81" height="16" rx="4" fill="rgba(255,255,255,0.6)" />
          <text x="507" y="115" fontSize="11" fontWeight="700" fill="#fff" fontFamily="monospace">$53,748</text>
          <text x="330" y="146" fontSize="12" fontWeight="600" fill="#fff" fontFamily="sans-serif">Pension</text>
          <rect x="420" y="134" width="32" height="16" rx="4" fill="rgba(255,255,255,0.4)" />
          <text x="458" y="147" fontSize="11" fontWeight="700" fill="#fff" fontFamily="monospace">8% to 10%</text>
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
        Teacher Take-Home Pay by State: 2026 Salary After Taxes and Pension
      </h1>

      <ArticleMeta slug="teacher-take-home-pay-by-state" />

      {/* In short */}
      <div
        style={{
          background: '#eef2ff',
          border: '1px solid #c7d2fe',
          borderRadius: '12px',
          padding: '1.25rem 1.5rem',
          marginBottom: '2rem',
        }}
      >
        <p style={{ fontSize: '0.8125rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#4f46e5', marginBottom: '0.5rem' }}>
          In short
        </p>
        <p style={{ fontSize: '1.0625rem', lineHeight: 1.7, color: '#1e293b', margin: 0 }}>
          The median high school teacher earns <strong>$72,040</strong> a year. As a single filer in a state with no income tax, that becomes <strong>$59,510.14</strong> after 2026 taxes, or <strong>$2,288.85 every two weeks</strong>. In Oregon, the lowest on the list, it is $53,747.83. Most teachers also pay a required pension contribution. In Texas and California that deduction roughly replaces Social Security, so take-home lands close to the figures in the table.
        </p>
      </div>

      <p style={p}>
        Teacher pay is posted as a yearly salary on a district schedule. What lands in your bank account is a different number, and it depends on three things most salary lists ignore: your state&rsquo;s income tax, the pension contribution your district takes from every check, and whether your district pays into Social Security at all. Then there is the calendar question. Some districts spread pay over 12 months and some pay only during the school year.
      </p>
      <p style={p}>
        This guide puts real numbers on each piece. The salary is the national median from the Bureau of Labor Statistics{' '}
        <a href="https://www.bls.gov/ooh/education-training-and-library/high-school-teachers.htm" {...ext} style={link}>Occupational Outlook Handbook for high school teachers</a>, May 2025 data. The taxes come from this site&rsquo;s own paycheck calculator for a single filer taking the standard deduction, using the 2026 federal brackets and $16,100 standard deduction from{' '}
        <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" {...ext} style={link}>IRS Revenue Procedure 2025-32</a>, Social Security at 6.2% up to $184,500, and Medicare at 1.45%.
      </p>

      <h2 style={h2}>How much does a teacher make after taxes?</h2>
      <p style={p}>
        BLS puts the median annual wage for high school teachers at <strong>$72,040</strong> in May 2025. The same handbook lists $63,820 for kindergarten and elementary teachers and $64,370 for middle school teachers. Half of teachers in each group earn more and half earn less.
      </p>
      <p style={p}>
        At $72,040, a single teacher in a no-income-tax state such as{' '}
        <a href="/texas" style={link}>Texas</a> or <a href="/florida" style={link}>Florida</a> keeps $59,510.14 a year before any pension or benefit deductions. Federal income tax takes $7,018.80, Social Security takes $4,466.48, and Medicare takes $1,044.58. That is $4,959.18 a month or $2,288.85 on a biweekly check.
      </p>
      <p style={p}>
        At the elementary median of $63,820, the same no-tax-state teacher keeps $53,459.37, or $2,056.13 every two weeks. At the middle school median of $64,370, it is $53,901.30, or $2,073.13 biweekly.
      </p>

      <h2 style={h2}>How much does a teacher take home in each state?</h2>
      <p style={p}>
        The table below runs the same $72,040 salary through every state&rsquo;s 2026 income tax. Holding the salary fixed isolates the tax effect, so you can see exactly what your state costs you compared with a neighbor. Your own district schedule will be higher or lower, but the gap between states stays about the same at nearby salaries. The table is sorted by take-home pay, highest first.
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>State</th>
              <th style={thR}>State income tax</th>
              <th style={thR}>Yearly take-home</th>
              <th style={thR}>Biweekly</th>
            </tr>
          </thead>
          <tbody>
            {stateRows.map(([name, slug, tax, home, bi], i) => (
              <tr key={slug} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>
                  <a href={`/${slug}`} style={link}>{name}</a>
                </td>
                <td style={tdR}>{tax}</td>
                <td style={{ ...tdR, color: '#059669', fontWeight: 600 }}>{home}</td>
                <td style={tdR}>{bi}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        Salary: BLS median annual wage for high school teachers, May 2025. Taxes: this site&rsquo;s calculator, single filer, standard deduction, no pre-tax deductions, tax year 2026. Pension contributions, city and county income taxes, and state payroll programs are not included.
      </p>

      <h3 style={h3}>What the table tells you</h3>
      <p style={p}>
        The full spread from the nine no-tax states down to{' '}
        <a href="/oregon" style={link}>Oregon</a> is $5,762.31 a year, or about $221 a biweekly check. Most states sit in a narrow band. From North Dakota at 10th to Maine at 48th, take-home only falls from $58,269.27 to $55,880.42. Hawaii and Oregon are the outliers because their brackets climb quickly at this income.
      </p>
      <p style={p}>
        That narrow band is the first lesson. When you compare teaching jobs in two states, the salary schedule nearly always matters more than the tax code. A $3,000 difference in step pay outweighs the gap between most pairs of states. Our{' '}
        <a href="/blog/compare-job-offers-across-states" style={link}>job offer comparison guide</a> walks through how to line two offers up side by side.
      </p>

      <h2 style={h2}>Do teachers pay Social Security?</h2>
      <p style={p}>
        Many do not, at least not on their teaching job. Public employers can stay out of Social Security when their workers are covered by a state or local retirement system instead. Teachers in those systems pay into a pension rather than the 6.2% Social Security tax. Two of the largest examples:
      </p>
      <ul style={{ fontSize: '1.0625rem', lineHeight: 1.75, color: '#1e293b', marginBottom: '1.5rem', paddingLeft: '1.5rem' }}>
        <li style={{ marginBottom: '0.5rem' }}>
          <strong>Texas.</strong> The Texas Pension Review Board lists the Teacher Retirement System as a plan with no Social Security participation and notes that the decision is made by each employer, not the system (<a href="https://data.prb.texas.gov/plans/327.html" {...ext} style={link}>Texas PRB, TRS plan profile</a>). So in most Texas districts you will see no Social Security line on your stub, but some districts do participate. Ask yours.
        </li>
        <li style={{ marginBottom: '0.5rem' }}>
          <strong>California.</strong> CalSTRS members and their employers do not contribute to Social Security for CalSTRS-covered service (<a href="https://www.calstrs.com/social-security-what-you-need-to-know" {...ext} style={link}>CalSTRS, Social Security: what you need to know</a>).
        </li>
      </ul>
      <p style={p}>
        Medicare is different. Public employees hired after March 31, 1986 pay the 1.45% Medicare tax whether or not they are in Social Security. Only some longtime employees hired before that date are exempt under the{' '}
        <a href="https://www.irs.gov/government-entities/federal-state-local-governments/medicare-continuing-employment-exception" {...ext} style={link}>IRS continuing employment exception</a>. So nearly every teacher sees a Medicare line on the pay stub.
      </p>
      <p style={p}>
        The old penalty for this setup is gone. The Social Security Fairness Act, signed on January 5, 2025, ended the Windfall Elimination Provision and the Government Pension Offset for benefits payable from January 2024 on (<a href="https://www.ssa.gov/benefits/retirement/social-security-fairness-act.html" {...ext} style={link}>SSA, Social Security Fairness Act</a>). A teacher pension no longer shrinks Social Security you earned from other jobs or from a spouse.
      </p>

      <h2 style={h2}>How much does the pension deduction take from a teacher paycheck?</h2>
      <p style={p}>
        Pension contributions are mandatory and they are large. For fiscal 2026 and 2027, Texas TRS members pay <strong>8.25%</strong> of pay (<a href="https://fmx.cpa.texas.gov/fmx/legis/salinc/changes/f021_001.php" {...ext} style={link}>Texas Comptroller, TRS retirement rates for fiscal 2026 and 2027</a>). TRS also lists a separate 0.65% member contribution for TRS-Care, the retiree health plan, in its{' '}
        <a href="https://www.trs.texas.gov/files/2025-04/Introduction-to-TRS-Benefit-Presentation.pdf" {...ext} style={link}>introduction to TRS benefits</a>. CalSTRS members pay <strong>10.25%</strong> in the 2% at 60 tier and <strong>10.205%</strong> in the 2% at 62 tier for both 2025-26 and 2026-27 (<a href="https://www.calstrs.com/contributions" {...ext} style={link}>CalSTRS, contributions</a>).
      </p>
      <p style={p}>
        The good news is that most of these contributions are made through an employer &ldquo;pick-up,&rdquo; which the IRS treats as an employer contribution excluded from your gross income (<a href="https://www.irs.gov/government-entities/federal-state-local-governments/employer-pick-up-contributions-to-benefit-plans" {...ext} style={link}>IRS, employer pick-up contributions</a>). CalSTRS says its pick-up program lets you defer income taxes on that part of your pay. So the pension lowers your federal income tax the same way a{' '}
        <a href="/blog/how-401k-contributions-affect-your-paycheck" style={link}>401(k) contribution</a> does.
      </p>
      <p style={p}>
        The table below runs those rates through this site&rsquo;s calculator at the $72,040 median. The pension is treated as pre-tax for federal and state income tax, and Medicare is charged on the full salary. TRS-Care is left out.
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Scenario</th>
              <th style={thR}>Pension</th>
              <th style={thR}>Social Security</th>
              <th style={thR}>Federal tax</th>
              <th style={thR}>Take-home</th>
              <th style={thR}>Biweekly</th>
            </tr>
          </thead>
          <tbody>
            {pensionRows.map(([label, pension, ss, fed, home, bi], i) => (
              <tr key={label} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>{label}</td>
                <td style={tdR}>{pension}</td>
                <td style={tdR}>{ss}</td>
                <td style={tdR}>{fed}</td>
                <td style={{ ...tdR, color: '#059669', fontWeight: 600 }}>{home}</td>
                <td style={tdR}>{bi}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        This site&rsquo;s calculator, single filer, standard deduction, tax year 2026, $72,040 salary. Pension treated as a pre-tax deduction. Social Security removed where the district does not participate. California state income tax is $2,861.40 without the pension and $2,270.67 with it.
      </p>
      <p style={p}>
        Look at the first two Texas rows. A teacher who pays 8.25% into TRS instead of 6.2% into Social Security keeps $59,300.52, only $209.62 less than the calculator&rsquo;s default. The pension takes $1,476.82 more than Social Security would, but the income tax break on the pension wins most of that back. The third row is the one to watch. In a Texas district that pays into both, take-home drops to $54,834.04, about $4,466 less a year.
      </p>

      <h2 style={h2}>Worked example: a Texas teacher at $72,040</h2>
      <p style={p}>
        Here is every step from gross to net for a single teacher in a Texas district that does not participate in Social Security, using the 2026 figures above.
      </p>
      <div style={mono}>
        Gross salary .......................... $72,040.00<br />
        TRS pension: $72,040 &times; 8.25% ......... &minus;$5,943.30<br />
        <br />
        Federal taxable income:<br />
        &nbsp;&nbsp;$72,040.00 &minus; $5,943.30 &minus; $16,100 = $49,996.70<br />
        Federal income tax:<br />
        &nbsp;&nbsp;10% of first $12,400 ................ $1,240.00<br />
        &nbsp;&nbsp;12% of $37,596.70 ($12,400 to $49,996.70) $4,511.60<br />
        &nbsp;&nbsp;Total ................................ &minus;$5,751.60<br />
        Social Security (district not covered) .. $0.00<br />
        Medicare: $72,040 &times; 1.45% ............. &minus;$1,044.58<br />
        Texas state income tax .................. $0.00<br />
        <br />
        <strong>Take-home: $59,300.52 a year</strong><br />
        Per biweekly check (26): $59,300.52 &divide; 26 = <strong>$2,280.79</strong>
      </div>
      <p style={p}>
        Notice what the pension did to the bracket. Without it, taxable income would be $55,940, and $5,540 of that would fall in the 22% bracket, which starts at $50,400. The pension pulls the whole salary back under that line, so every dollar is taxed at 12% or less. If TRS-Care is also taken from your check, expect up to another $468.26 a year to come out.
      </p>

      <h2 style={h2}>Is it better to get paid over 10 months or 12 months?</h2>
      <p style={p}>
        Many districts let you choose. Your yearly take-home is the same either way. What changes is the size of each check and who holds the money over the summer. The table uses the $59,510.14 no-tax-state figure.
      </p>
      <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Pay schedule</th>
              <th style={thR}>Checks per year</th>
              <th style={thR}>Take-home per check</th>
            </tr>
          </thead>
          <tbody>
            {scheduleRows.map(([label, n, amt], i) => (
              <tr key={label} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>{label}</td>
                <td style={tdR}>{n}</td>
                <td style={{ ...tdR, color: '#059669', fontWeight: 600 }}>{amt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        Annual take-home divided evenly. Actual withholding per check can differ by a few dollars because payroll software annualizes each check by its frequency.
      </p>
      <p style={p}>
        A 10-month check is $992 a month bigger than a 12-month check. That feels great from September to June, but you must set aside two full checks, $9,918.36, to cover July and August. A simple rule: if you have not already saved one month of expenses, pick the 12-month option. The district then does the saving for you. If you are disciplined and park the extra in a high-yield account, the 10-month option earns you a little interest. Our{' '}
        <a href="/blog/weekly-vs-biweekly-vs-monthly-pay" style={link}>pay frequency guide</a> covers the budgeting side in more detail.
      </p>

      <h2 style={h2}>Common teacher paycheck mistakes and what they cost</h2>
      <ul style={{ fontSize: '1.0625rem', lineHeight: 1.75, color: '#1e293b', marginBottom: '1.5rem', paddingLeft: '1.5rem' }}>
        <li style={{ marginBottom: '0.75rem' }}>
          <strong>Comparing gross salaries across districts.</strong> In Texas, a district that pays into both TRS and Social Security leaves you about $4,466 a year short of an otherwise identical district that does not, at $72,040. Ask HR whether Social Security is withheld before you sign.
        </li>
        <li style={{ marginBottom: '0.75rem' }}>
          <strong>Ignoring the pension when budgeting.</strong> A new California teacher who budgets from an online after-tax figure that leaves out CalSTRS will see about $887 less a year than expected at $72,040, even with no Social Security.
        </li>
        <li style={{ marginBottom: '0.75rem' }}>
          <strong>Spending the 10-month check as if it were monthly.</strong> Two summer months at $4,959.18 each is the real cost of not saving from June checks.
        </li>
        <li style={{ marginBottom: '0.75rem' }}>
          <strong>Leaving a stipend out of withholding plans.</strong> Coaching and club stipends are wages. They are taxed like the rest of your pay and often run through the{' '}
          <a href="/blog/how-bonuses-are-taxed" style={link}>supplemental wage rules</a>, so they can look over-withheld on the check where they arrive.
        </li>
      </ul>

      <h2 style={h2}>What else comes out of a teacher&rsquo;s check?</h2>
      <p style={p}>
        The engine figures above cover income tax and payroll tax only. Your real stub will usually show more lines:
      </p>
      <ul style={{ fontSize: '1.0625rem', lineHeight: 1.75, color: '#1e293b', marginBottom: '1.5rem', paddingLeft: '1.5rem' }}>
        <li style={{ marginBottom: '0.5rem' }}>
          <strong>Health insurance premiums.</strong> Usually pre-tax through a Section 125 plan. See our{' '}
          <a href="/blog/health-insurance-premiums-and-your-paycheck" style={link}>health premium guide</a>.
        </li>
        <li style={{ marginBottom: '0.5rem' }}>
          <strong>403(b) or 457(b) savings.</strong> Voluntary, on top of the pension. Traditional contributions lower federal income tax, Roth contributions do not.
        </li>
        <li style={{ marginBottom: '0.5rem' }}>
          <strong>Union dues.</strong> Often taken after tax each pay period.
        </li>
        <li style={{ marginBottom: '0.5rem' }}>
          <strong>Local and payroll taxes.</strong> City income tax in places like New York City or many Ohio and Pennsylvania towns, and state disability or paid leave programs in states like{' '}
          <a href="/california" style={link}>California</a> and <a href="/new-york" style={link}>New York</a>. Our{' '}
          <a href="/blog/local-income-taxes-2026" style={link}>local income tax guide</a> lists where they apply.
        </li>
      </ul>
      <p style={p}>
        If your district does not withhold Social Security, you can check by looking at box 4 of your{' '}
        <a href="/blog/understanding-your-w2" style={link}>W-2</a>. A zero there with a filled-in box 6 for Medicare is the sign of a non-covered job.
      </p>

      <h2 style={h2}>Frequently asked questions</h2>

      <h3 style={h3}>How much does a teacher make a month after taxes?</h3>
      <p style={p}>
        At the $72,040 high school median, a single teacher in a no-income-tax state takes home about <strong>$4,959.18 a month</strong> on a 12-month schedule in 2026. In Oregon it is about $4,478.99. Subtract your pension contribution and add back Social Security if your district does not participate.
      </p>

      <h3 style={h3}>How much is a teacher&rsquo;s biweekly paycheck?</h3>
      <p style={p}>
        At $72,040, about $2,288.85 in a no-tax state and $2,067.22 to $2,241.13 in states with an income tax, before pension and benefits. A Texas teacher in TRS with no Social Security nets about $2,280.79.
      </p>

      <h3 style={h3}>Are teacher pension contributions tax-deductible?</h3>
      <p style={p}>
        You do not deduct them on your return. When your employer uses a pick-up arrangement, the IRS treats the money as an employer contribution, so it never shows up in box 1 of your W-2. The effect is the same as a pre-tax deduction. Pension money is taxed later, when you receive it in retirement.
      </p>

      <h3 style={h3}>Which state is best for teacher take-home pay?</h3>
      <p style={p}>
        On taxes alone, the nine states with no wage income tax tie at the top. But salary schedules vary far more than taxes, so the state that pays teachers the most can still come out ahead after tax. Check the district schedule first, then run it through the calculator for your state.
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
          Run Your Own Teacher Paycheck
        </p>
        <p style={{ fontSize: '0.9375rem', color: '#475569', marginBottom: '1rem', lineHeight: 1.6 }}>
          Enter your step salary and state, set the 401(k) field to your pension rate as a stand-in, and add your health premium to see your real take-home per check.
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
          <a href="https://www.bls.gov/ooh/education-training-and-library/high-school-teachers.htm" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>BLS, Occupational Outlook Handbook: High School Teachers (median pay, May 2025)</a>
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
          <a href="https://fmx.cpa.texas.gov/fmx/legis/salinc/changes/f021_001.php" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>Texas Comptroller, Legislative Changes Affecting Salary Administration (TRS rates for fiscal 2026 and 2027)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://data.prb.texas.gov/plans/327.html" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>Texas Pension Review Board, Teacher Retirement System of Texas plan profile</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.trs.texas.gov/files/2025-04/Introduction-to-TRS-Benefit-Presentation.pdf" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>Teacher Retirement System of Texas, Introduction to TRS Benefits (member and TRS-Care contributions)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.calstrs.com/contributions" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>CalSTRS, Contributions (member rates for 2025-26 and 2026-27)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.calstrs.com/social-security-what-you-need-to-know" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>CalSTRS, Social Security: What You Need to Know</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/government-entities/federal-state-local-governments/employer-pick-up-contributions-to-benefit-plans" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>IRS, Employer Pick-Up Contributions to Benefit Plans</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/government-entities/federal-state-local-governments/medicare-continuing-employment-exception" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>IRS, Medicare Continuing Employment Exception</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.ssa.gov/benefits/retirement/social-security-fairness-act.html" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>SSA, Social Security Fairness Act (WEP and GPO repeal)</a>
        </li>
      </ul>

      <ArticleFooter current="teacher-take-home-pay-by-state" />
    </article>
  )
}
