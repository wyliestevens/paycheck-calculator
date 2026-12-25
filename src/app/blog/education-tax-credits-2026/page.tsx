import type { Metadata } from 'next'
import ArticleFooter from '@/components/ArticleFooter'
import ArticleMeta from '@/components/ArticleMeta'

export const metadata: Metadata = {
  title: { absolute: 'Education Tax Credits 2026: American Opportunity vs Lifetime Learning' },
  description:
    'The American Opportunity Credit is worth up to $2,500 per student and the Lifetime Learning Credit up to $2,000. See what each is worth at your salary in 2026.',
  alternates: { canonical: '/blog/education-tax-credits-2026' },
  keywords:
    'education tax credits 2026, American Opportunity Credit, Lifetime Learning Credit, AOTC vs LLC, college tax credit 2026, Form 8863, W-4 education credit, tuition tax credit',
  openGraph: {
    type: 'article',
    url: '/blog/education-tax-credits-2026',
    images: [{ url: '/og/blog/education-tax-credits-2026', width: 1200, height: 630 }],
    title: 'Education Tax Credits 2026: American Opportunity vs Lifetime Learning',
    description:
      'Up to $2,500 per student with the American Opportunity Credit or $2,000 per return with the Lifetime Learning Credit. What each is worth at your salary.',
  },
}

const p = { fontSize: '1.0625rem', lineHeight: 1.75, color: '#1e293b', marginBottom: '1.5rem' } as const
const h2 = { fontSize: '1.375rem', fontWeight: 700, color: '#1e293b', marginTop: '2.5rem', marginBottom: '0.75rem' } as const
const h3 = { fontSize: '1.125rem', fontWeight: 600, color: '#1e293b', marginTop: '1.5rem', marginBottom: '0.5rem' } as const
const ul = { fontSize: '1.0625rem', lineHeight: 1.75, color: '#1e293b', marginBottom: '1.5rem', paddingLeft: '1.5rem' } as const
const li = { marginBottom: '0.75rem' } as const
const link = { color: '#2563eb', textDecoration: 'underline' } as const
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const
const table = { width: '100%', borderCollapse: 'collapse', fontSize: '0.9375rem', border: '1px solid #e2e8f0' } as const
const th = { padding: '0.75rem 1rem', textAlign: 'left', borderBottom: '2px solid #e2e8f0', fontWeight: 600, color: '#1e293b' } as const
const td = { padding: '0.625rem 1rem', borderBottom: '1px solid #e2e8f0', color: '#475569' } as const
const mono = "'JetBrains Mono', monospace"
const tdMono = { ...td, fontFamily: mono } as const
const calcBox = {
  background: '#f8fafc',
  border: '1px solid #e2e8f0',
  borderRadius: '8px',
  padding: '1rem 1.25rem',
  marginBottom: '1.5rem',
  fontFamily: mono,
  fontSize: '0.875rem',
  color: '#1e293b',
  lineHeight: 1.8,
  overflowX: 'auto',
  whiteSpace: 'pre',
} as const

// Computed with this site's calculator: single filer, standard deduction, Texas (no state tax),
// MAGI equal to salary. Credit values apply the IRS phase-out and the nonrefundable limit.
const salaryRows: [string, string, string, string, string][] = [
  ['$20,000', '$390', '$1,390', '$390', '$15.00'],
  ['$25,000', '$890', '$1,890', '$890', '$34.23'],
  ['$30,000', '$1,420', '$2,420', '$1,420', '$54.62'],
  ['$40,000', '$2,620', '$2,500', '$2,000', '$96.15'],
  ['$60,000', '$5,020', '$2,500', '$2,000', '$96.15'],
  ['$80,000', '$8,770', '$2,500', '$2,000', '$96.15'],
  ['$85,000', '$9,870', '$1,250', '$1,000', '$48.08'],
  ['$88,000', '$10,530', '$500', '$400', '$19.23'],
  ['$90,000', '$10,970', '$0', '$0', '$0.00'],
]

export default function EducationTaxCredits2026() {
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
          aria-label="A graduation cap beside a pay stub showing the American Opportunity Credit adding about $96 to each biweekly paycheck"
        >
          <rect width="600" height="200" rx="12" fill="#0891b2" />
          <circle cx="540" cy="30" r="70" fill="rgba(255,255,255,0.06)" />
          <circle cx="60" cy="190" r="60" fill="rgba(255,255,255,0.06)" />
          {/* Graduation cap */}
          <polygon points="120,60 190,85 120,110 50,85" fill="rgba(255,255,255,0.9)" />
          <path d="M80 97 L80 125 Q120 145 160 125 L160 97 L120 110 Z" fill="rgba(255,255,255,0.55)" />
          <line x1="190" y1="85" x2="190" y2="125" stroke="#ffffff" strokeWidth="3" />
          <circle cx="190" cy="129" r="6" fill="#ffffff" />
          <text x="120" y="170" textAnchor="middle" fontSize="14" fontWeight="700" fill="#ffffff" fontFamily="sans-serif">AOC $2,500 · LLC $2,000</text>
          {/* Arrow */}
          <line x1="225" y1="100" x2="285" y2="100" stroke="rgba(255,255,255,0.7)" strokeWidth="3" />
          <polygon points="285,92 301,100 285,108" fill="rgba(255,255,255,0.7)" />
          {/* Pay stub */}
          <rect x="320" y="35" width="240" height="130" rx="10" fill="#ffffff" />
          <text x="340" y="62" fontSize="13" fontWeight="700" fill="#0f172a" fontFamily="sans-serif">Biweekly pay stub</text>
          <line x1="340" y1="72" x2="540" y2="72" stroke="#e2e8f0" strokeWidth="2" />
          <text x="340" y="94" fontSize="12" fill="#475569" fontFamily="monospace">Fed withholding</text>
          <text x="540" y="94" textAnchor="end" fontSize="12" fill="#475569" fontFamily="monospace">$100.77</text>
          <text x="340" y="116" fontSize="12" fill="#475569" fontFamily="monospace">W-4 Step 3 credit</text>
          <text x="540" y="116" textAnchor="end" fontSize="12" fill="#059669" fontFamily="monospace">-$96.15</text>
          <line x1="340" y1="128" x2="540" y2="128" stroke="#e2e8f0" strokeWidth="2" />
          <text x="340" y="150" fontSize="13" fontWeight="700" fill="#0891b2" fontFamily="sans-serif">Net pay up $96 a check</text>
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
        Education Tax Credits 2026: American Opportunity vs. Lifetime Learning
      </h1>

      <ArticleMeta slug="education-tax-credits-2026" />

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
          The American Opportunity Credit is worth up to <strong>$2,500 per student</strong> for the first four years of college, and up to $1,000 of it is refundable. The Lifetime Learning Credit is worth up to <strong>$2,000 per return</strong> for any course, but none of it is refundable. Both shrink between $80,000 and $90,000 of income for single filers. In our calculator, a single worker earning $40,000 gets the full $2,500, which is about <strong>$96 more per biweekly paycheck</strong> if they claim it on Form W-4.
        </p>
      </div>

      <p style={p}>
        A tax credit cuts your tax bill dollar for dollar. A $2,500 credit saves you $2,500, while a $2,500 deduction saves only your tax rate times $2,500. That is why the two federal education credits are worth more than almost any other college tax break. (Our guide to{' '}
        <a href="/blog/tax-credits-vs-tax-deductions" style={link}>tax credits vs. tax deductions</a> explains the difference in detail.)
      </p>
      <p style={p}>
        Most guides stop at the headline amounts. This one goes further. It shows how much of each credit you can actually use at your salary, why low earners get far more from one credit than the other, how to get the money in your paychecks instead of waiting for a refund, and one 401(k) move that can restore a credit you are about to lose. The salary figures come from this site&rsquo;s own calculator for a single filer taking the 2026 standard deduction of $16,100.
      </p>

      <h2 style={h2}>What is the difference between the American Opportunity and Lifetime Learning credits?</h2>

      <p style={p}>
        Both credits cover tuition and required fees at an eligible college, university, or vocational school. After that, they split. The{' '}
        <a href="https://www.irs.gov/credits-deductions/individuals/education-credits-aotc-and-llc" {...ext} style={link}>IRS education credits page</a> lists the rules below.
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Feature</th>
              <th style={{ ...th, color: '#0891b2' }}>American Opportunity (AOC)</th>
              <th style={{ ...th, color: '#059669' }}>Lifetime Learning (LLC)</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Maximum credit', '$2,500 per student', '$2,000 per return'],
              ['Formula', '100% of first $2,000 + 25% of next $2,000', '20% of first $10,000'],
              ['Refundable?', '40%, so up to $1,000', 'No'],
              ['Years allowed', 'First 4 years of college, 4 claims max', 'Unlimited'],
              ['Enrollment', 'At least half-time, degree or credential', 'One course is enough'],
              ['Books and supplies', 'Yes, if needed for the course', 'Only if paid to the school as a condition of enrollment'],
              ['Grad school or job-skill classes', 'No', 'Yes'],
              ['Felony drug conviction', 'Disqualifies the student', 'No effect'],
              ['Phase-out (single, HoH)', '$80,000 to $90,000 MAGI', '$80,000 to $90,000 MAGI'],
              ['Phase-out (married joint)', '$160,000 to $180,000 MAGI', '$160,000 to $180,000 MAGI'],
            ].map(([feature, aoc, llc], i) => (
              <tr key={feature} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={{ ...td, color: '#1e293b', fontWeight: 500 }}>{feature}</td>
                <td style={td}>{aoc}</td>
                <td style={td}>{llc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={p}>
        The phase-out ranges come from{' '}
        <a href="https://www.irs.gov/publications/p970" {...ext} style={link}>IRS Publication 970</a> and are set by law, not adjusted for inflation, so they are the same for 2026. Married couples filing separately cannot claim either credit. You also cannot claim the AOC and the LLC for the same student in the same year, though you can claim the AOC for one child and the LLC for another on the same return.
      </p>

      <h3 style={h3}>New for 2026: a Social Security number is required</h3>
      <p style={p}>
        Starting with 2026 returns, the{' '}
        <a href="https://www.irs.gov/tax-professionals/eitc-central/new-social-security-number-requirements-for-education-tax-credits" {...ext} style={link}>IRS now requires</a> that you (or your spouse, on a joint return) and the student, if the student is your dependent, have a Social Security number valid for work, issued before the due date of the return including extensions. People who claimed these credits with an ITIN in the past no longer qualify unless they meet the new rule. For the AOC, you also need the school&rsquo;s EIN on Form 8863, which is printed on the student&rsquo;s Form 1098-T.
      </p>

      <h2 style={h2}>What counts as a qualified education expense?</h2>

      <p style={p}>
        Only tuition, required fees, and, for the AOC, course materials count. Living costs never do. The{' '}
        <a href="https://www.irs.gov/credits-deductions/individuals/qualified-education-expenses" {...ext} style={link}>IRS qualified expenses page</a> has the full list.
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Expense</th>
              <th style={{ ...th, textAlign: 'center' }}>AOC</th>
              <th style={{ ...th, textAlign: 'center' }}>LLC</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Tuition', 'Yes', 'Yes'],
              ['Fees required to enroll or attend', 'Yes', 'Yes'],
              ['Books, supplies, and equipment needed for a course', 'Yes', 'Only if paid to the school as a condition of enrollment'],
              ['Room and board', 'No', 'No'],
              ['Transportation and parking', 'No', 'No'],
              ['Student health insurance', 'No', 'No'],
            ].map(([expense, aoc, llc], i) => (
              <tr key={expense} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>{expense}</td>
                <td style={{ ...td, textAlign: 'center', color: aoc === 'Yes' ? '#059669' : '#dc2626', fontWeight: 600 }}>{aoc}</td>
                <td style={{ ...td, textAlign: 'center', color: llc === 'Yes' ? '#059669' : llc === 'No' ? '#dc2626' : '#d97706', fontWeight: 600 }}>{llc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={p}>
        You must subtract tax-free money from your expenses first. That includes tax-free scholarships, Pell grants, employer education assistance, and 529 plan withdrawals used for the same costs. Money paid with a student loan counts as paid by you, so loan-funded tuition still qualifies. If you use a 529 plan, our{' '}
        <a href="/blog/529-plan-tax-benefits-2026" style={link}>529 plan guide</a> shows how to split expenses so you do not double-count.
      </p>

      <h2 style={h2}>How much of each credit will you actually get at your salary?</h2>

      <p style={p}>
        The headline amounts assume you owe enough federal income tax to use them. Many students and early-career workers do not. The AOC handles this well, because 40% of it is paid to you even if you owe nothing. The LLC is nonrefundable, so it can only erase tax you already owe. The table shows what that means in dollars.
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Salary</th>
              <th style={th}>Federal income tax before credits</th>
              <th style={th}>AOC you get ($4,000+ expenses)</th>
              <th style={th}>LLC you get ($10,000+ expenses)</th>
              <th style={th}>AOC boost per biweekly check via W-4</th>
            </tr>
          </thead>
          <tbody>
            {salaryRows.map(([sal, fed, aoc, llc, per], i) => (
              <tr key={sal} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={{ ...tdMono, color: '#1e293b', fontWeight: 600 }}>{sal}</td>
                <td style={tdMono}>{fed}</td>
                <td style={{ ...tdMono, color: '#0891b2' }}>{aoc}</td>
                <td style={{ ...tdMono, color: '#059669' }}>{llc}</td>
                <td style={tdMono}>{per}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ fontSize: '0.875rem', lineHeight: 1.6, color: '#94a3b8', marginBottom: '1.5rem' }}>
        Source: this site&rsquo;s paycheck calculator, single filer, 2026 standard deduction, no pre-tax deductions, modified AGI equal to salary. Federal income tax does not depend on your state, so the first three columns hold everywhere. The last column divides the part of the credit that can offset withholding by 26 pay periods.
      </p>

      <p style={p}>Three things stand out:</p>
      <ul style={ul}>
        <li style={li}>
          <strong>Low earners should pick the AOC whenever they qualify.</strong> At $20,000, the AOC is worth $1,390 ($390 of tax erased plus the $1,000 refundable part). The LLC is worth only $390, because there is only $390 of tax to erase.
        </li>
        <li style={li}>
          <strong>From about $31,000 up, the full AOC fits.</strong> Once your federal income tax passes $1,500 (the nonrefundable 60% of $2,500), you get every dollar. In our calculator that happens at about $30,700 of salary.
        </li>
        <li style={li}>
          <strong>The phase-out is steep.</strong> Each $1,000 of income above $80,000 costs you 10% of the credit. At $85,000 you keep half. At $90,000 you keep nothing. That cliff is where the 401(k) move later in this guide pays off.
        </li>
      </ul>

      <h2 style={h2}>Worked example: a $40,000 worker going back to school</h2>

      <p style={p}>
        Dana is 27, single, and earns $40,000 a year in{' '}
        <a href="/texas" style={link}>Texas</a>. She is a junior, enrolled half-time, working toward a bachelor&rsquo;s degree. This year she pays $4,600 in tuition and required fees and $350 for required course books. She gets a $750 tax-free scholarship. Here is her math from gross pay to net pay, using 2026 figures.
      </p>

      <div style={calcBox}>
{`Qualified expenses
  Tuition and fees                 $4,600
  Required books                  +  $350
  Tax-free scholarship            -  $750
  Qualified expenses               $4,200

American Opportunity Credit
  100% of first $2,000             $2,000
  25% of next $2,000              +  $500
  Credit (capped at $4,000 used)   $2,500
    Nonrefundable 60%              $1,500
    Refundable 40%                 $1,000

Federal income tax
  Gross salary                    $40,000
  Standard deduction             -$16,100
  Taxable income                  $23,900
  10% of first $12,400             $1,240
  12% of next $11,500             +$1,380
  Tax before credits               $2,620
  Nonrefundable part             - $1,500
  Refundable part                - $1,000
  Tax after credits                  $120

Payroll taxes (not reduced by credits)
  Social Security 6.2%             $2,480
  Medicare 1.45%                     $580

Net pay for the year
  Without the credit              $34,320
  With the credit                 $36,820
  Gain                             $2,500`}
      </div>

      <p style={p}>
        Dana gets every dollar of the $2,500 because her tax before credits ($2,620) is larger than the nonrefundable part. Notice that the credit does nothing to Social Security or Medicare. Those{' '}
        <a href="/blog/fica-taxes-explained" style={link}>FICA taxes</a> come out of every paycheck no matter what credits you claim.
      </p>
      <p style={p}>
        If Dana were in a master&rsquo;s program instead, the AOC would be off the table. The LLC on the same $4,200 of tuition would be 20% of $4,200, or <strong>$840</strong>. Her books would not count unless the school required her to buy them from it as a condition of enrollment.
      </p>
      <p style={p}>
        State tax does not change the federal credit, but it does change what she starts with. At $40,000 our calculator puts take-home pay at $34,320 in Texas, $33,539.40 in{' '}
        <a href="/california" style={link}>California</a>, and $32,661.65 in{' '}
        <a href="/new-york" style={link}>New York</a>. The $2,500 credit lands on top of each of those.
      </p>

      <h2 style={h2}>Can you get the education credit in your paycheck instead of a refund?</h2>

      <p style={p}>
        Yes. Most people wait for a refund, but Form W-4 lets you count education credits now. The{' '}
        <a href="https://www.irs.gov/pub/irs-pdf/fw4.pdf" {...ext} style={link}>current Form W-4</a> tells you to include education tax credits in Step 3, and its Step 3 Credits Worksheet has separate lines for the American opportunity credit and the lifetime learning credit. Your employer then withholds less federal income tax from each check.
      </p>
      <p style={p}>
        For Dana, a $2,500 entry in Step 3 lowers her yearly withholding by about $2,500. Spread over 26 biweekly paychecks, that is roughly <strong>$96.15 more per check</strong>. Her federal withholding drops from about $100.77 a check to just a few dollars.
      </p>
      <p style={p}>
        Two cautions apply. First, withholding cannot go below zero. At $20,000 a year there is only $390 of federal income tax to withhold, so the W-4 can move only $15 a check. The rest of the refundable $1,000 still arrives when you file. Second, only claim the credit on your W-4 if you are confident you will qualify. If you drop below half-time or your income rises past $90,000, you could owe money in April. Our guide to{' '}
        <a href="/blog/understanding-your-w4" style={link}>filling out your W-4</a> walks through Step 3, and{' '}
        <a href="/blog/how-to-calculate-federal-tax-withholding" style={link}>how federal withholding is calculated</a> shows where the number goes.
      </p>

      <h2 style={h2}>How does the income phase-out work?</h2>

      <p style={p}>
        The phase-out uses modified adjusted gross income (MAGI). For most W-2 workers, that is the wage figure in Box 1 of your W-2 plus any other income. Pre-tax 401(k) contributions are left out of Box 1, which is why they lower MAGI. The reduction is a straight line across the $10,000 range.
      </p>

      <div style={calcBox}>
{`Single filer, MAGI $85,000
  Upper limit                     $90,000
  Minus MAGI                     -$85,000
  Amount under the limit           $5,000
  Divide by the $10,000 range        0.50
  AOC: $2,500 x 0.50               $1,250
  LLC: $2,000 x 0.50               $1,000`}
      </div>

      <h3 style={h3}>The 401(k) move that restores the full credit</h3>
      <p style={p}>
        Suppose you earn $85,000 and pay for your own AOC-eligible classes. If you put $5,000 into a traditional 401(k), your MAGI falls to $80,000 and the full $2,500 comes back. In our calculator, federal income tax before credits drops from $9,870 to $8,770. Add the bigger credit and your federal tax after credits goes from $8,620 to $6,270, a <strong>$2,350 drop</strong>.
      </p>
      <p style={p}>
        Your take-home pay falls by $3,900 during the year ($68,627.50 to $64,727.50), because $5,000 goes to the 401(k) and only part of that is offset by lower withholding. The extra $1,250 of credit then comes back at filing time. Net cost to your wallet: <strong>$2,650 to move $5,000 into retirement savings</strong>. Our guide to{' '}
        <a href="/blog/how-401k-contributions-affect-your-paycheck" style={link}>how 401(k) contributions affect your paycheck</a> shows the same math at other salaries. A Roth 401(k) would not help here, because Roth contributions stay in Box 1.
      </p>

      <h2 style={h2}>Who claims the credit, the parent or the student?</h2>

      <ul style={ul}>
        <li style={li}>
          <strong>If the student is claimed as a dependent,</strong> only the parent can claim the credit. Expenses the student pays are treated as paid by the parent.
        </li>
        <li style={li}>
          <strong>If no one claims the student,</strong> the student claims the credit on their own return.
        </li>
        <li style={li}>
          <strong>Many students under 24 cannot get the refundable part.</strong> Publication 970 says a full-time student age 19 to 23 whose earned income is less than half of their own support, with a living parent, gets the AOC only as a nonrefundable credit. That is often worth little to a student with a small part-time job, which is why the credit usually belongs on the parents&rsquo; return.
        </li>
      </ul>
      <p style={p}>
        If parents earn too much to claim the credit, giving up the dependency claim so the student can take it is sometimes worth running through tax software both ways. It rarely helps a young full-time student, because of the refundability rule above.
      </p>

      <h2 style={h2}>Common mistakes and what they cost</h2>
      <ul style={ul}>
        <li style={li}>
          <strong>Choosing the LLC when the AOC applies.</strong> On $4,200 of expenses, that turns $2,500 into $840. Cost: $1,660.
        </li>
        <li style={li}>
          <strong>Letting a Pell grant soak up all the tuition.</strong> Publication 970 lets a student choose to treat part of a scholarship or Pell grant as taxable income, as if it paid for room and board. That frees up to $4,000 of tuition for the AOC. It helps only when expenses minus grants fall below $4,000, and the extra taxable income can cost more than it gains, so run both versions before filing.
        </li>
        <li style={li}>
          <strong>Forgetting prepaid tuition.</strong> Tuition you pay in December for a term that starts in January, February, or March counts for the year you pay it, according to Publication 970. Paying the spring bill before December 31 can fill a year that would otherwise fall short of $4,000.
        </li>
        <li style={li}>
          <strong>Trusting Form 1098-T blindly.</strong> The{' '}
          <a href="https://www.irs.gov/forms-pubs/about-form-1098-t" {...ext} style={link}>1098-T</a> shows what the school billed or received, not what you can claim. Add required books it leaves out, and subtract grants it may not reflect.
        </li>
      </ul>

      <h2 style={h2}>What about the student loan interest deduction?</h2>
      <p style={p}>
        Once school is over, the student loan interest deduction takes over. You can deduct up to $2,500 of interest a year whether or not you itemize. For 2026, it phases out between $85,000 and $100,000 of MAGI for single filers and between $175,000 and $205,000 for joint returns, per{' '}
        <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" {...ext} style={link}>IRS Rev. Proc. 2025-32</a>, section 4.29. Because it is a deduction, a full $2,500 saves $300 in the 12% bracket and $550 in the 22% bracket. Your servicer reports the interest on{' '}
        <a href="https://www.irs.gov/forms-pubs/about-form-1098-e" {...ext} style={link}>Form 1098-E</a>. If your employer helps repay your loans, see{' '}
        <a href="/blog/student-loan-payments-and-your-paycheck" style={link}>student loan payments and your paycheck</a>.
      </p>

      <h2 style={h2}>How to claim the credit on your return</h2>
      <ol style={ul}>
        <li style={{ marginBottom: '0.5rem' }}>Get Form 1098-T from each school, usually by January 31.</li>
        <li style={{ marginBottom: '0.5rem' }}>Add receipts for required books and supplies if you are claiming the AOC.</li>
        <li style={{ marginBottom: '0.5rem' }}>Subtract tax-free grants, scholarships, and 529 withdrawals used for the same costs.</li>
        <li style={{ marginBottom: '0.5rem' }}>
          Fill out{' '}
          <a href="https://www.irs.gov/forms-pubs/about-form-8863" {...ext} style={link}>Form 8863</a> and attach it to Form 1040. The nonrefundable part goes on Schedule 3 and the refundable part on Form 1040 itself.
        </li>
        <li style={{ marginBottom: '0.5rem' }}>Keep your records. The IRS reviews education credits closely.</li>
      </ol>

      {/* FAQ */}
      <h2 style={h2}>Frequently asked questions</h2>

      <h3 style={h3}>Can I claim both the American Opportunity and Lifetime Learning credits?</h3>
      <p style={p}>
        Not for the same student in the same year. You can claim the AOC for one student and the LLC for another on the same return. Remember that the LLC is capped at $2,000 per return no matter how many students it covers, while the AOC is $2,500 per student.
      </p>

      <h3 style={h3}>Can I get the American Opportunity Credit if I owe no tax?</h3>
      <p style={p}>
        Yes, up to $1,000 of it, because 40% is refundable. A student under 24 who is a full-time student and does not provide half of their own support through earned income generally cannot get the refundable part. The LLC never pays out more than the tax you owe.
      </p>

      <h3 style={h3}>What are the 2026 income limits for education credits?</h3>
      <p style={p}>
        Both credits phase out between $80,000 and $90,000 of MAGI for single and head of household filers, and between $160,000 and $180,000 for married couples filing jointly. Married filing separately cannot claim either credit. These limits are fixed in law and did not change for 2026.
      </p>

      <h3 style={h3}>Can I claim an education credit for job training or a single class?</h3>
      <p style={p}>
        Yes, through the Lifetime Learning Credit, as long as the class is at an eligible school and helps you get or improve job skills. You do not need to be working toward a degree. The AOC requires half-time enrollment in a degree or credential program.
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
          See Your Federal Tax Before Credits
        </p>
        <p style={{ fontSize: '0.9375rem', color: '#475569', marginBottom: '1rem', lineHeight: 1.6 }}>
          Enter your salary and state to see your federal income tax for 2026. If it is over $1,500, you can use the full American Opportunity Credit.
        </p>
        <a
          href="/"
          style={{
            display: 'inline-block',
            padding: '0.75rem 1.5rem',
            background: '#2563eb',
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
          <a href="https://www.irs.gov/credits-deductions/individuals/education-credits-aotc-and-llc" {...ext} style={{ color: '#2563eb' }}>IRS: Education Credits, AOTC and LLC</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/publications/p970" {...ext} style={{ color: '#2563eb' }}>IRS Publication 970, Tax Benefits for Education</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/tax-professionals/eitc-central/new-social-security-number-requirements-for-education-tax-credits" {...ext} style={{ color: '#2563eb' }}>IRS: New Social Security Number Requirements for Education Tax Credits</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/credits-deductions/individuals/qualified-education-expenses" {...ext} style={{ color: '#2563eb' }}>IRS: Qualified Education Expenses</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" {...ext} style={{ color: '#2563eb' }}>IRS Rev. Proc. 2025-32, 2026 inflation adjustments (section 4.29, education loan interest)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/pub/irs-pdf/fw4.pdf" {...ext} style={{ color: '#2563eb' }}>IRS Form W-4, Employee&rsquo;s Withholding Certificate (Step 3 Credits Worksheet)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/forms-pubs/about-form-8863" {...ext} style={{ color: '#2563eb' }}>IRS Form 8863, Education Credits</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/forms-pubs/about-form-1098-t" {...ext} style={{ color: '#2563eb' }}>IRS Form 1098-T, Tuition Statement</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/forms-pubs/about-form-1098-e" {...ext} style={{ color: '#2563eb' }}>IRS Form 1098-E, Student Loan Interest Statement</a>
        </li>
      </ul>

      <ArticleFooter current="education-tax-credits-2026" />
    </article>
  )
}
