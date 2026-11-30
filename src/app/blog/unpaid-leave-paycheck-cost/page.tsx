import type { Metadata } from 'next'
import ArticleFooter from '@/components/ArticleFooter'
import ArticleMeta from '@/components/ArticleMeta'

export const metadata: Metadata = {
  title: { absolute: 'Unpaid Leave and Your Paycheck: What a Week Off Really Costs (2026)' },
  description:
    'On a $60,000 salary, a week of unpaid leave cuts gross pay by $1,153.85 but take-home by only $927.12. See costs by salary and state, plus FMLA premium rules.',
  alternates: { canonical: '/blog/unpaid-leave-paycheck-cost' },
  keywords:
    'unpaid leave paycheck, how much will unpaid leave cost me, unpaid FMLA leave pay, leave without pay taxes, unpaid leave health insurance premiums, unpaid time off calculator, docking exempt salary',
  openGraph: {
    type: 'article',
    url: '/blog/unpaid-leave-paycheck-cost',
    images: [{ url: '/og/blog/unpaid-leave-paycheck-cost', width: 1200, height: 630 }],
    title: 'Unpaid Leave and Your Paycheck: What a Week Off Really Costs (2026)',
    description:
      'A week of unpaid leave on $60,000 costs $927.12 of take-home, not $1,153.85. Twelve weeks of FMLA costs $11,125.38 in Texas. The full math by salary and state.',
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

// [salary, gross lost per week, take-home lost per week, share of gross, take-home lost for 4 weeks, take-home lost for 12 weeks]
// Computed with this site's calculator: Texas (no state income tax), single filer, standard deduction, tax year 2026.
const salaryRows: [string, string, string, string, string, string][] = [
  ['$40,000', '$769.23', '$618.08', '80.4%', '$2,472.31', '$7,416.92'],
  ['$50,000', '$961.54', '$772.60', '80.4%', '$3,090.38', '$9,271.15'],
  ['$60,000', '$1,153.85', '$927.12', '80.4%', '$3,708.46', '$11,125.38'],
  ['$75,000', '$1,442.31', '$1,014.66', '70.3%', '$4,058.65', '$13,056.73'],
  ['$100,000', '$1,923.08', '$1,352.88', '70.3%', '$5,411.54', '$16,234.62'],
]

// [state, slug, full-year take-home, take-home after 12 unpaid weeks, take-home lost]
// $60,000 salary, 12 unpaid weeks ($13,846.15 of gross), single filer, tax year 2026.
const stateRows: [string, string, string, string, string][] = [
  ['Texas (and the other 8 no-tax states)', 'texas', '$50,390.00', '$39,264.62', '$11,125.38'],
  ['North Dakota', 'north-dakota', '$49,498.29', '$38,649.32', '$10,848.97'],
  ['Arizona', 'arizona', '$49,255.00', '$38,475.77', '$10,779.23'],
  ['Pennsylvania', 'pennsylvania', '$48,548.00', '$37,847.69', '$10,700.31'],
  ['Illinois', 'illinois', '$47,420.00', '$36,980.00', '$10,440.00'],
  ['New Jersey', 'new-jersey', '$48,567.50', '$38,207.12', '$10,360.38'],
  ['New York', 'new-york', '$47,561.65', '$37,246.27', '$10,315.38'],
  ['California', 'california', '$48,491.80', '$38,204.76', '$10,287.04'],
  ['Minnesota', 'minnesota', '$47,760.61', '$37,575.15', '$10,185.46'],
  ['Hawaii', 'hawaii', '$46,367.90', '$36,370.66', '$9,997.24'],
  ['Oregon', 'oregon', '$45,681.19', '$35,767.34', '$9,913.85'],
]

const faqs: [string, string][] = [
  [
    'Is FMLA leave paid?',
    'No. The Department of Labor describes FMLA as job-protected, unpaid leave. Your employer can let you, or require you to, use paid vacation or sick time during the leave, and some states run their own paid leave insurance programs that replace part of your wages.',
  ],
  [
    'Do I pay taxes while I am on unpaid leave?',
    'No wages means no income tax withholding and no Social Security or Medicare tax for those pay periods. Your W-2 at year end simply shows lower wages. If you receive benefits from a state paid leave program, check that program&rsquo;s tax rules before you count on the full amount.',
  ],
  [
    'Will unpaid leave change my tax refund?',
    'Usually only a little. Payroll withholding is designed around each check, and when your yearly income drops your total tax drops with it. For most people on a steady salary the refund moves by a few dollars, not hundreds. Big swings come from leave benefits with no tax withheld.',
  ],
  [
    'Can my employer make me use PTO before unpaid leave?',
    'Under FMLA, yes. The Department of Labor says an employer may require you to use your accrued paid leave at the same time as FMLA leave. Read your handbook, because many employers spell out the order in which banks of time get used.',
  ],
]

export default function UnpaidLeavePaycheckCost() {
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
          aria-label="Calendar with four unpaid weeks crossed out next to a paycheck showing $1,153.85 gross lost and $927.12 take-home lost per week"
        >
          <rect width="600" height="200" rx="12" fill="#7c3aed" />
          <rect x="20" y="20" width="560" height="160" rx="8" fill="rgba(255,255,255,0.1)" />
          {/* Calendar */}
          <rect x="50" y="40" width="220" height="125" rx="8" fill="rgba(255,255,255,0.2)" />
          <rect x="50" y="40" width="220" height="26" rx="8" fill="rgba(255,255,255,0.3)" />
          <text x="160" y="58" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff" fontFamily="sans-serif">UNPAID WEEKS</text>
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3, 4].map((col) => (
              <rect key={`${row}-${col}`} x={64 + col * 40} y={74 + row * 22} width="32" height="16" rx="3" fill={row === 1 || row === 2 ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.25)'} />
            ))
          )}
          <line x1="60" y1="104" x2="260" y2="104" stroke="#fff" strokeWidth="2" />
          <line x1="60" y1="126" x2="260" y2="126" stroke="#fff" strokeWidth="2" />
          {/* Arrow */}
          <line x1="285" y1="102" x2="325" y2="102" stroke="rgba(255,255,255,0.7)" strokeWidth="3" />
          <polygon points="325,94 340,102 325,110" fill="rgba(255,255,255,0.7)" />
          {/* Bars */}
          <text x="460" y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff" fontFamily="sans-serif">COST OF 1 WEEK ON $60,000</text>
          <rect x="360" y="62" width="200" height="34" rx="6" fill="rgba(255,255,255,0.3)" />
          <text x="372" y="84" fontSize="12" fill="#fff" fontFamily="sans-serif">Gross lost</text>
          <text x="548" y="84" textAnchor="end" fontSize="14" fontWeight="700" fill="#fff" fontFamily="monospace">$1,153.85</text>
          <rect x="360" y="108" width="161" height="34" rx="6" fill="rgba(255,255,255,0.55)" />
          <text x="372" y="130" fontSize="12" fill="#4c1d95" fontWeight="600" fontFamily="sans-serif">Take-home lost</text>
          <text x="548" y="130" textAnchor="end" fontSize="14" fontWeight="700" fill="#fff" fontFamily="monospace">$927.12</text>
          <text x="460" y="166" textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.75)" fontFamily="sans-serif">Single filer, Texas, tax year 2026</text>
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
        Unpaid Leave and Your Paycheck: What a Week Off Really Costs (2026)
      </h1>

      <ArticleMeta slug="unpaid-leave-paycheck-cost" />

      {/* In short */}
      <div
        style={{
          background: '#f5f3ff',
          border: '1px solid #ddd6fe',
          borderRadius: '12px',
          padding: '1.25rem 1.5rem',
          marginBottom: '2rem',
        }}
      >
        <p style={{ fontSize: '0.8125rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#7c3aed', marginBottom: '0.5rem' }}>
          In short
        </p>
        <p style={{ fontSize: '1.0625rem', lineHeight: 1.7, color: '#1e293b', margin: 0 }}>
          A week of unpaid leave costs you less than a week of gross pay, because the taxes on that week disappear too. On a <strong>$60,000</strong> salary in 2026, one unpaid week cuts your gross by <strong>$1,153.85</strong> but your take-home by only <strong>$927.12</strong>. A full 12 weeks of unpaid FMLA leave costs <strong>$11,125.38</strong> of take-home in Texas and <strong>$9,913.85</strong> in Oregon. Plan to keep paying your share of health insurance while you are out.
        </p>
      </div>

      <p style={p}>
        Maybe you have a baby on the way, a parent who needs care, a surgery, or a gap between when your vacation runs out and when you are ready to come back. Whatever the reason, the first question is the same: how much smaller will my paychecks be, and can I afford it?
      </p>

      <p style={p}>
        Most people answer that by dividing their salary by 52 and multiplying by the number of weeks. That overstates the hit by 20% to 30%, because the income tax, Social Security, and Medicare on those weeks never get taken out. It also misses two costs that do not show up until later: health insurance premiums you still owe and retirement contributions you never make. This guide works through all of it with real 2026 numbers.
      </p>

      <h2 style={h2}>How much does a week of unpaid leave cost after taxes?</h2>

      <p style={p}>
        The table below shows what one, four, and twelve unpaid weeks remove from a full year of take-home pay at five common salaries. The figures come from this site&rsquo;s own paycheck calculator for a single filer taking the standard deduction in Texas, which has no state income tax. We ran the full year with and without the missing weeks and took the difference, so every bracket and the standard deduction are handled exactly.
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Salary</th>
              <th style={thR}>Gross lost per week</th>
              <th style={thR}>Take-home lost per week</th>
              <th style={thR}>Share of gross</th>
              <th style={thR}>4 weeks</th>
              <th style={thR}>12 weeks</th>
            </tr>
          </thead>
          <tbody>
            {salaryRows.map(([salary, gross, net, share, four, twelve], i) => (
              <tr key={salary} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={{ ...td, fontWeight: 600, color: '#1e293b' }}>{salary}</td>
                <td style={tdR}>{gross}</td>
                <td style={{ ...tdR, color: '#7c3aed' }}>{net}</td>
                <td style={tdR}>{share}</td>
                <td style={tdR}>{four}</td>
                <td style={tdR}>{twelve}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        Take-home lost = full-year take-home minus take-home with the unpaid weeks removed. Single filer, standard deduction, Texas, tax year 2026, no pre-tax deductions. Source: this site&rsquo;s calculator.
      </p>

      <p style={p}>
        Two patterns jump out. First, up to about $66,500 of salary, each unpaid week costs you about 80 cents of take-home for every dollar of gross. Above that, the figure drops to about 70 cents. Second, look at the $75,000 row. One week costs 70.3% of gross, but twelve weeks cost 75.4% of gross ($13,056.73 out of $17,307.69). The reason is in the next section.
      </p>

      <h2 style={h2}>Why is the take-home loss smaller than the gross loss?</h2>

      <p style={p}>
        The dollars you lose come off the top of your income, and the top dollars are the ones taxed at your highest rate. At $60,000, a single filer&rsquo;s taxable income after the $16,100 standard deduction is $43,900. That sits in the 12% federal bracket, which runs from $12,400 to $50,400 of taxable income in 2026 (
        <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" {...ext} style={link}>IRS Rev. Proc. 2025-32</a>
        ). Add 6.2% Social Security and 1.45% Medicare and every top dollar at this salary loses 19.65% to tax. Lose that dollar instead, and you only give up the other 80.35 cents.
      </p>

      <p style={p}>
        At $75,000, taxable income is $58,900, which is in the 22% bracket. The tax on each top dollar is 22% plus 7.65%, or 29.65%, so a lost dollar costs you 70.35 cents. Take twelve weeks off, though, and gross falls to $57,692.31. Taxable income drops to $41,592.31, back inside the 12% bracket. The first part of the leave costs 70 cents per dollar, and the rest costs 80 cents. A long leave pulls you down the bracket ladder, which cushions it.
      </p>

      <p style={p}>
        If you want the general rule, it is this: your cost per unpaid dollar equals 1 minus your marginal federal rate, minus 7.65% for FICA, minus your state&rsquo;s top rate on your income. Our guide to{' '}
        <a href="/blog/tax-brackets-explained" style={link}>how tax brackets work</a> explains why only the top slice of income gets the higher rate.
      </p>

      <h3 style={h3}>Worked example: four unpaid weeks on $60,000 in Texas</h3>

      <div style={mono}>
{`Full year
  Gross pay                           $60,000.00
  Standard deduction (2026)          -$16,100.00
  Federal taxable income              $43,900.00
  Federal tax: 10% x $12,400 =         $1,240.00
               12% x $31,500 =         $3,780.00
  Federal income tax                   $5,020.00
  Social Security 6.2%                 $3,720.00
  Medicare 1.45%                         $870.00
  Take-home                           $50,390.00

With 4 unpaid weeks
  Gross pay: $60,000 x 48/52          $55,384.62
  Federal taxable income              $39,284.62
  Federal tax: 10% x $12,400 =         $1,240.00
               12% x $26,884.62 =      $3,226.15
  Federal income tax                   $4,466.15
  Social Security 6.2%                 $3,433.85
  Medicare 1.45%                         $803.08
  Take-home                           $46,681.54

Gross lost                             $4,615.38
Take-home lost                         $3,708.46  (80.4% of gross)
Per biweekly check, spread over the year: $142.63`}
      </div>

      <p style={p}>
        The last line matters if you are building a budget. Four weeks off costs $3,708.46 in total. If you set aside $142.63 from each of 26 biweekly paychecks ahead of time, you would cover it without touching savings.
      </p>

      <h2 style={h2}>Does your state change the cost of unpaid leave?</h2>

      <p style={p}>
        Yes, and in a way that surprises people. In a state with an income tax, part of each unpaid week would have gone to the state anyway, so you lose less take-home. Here is a $60,000 earner taking the full 12 weeks of unpaid leave allowed under FMLA, which removes $13,846.15 of gross pay.
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>State</th>
              <th style={thR}>Full-year take-home</th>
              <th style={thR}>After 12 unpaid weeks</th>
              <th style={thR}>Take-home lost</th>
            </tr>
          </thead>
          <tbody>
            {stateRows.map(([name, slug, full, after, lost], i) => (
              <tr key={slug} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>
                  <a href={`/${slug}`} style={link}>{name}</a>
                </td>
                <td style={tdR}>{full}</td>
                <td style={tdR}>{after}</td>
                <td style={{ ...tdR, color: '#7c3aed', fontWeight: 600 }}>{lost}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        $60,000 salary, single filer, standard deduction, tax year 2026, state tables as used by this site&rsquo;s calculator. Local income taxes not included.
      </p>

      <p style={p}>
        A Texas worker loses $1,211.53 more take-home than an Oregon worker for the same 12 weeks. That does not make Oregon cheaper overall. The Texas worker still ends the year with $39,264.62, about $3,500 more than the Oregon worker&rsquo;s $35,767.34. It just means the leave itself stings a bit more where there is no state tax to cushion it. Check your own state on the{' '}
        <a href="/california" style={link}>California</a>, <a href="/new-york" style={link}>New York</a>, or{' '}
        <a href="/pennsylvania" style={link}>Pennsylvania</a> calculator pages, or any other state from the homepage.
      </p>

      <p style={p}>
        Your state may also pay you something. The Department of Labor reports that{' '}
        <a href="https://www.dol.gov/agencies/wb/featured-paid-leave" {...ext} style={link}>thirteen states and the District of Columbia have laws creating paid family and medical leave programs</a>. Most are funded by a small payroll deduction you may already see on your stub. Our guide to{' '}
        <a href="/blog/state-disability-insurance-sdi-paycheck" style={link}>state disability insurance and paid leave deductions</a> walks through how those programs show up on a paycheck.
      </p>

      <h2 style={h2}>Do you still pay health insurance during unpaid leave?</h2>

      <p style={p}>
        Under FMLA, your employer must keep your group health coverage going on the same terms as if you were working (
        <a href="https://www.dol.gov/agencies/whd/fact-sheets/28-fmla" {...ext} style={link}>DOL Fact Sheet #28</a>
        ). The catch is that you still owe your share. Federal rules say any part of the premium you paid before the leave{' '}
        <a href="https://www.law.cornell.edu/cfr/text/29/825.210" {...ext} style={link}>must continue to be paid by you during the leave (29 CFR 825.210)</a>. With no paycheck to deduct it from, your employer can ask you to pay on the normal payroll schedule, on the same schedule as COBRA payments, or by prepaying through the cafeteria plan before you go. It cannot add an administrative fee.
      </p>

      <p style={p}>
        Here is why this catches people off guard. Say your share is $150 per biweekly paycheck. That is an illustration, not a typical figure, so use the number on your own stub. Twelve weeks is six pay periods, so you owe $900. If nobody collects it during the leave, some employers take it from your first checks back. Two or three short checks right when you return can hurt more than the leave itself. Ask HR, in writing, how they will collect before your leave starts. Our guide to{' '}
        <a href="/blog/health-insurance-premiums-and-your-paycheck" style={link}>health insurance premiums and your paycheck</a> explains how premium deductions normally come out of your check.
      </p>

      <h2 style={h2}>What happens to your 401(k) during unpaid leave?</h2>

      <p style={p}>
        A 401(k) contribution is usually a percentage of each paycheck. No paycheck, no contribution, and no employer match on it either. If you normally put in 6% on $60,000, twelve unpaid weeks means $830.77 that never goes into your account (6% of $13,846.15). If your employer matches 50 cents on the dollar, that is another $415.38 you miss.
      </p>

      <p style={p}>
        You can often make up the gap by raising your percentage for the rest of the year after you return. Your take-home dips while you do it, but the money still goes in pre-tax. See{' '}
        <a href="/blog/how-401k-contributions-affect-your-paycheck" style={link}>how 401(k) contributions affect your paycheck</a> for the take-home cost of each extra percent.
      </p>

      <h2 style={h2}>Can an employer dock a salaried employee for unpaid days?</h2>

      <p style={p}>
        If you are an exempt salaried employee, your employer normally has to pay your full salary for any week you do any work. There are exceptions. The Department of Labor allows deductions when an exempt employee{' '}
        <a href="https://www.dol.gov/agencies/whd/fact-sheets/17g-overtime-salary" {...ext} style={link}>is absent for one or more full days for personal reasons other than sickness or disability (Fact Sheet #17G)</a>. The same fact sheet says an employer is not required to pay the full salary for weeks in which you take unpaid FMLA leave.
      </p>

      <p style={p}>
        So a full unpaid day for personal reasons can come out of your check, and so can FMLA time. If your employer docks you for a partial day outside FMLA, or for a day the company was closed, ask about it, because that can break the salary rules that keep you exempt from overtime. Our guide to the{' '}
        <a href="/blog/overtime-exempt-salary-threshold-2026" style={link}>overtime exempt salary threshold</a> covers what exempt status requires.
      </p>

      <h2 style={h2}>How is tax withheld on a short paycheck?</h2>

      <p style={p}>
        Payroll systems figure federal withholding one check at a time. Under the percentage method in{' '}
        <a href="https://www.irs.gov/publications/p15t" {...ext} style={link}>IRS Publication 15-T</a>, the system annualizes the wages on the current check, figures the tax on that yearly amount, and divides it back down. A half check therefore looks like a lower yearly income and gets withheld at a lower rate.
      </p>

      <p style={p}>
        For most people that lands close to right. We tested a $60,000 salary with one unpaid week inside a biweekly pay period. In Texas, the short check drops by $927.12, exactly the true yearly cost from the table above, because both the full and the half check sit in the 12% bracket. In California, the same short check drops by $868.92 while the true yearly cost is $850.30, so about $18.62 extra comes out and returns to you when you file. The bottom line: you do not need a new W-4 for a few unpaid weeks. If your leave is paid by a state program or a disability policy with no tax withheld, that is a different story, and our guide to{' '}
        <a href="/blog/disability-income-taxes-2026" style={link}>how disability income is taxed</a> covers it.
      </p>

      <h2 style={h2}>Three mistakes that cost money</h2>

      <ul style={ul}>
        <li style={li}>
          <strong>Budgeting on gross pay.</strong> A $60,000 earner planning for four weeks at $1,153.85 each sets aside $4,615.38. The real cost is $3,708.46. Overestimating is safer than the reverse, but it can push people back to work sooner than they need to.
        </li>
        <li style={li}>
          <strong>Forgetting the premium bill.</strong> Unpaid premiums often come out of your first checks back. In the example above, that is $900 at once.
        </li>
        <li style={li}>
          <strong>Spending PTO you could have kept.</strong> Your employer may require you to use paid leave during FMLA, but if it does not, compare your options. Unused vacation may be paid out when you leave the job in some states, as our guide to{' '}
          <a href="/blog/pto-payout-taxes-2026" style={link}>PTO payout taxes</a> explains.
        </li>
      </ul>

      <h2 style={h2}>Who qualifies for unpaid FMLA leave?</h2>

      <p style={p}>
        FMLA gives eligible workers up to 12 workweeks of job-protected, unpaid leave in a 12-month period, or up to 26 workweeks to care for a seriously ill or injured service member (
        <a href="https://www.dol.gov/agencies/whd/fact-sheets/28-fmla" {...ext} style={link}>DOL Fact Sheet #28</a>
        ). To be eligible you must:
      </p>

      <ul style={ul}>
        <li style={li}>Work for a private employer with 50 or more employees in 20 or more workweeks, or for a public agency or school.</li>
        <li style={li}>Have worked there at least 12 months.</li>
        <li style={li}>Have at least 1,250 hours of service in the 12 months before the leave.</li>
        <li style={li}>Work at a location with at least 50 employees within 75 miles.</li>
      </ul>

      <p style={p}>
        If you do not qualify, unpaid leave is up to your employer and your state. Paid leave is common but far from universal. As of March 2026, the Bureau of Labor Statistics found that{' '}
        <a href="https://www.bls.gov/news.release/ebs2.nr0.htm" {...ext} style={link}>49 percent of private industry workers had access to paid family and medical leave</a>.
      </p>

      {/* FAQ */}
      <h2 style={h2}>Frequently asked questions</h2>

      {faqs.map(([q, a]) => (
        <div key={q} style={{ marginBottom: '1.25rem' }}>
          <h3 style={{ ...h3, marginTop: '1rem' }}>{q}</h3>
          <p style={{ ...p, marginBottom: '0.5rem' }} dangerouslySetInnerHTML={{ __html: a }} />
        </div>
      ))}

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
          See Your Own Numbers
        </p>
        <p style={{ fontSize: '0.9375rem', color: '#475569', marginBottom: '1rem', lineHeight: 1.6 }}>
          Run your salary, then run it again with the unpaid weeks removed. The difference is what your leave really costs.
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
          <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>IRS, Revenue Procedure 2025-32 (2026 tax brackets and standard deduction)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.ssa.gov/oact/cola/cbb.html" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>SSA, Contribution and Benefit Base (2026 Social Security wage base)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/publications/p15t" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>IRS, Publication 15-T: Federal Income Tax Withholding Methods</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.dol.gov/agencies/whd/fact-sheets/28-fmla" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>U.S. Department of Labor, Fact Sheet #28: The Family and Medical Leave Act</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.law.cornell.edu/cfr/text/29/825.210" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>29 CFR 825.210: Employee payment of group health benefit premiums</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.dol.gov/agencies/whd/fact-sheets/17g-overtime-salary" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>U.S. Department of Labor, Fact Sheet #17G: Salary Basis Requirement</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.dol.gov/agencies/wb/featured-paid-leave" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>U.S. Department of Labor, Women&rsquo;s Bureau: Paid Leave</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.bls.gov/news.release/ebs2.nr0.htm" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>Bureau of Labor Statistics, Employee Benefits in the United States, March 2026</a>
        </li>
      </ul>

      <ArticleFooter current="unpaid-leave-paycheck-cost" />
    </article>
  )
}
