import type { Metadata } from 'next'
import ArticleFooter from '@/components/ArticleFooter'
import ArticleMeta from '@/components/ArticleMeta'

export const metadata: Metadata = {
  title: { absolute: 'Tuition Reimbursement and Education Benefits: How the $5,250 Tax Break Works (2026)' },
  description:
    'Up to $5,250 of employer tuition or student loan help is tax-free in 2026. At $70,000 that saves you $1,557 vs. cash. See the math by salary and state.',
  alternates: { canonical: '/blog/tuition-reimbursement-taxes-2026' },
  keywords:
    'tuition reimbursement taxes 2026, employer education assistance, Section 127, is tuition reimbursement taxable, tuition reimbursement tax-free, employer tuition assistance, educational assistance program paycheck, employer student loan repayment tax-free',
  openGraph: {
    type: 'article',
    url: '/blog/tuition-reimbursement-taxes-2026',
    images: [{ url: '/og/blog/tuition-reimbursement-taxes-2026', width: 1200, height: 630 }],
    title: 'Tuition Reimbursement and Education Benefits: How the $5,250 Tax Break Works (2026)',
    description:
      'Up to $5,250 of employer tuition or student loan help is tax-free in 2026. See what it saves you at every salary, with the full paycheck math.',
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
const tdR = { ...td, textAlign: 'right', fontFamily: "'JetBrains Mono', monospace", color: '#1e293b' } as const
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
const rule = { borderTop: '1px solid #e2e8f0', marginTop: '0.5rem', paddingTop: '0.5rem' } as const

// Computed with this site's engine (calculateTakeHome), Texas, single filer, standard deduction.
// "Tax if paid as cash" = total taxes at salary + $5,250 minus total taxes at salary.
const salaryRows: [string, string, string, string, string, string][] = [
  ['$40,000', '12%', '$630.00', '$325.50', '$76.13', '$1,031.63'],
  ['$55,000', '12%', '$630.00', '$325.50', '$76.13', '$1,031.63'],
  ['$70,000', '22%', '$1,155.00', '$325.50', '$76.13', '$1,556.63'],
  ['$85,000', '22%', '$1,155.00', '$325.50', '$76.13', '$1,556.63'],
  ['$100,000', '22%', '$1,155.00', '$325.50', '$76.13', '$1,556.63'],
  ['$150,000', '24%', '$1,260.00', '$325.50', '$76.13', '$1,661.63'],
]

// Same engine, $70,000 salary, single filer. Last column: extra gross pay needed to take home $5,250.
const stateRows: [string, string, string, string, string][] = [
  ['Texas', '/texas', '$0.00', '$1,556.63', '$7,463'],
  ['Pennsylvania', '/pennsylvania', '$161.18', '$1,717.80', '$7,803'],
  ['Ohio', '/ohio', '$144.37', '$1,701.00', '$7,766'],
  ['North Carolina', '/north-carolina', '$209.47', '$1,766.10', '$7,911'],
  ['Colorado', '/colorado', '$231.00', '$1,787.63', '$7,961'],
  ['Illinois', '/illinois', '$259.88', '$1,816.50', '$8,028'],
  ['Georgia', '/georgia', '$272.48', '$1,829.10', '$8,057'],
  ['New York', '/new-york', '$307.13', '$1,863.75', '$8,140'],
  ['California', '/california', '$437.68', '$1,994.30', '$8,517'],
  ['Oregon', '/oregon', '$459.38', '$2,016.00', '$8,523'],
]

export default function TuitionReimbursementTaxes2026() {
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
          aria-label="Tuition reimbursement illustration showing the $5,250 tax-free employer education benefit under Section 127 and the $1,557 it saves at a $70,000 salary"
        >
          <rect width="600" height="200" rx="12" fill="#4f46e5" />
          <rect x="20" y="20" width="560" height="160" rx="8" fill="rgba(255,255,255,0.07)" />

          {/* Left: book */}
          <rect x="48" y="58" width="72" height="88" rx="5" fill="rgba(255,255,255,0.18)" />
          <rect x="48" y="58" width="9" height="88" rx="4" fill="rgba(255,255,255,0.32)" />
          <line x1="68" y1="82" x2="110" y2="82" stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
          <line x1="68" y1="95" x2="110" y2="95" stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
          <line x1="68" y1="108" x2="110" y2="108" stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
          <line x1="68" y1="121" x2="100" y2="121" stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
          <text x="84" y="47" textAnchor="middle" fontSize="11" fontWeight="600" fill="rgba(255,255,255,0.6)" fontFamily="sans-serif">TUITION + LOANS</text>

          {/* Arrow */}
          <line x1="143" y1="102" x2="193" y2="102" stroke="rgba(255,255,255,0.5)" strokeWidth="3" />
          <polygon points="193,94 208,102 193,110" fill="rgba(255,255,255,0.5)" />

          {/* Center */}
          <rect x="225" y="40" width="178" height="122" rx="10" fill="rgba(255,255,255,0.15)" />
          <text x="314" y="68" textAnchor="middle" fontSize="11" fontWeight="600" fill="rgba(255,255,255,0.75)" fontFamily="sans-serif">TAX-FREE IN 2026</text>
          <text x="314" y="108" textAnchor="middle" fontSize="38" fontWeight="700" fill="#ffffff" fontFamily="monospace">$5,250</text>
          <text x="314" y="130" textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.55)" fontFamily="sans-serif">IRC Section 127</text>
          <text x="314" y="150" textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.55)" fontFamily="sans-serif">No income tax, no FICA</text>

          {/* Right */}
          <rect x="424" y="52" width="146" height="96" rx="8" fill="rgba(255,255,255,0.12)" />
          <text x="497" y="78" textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.65)" fontFamily="sans-serif">saves you</text>
          <text x="497" y="112" textAnchor="middle" fontSize="30" fontWeight="700" fill="#86efac" fontFamily="monospace">$1,557</text>
          <text x="497" y="132" textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.55)" fontFamily="sans-serif">vs. cash at $70K</text>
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
        Tuition Reimbursement and Education Benefits: How the $5,250 Tax Break Works (2026)
      </h1>

      <ArticleMeta slug="tuition-reimbursement-taxes-2026" />

      {/* In short */}
      <div
        style={{
          background: '#eff6ff',
          border: '1px solid #bfdbfe',
          borderRadius: '12px',
          padding: '1.25rem 1.5rem',
          marginBottom: '2rem',
        }}
      >
        <p style={{ fontSize: '0.8125rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#2563eb', marginBottom: '0.5rem' }}>
          In short
        </p>
        <p style={{ fontSize: '1.0625rem', lineHeight: 1.7, color: '#1e293b', margin: 0 }}>
          In 2026 your employer can pay up to <strong>$5,250</strong> of your tuition or student loan payments, combined, with no federal income tax, Social Security, or Medicare on it. For a single filer earning $70,000, that is worth <strong>$1,556.63</strong> more than the same $5,250 paid as a raise, and up to about <strong>$2,016</strong> in a higher-tax state. Anything over $5,250 is taxed as ordinary wages unless the course counts as job-related training.
        </p>
      </div>

      <p style={p}>
        If your employer helps pay for school, part of that help never touches your taxable wages. This guide shows how the exclusion works in 2026, how it appears on your pay stub and W-2, and exactly what it is worth at your salary and in your state. Every dollar figure in the tables comes from this site&rsquo;s paycheck calculator for a single filer taking the standard deduction.
      </p>

      <h2 style={h2}>What is employer tuition reimbursement?</h2>

      <p style={p}>
        Employer tuition reimbursement, often run as an <strong>educational assistance program</strong>, is when your company pays for your education: tuition, fees, books, supplies, and required equipment. Employers do not have to offer it, but many do because it helps them hire and keep people. Common setups include:
      </p>

      <ul style={ul}>
        <li style={li}>A company pays for an employee&rsquo;s undergraduate or graduate degree</li>
        <li style={li}>A hospital covers tuition for nurses earning an advanced credential</li>
        <li style={li}>A tech employer pays for a certification course</li>
        <li style={li}>An employer reimburses you after you pass a course with a set grade</li>
        <li style={li}>An employer sends a monthly payment to your student loan servicer</li>
      </ul>

      <p style={p}>
        Section 127 of the Internal Revenue Code is what makes the first $5,250 tax-free for you. Your employer also skips its share of payroll tax on that amount, which is why the benefit costs them less than giving you the same money as salary.
      </p>

      <h2 style={h2}>Is tuition reimbursement taxable in 2026?</h2>

      <p style={p}>
        Not up to $5,250. The IRS says that for 2025 and 2026 you will not pay tax on the first $5,250 of educational assistance per calendar year, and that your employer must leave it out of Box 1 of your W-2 (
        <a href="https://www.irs.gov/newsroom/updates-to-frequently-asked-questions-about-educational-assistance-programs" {...ext} style={link}>IRS Fact Sheet FS-2026-10</a>
        ). Inside that limit you pay:
      </p>

      <ul style={ul}>
        <li style={li}>No federal income tax</li>
        <li style={li}>No Social Security tax (6.2%)</li>
        <li style={li}>No Medicare tax (1.45%)</li>
        <li style={li}>No state income tax in states that follow the federal exclusion</li>
      </ul>

      <p style={p}>
        The limit is per calendar year and unused room does not carry forward, according to the same fact sheet. The IRS also says the $5,250 will be adjusted for inflation for tax years beginning after 2026, so 2027 is the first year it can rise. Amounts above the limit are taxable wages unless another rule, such as the working condition fringe rule covered below, applies.
      </p>

      <h2 style={h2}>Does the $5,250 cover student loan payments too?</h2>

      <p style={p}>
        Yes, and that part is now permanent. Employer payments of principal or interest on your qualified education loan count as educational assistance. The 2026 edition of{' '}
        <a href="https://www.irs.gov/publications/p15b" {...ext} style={link}>IRS Publication 15-B</a> says P.L. 119-21 permanently extends the $5,250 exclusion to these loan payments made after 2025. Two rules trip people up:
      </p>

      <ul style={ul}>
        <li style={li}>
          <strong>One shared limit.</strong> Tuition and loan payments share the same $5,250. If your employer puts $2,000 toward your loan, only $3,250 of tuition help can be tax-free that year.
        </li>
        <li style={li}>
          <strong>Your own loan only.</strong> The loan must be one you took out for your own education. Payments on a spouse&rsquo;s or child&rsquo;s loan are taxable, per{' '}
          <a href="https://www.irs.gov/newsroom/updates-to-frequently-asked-questions-about-educational-assistance-programs" {...ext} style={link}>FS-2026-10</a>.
        </li>
      </ul>

      <p style={p}>
        For how loan payments you make yourself affect your budget, see{' '}
        <a href="/blog/student-loan-payments-and-your-paycheck" style={link}>how student loan payments affect your take-home pay</a>.
      </p>

      <h2 style={h2}>How does it show up on your paycheck and W-2?</h2>

      <p style={p}>
        <strong>Direct payment to the school or loan servicer.</strong> Your employer pays the bill. Nothing runs through your paycheck, and up to $5,250 never appears in your wages.
      </p>

      <p style={p}>
        <strong>Reimbursement through payroll.</strong> You pay first, then the money arrives on a paycheck. Up to the limit it should appear as a non-taxable addition, often labeled &ldquo;Tuition Reimb&rdquo; or &ldquo;Ed Assist.&rdquo; Your federal taxable wages, Social Security wages, and Medicare wages on that stub should not go up by that amount.
      </p>

      <p style={p}>
        Either way, amounts within $5,250 stay out of Box 1 of your W-2. If Box 1 is higher than your salary plus other taxable pay, ask payroll whether they taxed your tuition by mistake. Our{' '}
        <a href="/blog/pre-tax-vs-post-tax-deductions" style={link}>guide to pre-tax vs. post-tax deductions</a> explains how to read those wage lines.
      </p>

      <h2 style={h2}>How much does the tax-free benefit save you?</h2>

      <p style={p}>
        The fair comparison is the same $5,250 paid as extra salary. Here is the full math for a single filer in{' '}
        <a href="/texas" style={link}>Texas</a>, which has no state income tax, earning $70,000. All figures use the 2026 standard deduction of $16,100 and the 2026 brackets.
      </p>

      <div style={mono}>
        <strong>A. $5,250 paid as tax-free tuition</strong><br />
        Gross wages:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$70,000.00<br />
        Standard deduction:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&minus;$16,100.00<br />
        Taxable income:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$53,900.00<br />
        10% &times; $12,400&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;=&nbsp;&nbsp;$1,240.00<br />
        12% &times; $38,000&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;=&nbsp;&nbsp;$4,560.00<br />
        22% &times; $3,500&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;=&nbsp;&nbsp;&nbsp;&nbsp;$770.00<br />
        Federal income tax:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$6,570.00<br />
        Social Security 6.2% &times; $70,000&nbsp;= $4,340.00<br />
        Medicare 1.45% &times; $70,000&nbsp;&nbsp;&nbsp;&nbsp;= $1,015.00<br />
        Take-home pay:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$58,075.00<br />
        Plus tuition paid for you:&nbsp;+$5,250.00<br />
        <strong>Total value:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$63,325.00</strong>
        <div style={rule}>
          <strong>B. $5,250 paid as taxable cash</strong><br />
          Gross wages:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$75,250.00<br />
          Standard deduction:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&minus;$16,100.00<br />
          Taxable income:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$59,150.00<br />
          $1,240 + $4,560 + 22% &times; $8,750 ($1,925)<br />
          Federal income tax:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$7,725.00<br />
          Social Security 6.2% &times; $75,250&nbsp;= $4,665.50<br />
          Medicare 1.45% &times; $75,250&nbsp;&nbsp;&nbsp;&nbsp;= $1,091.13<br />
          <strong>Take-home pay:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$61,768.37</strong>
        </div>
        <div style={rule}>
          <strong>Difference: $63,325.00 &minus; $61,768.37 = $1,556.63</strong><br />
          ($1,155.00 federal + $325.50 Social Security + $76.13 Medicare)<br />
          Per biweekly paycheck: $1,556.63 &divide; 26 = $59.87
        </div>
      </div>

      <p style={p}>
        The savings depend on your federal bracket, so they jump at bracket edges. This table runs the same comparison at six salaries in Texas:
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '0.75rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Salary</th>
              <th style={thR}>Federal bracket</th>
              <th style={thR}>Federal tax</th>
              <th style={thR}>Social Security</th>
              <th style={thR}>Medicare</th>
              <th style={{ ...thR, color: '#059669' }}>You save</th>
            </tr>
          </thead>
          <tbody>
            {salaryRows.map(([s, b, f, ss, m, t], i) => (
              <tr key={s} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>{s}</td>
                <td style={tdR}>{b}</td>
                <td style={tdR}>{f}</td>
                <td style={tdR}>{ss}</td>
                <td style={tdR}>{m}</td>
                <td style={{ ...tdR, color: '#059669', fontWeight: 600 }}>{t}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        Tax you would owe on $5,250 paid as salary instead of tax-free assistance. Single filer, standard deduction, Texas (no state income tax). Computed with this site&rsquo;s paycheck calculator.
      </p>

      <p style={p}>
        The FICA part never changes below the Social Security wage base: $401.63 on every $5,250. What moves is the income tax. A $40,000 earner sits in the 12% bracket and saves $1,031.63. A $150,000 earner is in the 24% bracket and saves $1,661.63.
      </p>

      <h2 style={h2}>How much is it worth in your state?</h2>

      <p style={p}>
        If your state follows the federal exclusion, you also skip state income tax on the $5,250. The last column answers a practical question: how big a raise would you need to bring home the same $5,250 after every tax? That is the real cash value of the benefit.
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '0.75rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>State ($70,000 salary)</th>
              <th style={thR}>State tax saved</th>
              <th style={thR}>Total tax saved</th>
              <th style={thR}>Raise needed to net $5,250</th>
            </tr>
          </thead>
          <tbody>
            {stateRows.map(([name, href, st, tot, raise], i) => (
              <tr key={name} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>
                  <a href={href} style={link}>{name}</a>
                </td>
                <td style={tdR}>{st}</td>
                <td style={{ ...tdR, color: '#059669', fontWeight: 600 }}>{tot}</td>
                <td style={tdR}>{raise}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        Single filer, standard deduction, $70,000 base salary, computed with this site&rsquo;s paycheck calculator. Assumes the state excludes the benefit the same way federal law does. Confirm with your state revenue department or payroll team.
      </p>

      <p style={p}>
        In <a href="/oregon" style={link}>Oregon</a> or <a href="/california" style={link}>California</a>, your employer would have to raise your pay by about $8,500 to match what $5,250 of tax-free tuition does for you. That gap is a useful number to bring to a job offer negotiation. A company offering $5,250 a year in education help is offering something worth roughly $7,500 to $8,500 in salary, if you will actually use it.
      </p>

      <h2 style={h2}>What happens when reimbursement goes over $5,250?</h2>

      <p style={p}>
        The excess is added to your wages. Payroll often withholds federal tax on it at the 22% supplemental rate, the same flat rate used for{' '}
        <a href="/blog/how-bonuses-are-taxed" style={link}>bonuses</a>, which{' '}
        <a href="https://www.irs.gov/publications/p15" {...ext} style={link}>IRS Publication 15 (2026)</a> confirms. Social Security and Medicare apply too.
      </p>

      <div style={mono}>
        Total reimbursement:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$7,000.00<br />
        Tax-free (Section 127):&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$5,250.00<br />
        Taxable excess:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$1,750.00<br />
        Federal withholding 22%:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$385.00<br />
        Social Security 6.2%:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$108.50<br />
        Medicare 1.45%:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$25.38<br />
        <strong>Tax on the excess:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$518.88</strong><br />
        Net value to you: $7,000 &minus; $518.88 = <strong>$6,481.12</strong>
      </div>

      <p style={p}>
        At a $70,000 salary in Texas the 22% withholding matches your actual bracket, so the $518.88 is also your final tax on the excess. At $40,000 your real federal rate is 12%, so you would get some of that withholding back at tax time.
      </p>

      <h3 style={h3}>The costly mistake: bunching two years of courses into one</h3>

      <p style={p}>
        Because the limit resets every January 1 and does not carry over, timing matters. Say your program costs $10,500 over two semesters. If both are reimbursed in the same calendar year, $5,250 is taxable. At $70,000 in Texas that costs you <strong>$1,556.63</strong>, and in California <strong>$1,994.30</strong>. If one semester is paid in December and the next in January, both are tax-free. Ask HR whether reimbursement is dated by when the class ends, when you submit grades, or when payroll pays it, then plan around that date.
      </p>

      <h2 style={h2}>Which courses and expenses qualify?</h2>

      <p style={p}>A qualifying Section 127 program can cover:</p>

      <ul style={ul}>
        <li style={li}>Tuition and fees at colleges, universities, and trade schools</li>
        <li style={li}>Books, supplies, and equipment required for the course</li>
        <li style={li}>Undergraduate and graduate courses</li>
        <li style={li}>Courses that are not related to your current job</li>
        <li style={li}>Payments on your own qualified student loans</li>
      </ul>

      <p style={p}>It does not cover, per IRS Publication 15-B:</p>

      <ul style={ul}>
        <li style={li}>Meals, lodging, or transportation</li>
        <li style={li}>Tools or supplies you keep after the course, other than textbooks</li>
        <li style={li}>Courses involving sports, games, or hobbies, unless they relate to the business or are required for a degree</li>
      </ul>

      <h3 style={h3}>The exception with no dollar cap</h3>

      <p style={p}>
        Job-related education can be tax-free in any amount as a <strong>working condition fringe benefit</strong>. The IRS says that if the benefit qualifies, it is excluded from your income &ldquo;regardless of amount&rdquo; (
        <a href="https://www.irs.gov/newsroom/updates-to-frequently-asked-questions-about-educational-assistance-programs" {...ext} style={link}>FS-2026-10</a>
        ). The test is whether you could have deducted the cost as a work expense if you had paid it yourself. In general that means the course maintains or improves skills your current job requires, and does not qualify you for a new line of work. A nurse taking a required continuing education course is a typical example. A nurse paying for law school is not. See{' '}
        <a href="https://www.irs.gov/publications/p970" {...ext} style={link}>IRS Publication 970</a> for the details.
      </p>

      <h2 style={h2}>How does it compare to other tax-free workplace benefits?</h2>

      <div style={{ overflowX: 'auto', marginBottom: '0.75rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Benefit</th>
              <th style={thR}>2026 limit</th>
              <th style={th}>Cuts income tax?</th>
              <th style={th}>Cuts FICA?</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Educational assistance (Section 127)', '$5,250', 'Yes', 'Yes'],
              ['Traditional 401(k)', '$24,500', 'Yes', 'No'],
              ['HSA, self-only coverage', '$4,400', 'Yes', 'Yes, via payroll'],
              ['Dependent care FSA', '$7,500', 'Yes', 'Yes'],
            ].map(([b, l, inc, fica], i) => (
              <tr key={b} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>{b}</td>
                <td style={tdR}>{l}</td>
                <td style={{ ...td, color: '#059669', fontWeight: 600 }}>{inc}</td>
                <td style={{ ...td, color: fica === 'No' ? '#dc2626' : '#059669', fontWeight: 600 }}>{fica}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        401(k): <a href="https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" {...ext} style={{ color: '#2563eb' }}>IRS newsroom, 2026 limits</a>. HSA: <a href="https://www.irs.gov/pub/irs-drop/rp-25-19.pdf" {...ext} style={{ color: '#2563eb' }}>Rev. Proc. 2025-19</a>. Dependent care: <a href="https://www.irs.gov/publications/p15b" {...ext} style={{ color: '#2563eb' }}>Publication 15-B (2026)</a>, $3,750 if married filing separately.
      </p>

      <p style={p}>
        A traditional 401(k) lowers income tax but you still pay Social Security and Medicare on it. Educational assistance skips both, so dollar for dollar it is one of the most efficient benefits on a pay stub. The dependent care limit rose to $7,500 for 2026, which our{' '}
        <a href="/blog/dependent-care-fsa-childcare-taxes" style={link}>dependent care FSA guide</a> covers.
      </p>

      <h2 style={h2}>Does your employer need a written plan?</h2>

      <p style={p}>
        Yes. Publication 15-B lists the conditions. The plan must be written and must not favor highly compensated employees. No more than 5% of the benefits paid in a year can go to owners of more than 5% of the company, or their spouses or dependents. Eligible employees must get reasonable notice of the plan, and the program cannot let you choose cash instead of the education help. If your employer pays tuition without a qualifying plan, even amounts under $5,250 can be taxable unless they pass the working condition test.
      </p>

      <h2 style={h2}>Can you also claim education tax credits?</h2>

      <p style={p}>
        Not on the same dollars. You must subtract tax-free employer help from your qualified expenses before you figure the American Opportunity or Lifetime Learning credit. If tuition is $8,000 and your employer pays $5,250 tax-free, only the remaining $2,750 can count toward a credit. Under{' '}
        <a href="https://www.irs.gov/publications/p970" {...ext} style={link}>Publication 970</a>, the American Opportunity credit is 100% of the first $2,000 of expenses plus 25% of the next $2,000, so $2,750 of expenses could still produce a $2,187.50 credit if you qualify. Our{' '}
        <a href="/blog/education-tax-credits-2026" style={link}>education tax credits guide</a> has the income limits.
      </p>

      <h2 style={h2}>How to get the most from your education benefit</h2>

      <ol style={{ ...ul, paddingLeft: '1.5rem' }}>
        <li style={{ marginBottom: '0.75rem' }}>
          <strong>Use the full $5,250 every year.</strong> Unused room is gone on December 31. At $70,000 that is $1,556.63 or more of tax savings lost.
        </li>
        <li style={{ marginBottom: '0.75rem' }}>
          <strong>Split costs across calendar years.</strong> If a program runs over $5,250 a year, time enrollment or reimbursement so each year stays under the limit.
        </li>
        <li style={{ marginBottom: '0.75rem' }}>
          <strong>Ask about loan repayment.</strong> If you are done with school but still have loans, ask whether the plan covers loan payments. It counts toward the same $5,250.
        </li>
        <li style={{ marginBottom: '0.75rem' }}>
          <strong>Ask whether a course qualifies as job-related.</strong> If it does, the cap may not apply to it.
        </li>
        <li style={{ marginBottom: '0.75rem' }}>
          <strong>Check your W-2 in January.</strong> Box 1 should not include tax-free assistance. If it does, ask payroll for a corrected W-2c before you file.
        </li>
        <li style={{ marginBottom: '0.75rem' }}>
          <strong>Read the clawback terms.</strong> Many plans require repayment if you leave within a year or two. That is a contract term set by your employer, not a tax rule, so know it before you enroll.
        </li>
      </ol>

      <h2 style={h2}>Frequently asked questions</h2>

      <h3 style={h3}>Is tuition reimbursement reported on my W-2?</h3>
      <p style={p}>
        Amounts up to $5,250 from a qualifying plan are not included in Box 1 wages. Anything above that, unless it is a working condition fringe benefit, is included in Box 1 along with Social Security and Medicare wages.
      </p>

      <h3 style={h3}>Will the $5,250 limit go up?</h3>
      <p style={p}>
        It stays $5,250 for 2026. The IRS says the limit is adjusted for inflation for tax years beginning after 2026, so the first change can come in 2027. The IRS will announce the new figure in its annual inflation adjustments.
      </p>

      <h3 style={h3}>Can my employer pay my child&rsquo;s student loans tax-free?</h3>
      <p style={p}>
        No. The loan must be one you took out for your own education. Payments on a spouse&rsquo;s or dependent&rsquo;s loan are taxable wages to you, and payroll should withhold on them like any other pay.
      </p>

      <h3 style={h3}>If I have two jobs, do I get $5,250 from each?</h3>
      <p style={p}>
        The IRS describes the exclusion as up to $5,250 for each employee per calendar year and does not say it multiplies with multiple employers. If two employers each pay you education benefits in the same year, talk to a tax professional before you assume both are fully tax-free.
      </p>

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
          See Your Take-Home Pay After All Deductions
        </p>
        <p style={{ fontSize: '0.9375rem', color: '#475569', marginBottom: '1rem', lineHeight: 1.6 }}>
          Enter your salary and state to see how much goes to federal tax, FICA, and state tax, and what you actually take home.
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

      <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#1e293b', marginTop: '2rem', marginBottom: '0.75rem' }}>
        Sources
      </h3>
      <ul style={{ fontSize: '0.875rem', lineHeight: 1.75, color: '#475569', paddingLeft: '1.5rem', marginBottom: '2rem' }}>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/newsroom/updates-to-frequently-asked-questions-about-educational-assistance-programs" {...ext} style={{ color: '#2563eb' }}>IRS Fact Sheet FS-2026-10: Updates to frequently asked questions about educational assistance programs</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/newsroom/irs-updates-frequently-asked-questions-about-section-127-educational-assistance-programs" {...ext} style={{ color: '#2563eb' }}>IRS newsroom IR-2026-55: IRS updates FAQs about Section 127 educational assistance programs</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/publications/p15b" {...ext} style={{ color: '#2563eb' }}>IRS Publication 15-B (2026): Employer&rsquo;s Tax Guide to Fringe Benefits</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/publications/p15" {...ext} style={{ color: '#2563eb' }}>IRS Publication 15 (2026): Employer&rsquo;s Tax Guide (supplemental wage withholding)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/publications/p970" {...ext} style={{ color: '#2563eb' }}>IRS Publication 970: Tax Benefits for Education</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/pub/irs-drop/rp-25-19.pdf" {...ext} style={{ color: '#2563eb' }}>IRS Rev. Proc. 2025-19: 2026 HSA limits</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" {...ext} style={{ color: '#2563eb' }}>IRS newsroom: 401(k) limit increases to $24,500 for 2026</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" {...ext} style={{ color: '#2563eb' }}>IRS Rev. Proc. 2025-32: 2026 tax brackets and standard deduction</a>
        </li>
      </ul>

      <ArticleFooter current="tuition-reimbursement-taxes-2026" />
    </article>
  )
}
