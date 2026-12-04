import type { Metadata } from 'next'
import ArticleFooter from '@/components/ArticleFooter'
import ArticleMeta from '@/components/ArticleMeta'

export const metadata: Metadata = {
  title: { absolute: 'The Social Security Wage Base: What Happens When You Hit the $184,500 Cap in 2026' },
  description:
    'Social Security tax stops once your 2026 wages pass $184,500. At $250,000 that adds $4,061 to your last paychecks. See when the cap hits at your salary.',
  alternates: { canonical: '/blog/social-security-wage-base-2026' },
  keywords:
    'Social Security wage base 2026, Social Security tax cap, when does Social Security tax stop, OASDI wage limit, paycheck bigger end of year, Social Security cap 2026, Social Security wage base 2027, excess Social Security tax two jobs',
  openGraph: {
    type: 'article',
    url: '/blog/social-security-wage-base-2026',
    images: [{ url: '/og/blog/social-security-wage-base-2026', width: 1200, height: 630 }],
    title: 'The Social Security Wage Base: What Happens When You Hit the $184,500 Cap in 2026',
    description:
      'Social Security tax stops once your 2026 wages pass $184,500. See the exact paycheck when it stops at your salary and how much bigger it gets.',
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
  fontSize: '0.9rem',
  color: '#1e293b',
  lineHeight: 1.9,
} as const
const rule = { borderTop: '1px solid #e2e8f0', marginTop: '0.5rem', paddingTop: '0.5rem' } as const

// SSA contribution and benefit base. 2022-2026 from ssa.gov/oact/cola/cbb.html,
// 2027 from the SSA Federal Register notice "Cost-of-Living Increase and Other Determinations for 2027".
const baseRows: [string, string, string][] = [
  ['2022', '$147,000', ''],
  ['2023', '$160,200', '+$13,200'],
  ['2024', '$168,600', '+$8,400'],
  ['2025', '$176,100', '+$7,500'],
  ['2026', '$184,500', '+$8,400'],
  ['2027', '$192,300', '+$7,800'],
]

// Computed with the 2026 wage base ($184,500) and 6.2% rate from src/data/states.ts.
// Biweekly pay, 26 checks, first payday Friday January 9, 2026, no pre-tax Section 125 deductions.
// [salary, gross per check, SS per normal check, check that crosses the cap, payday, full SS-free checks, year-end bump]
const capRows: [string, string, string, string, string, string, string][] = [
  ['$190,000', '$7,307.69', '$453.08', '26', 'Dec 25', '0', '$341.00'],
  ['$200,000', '$7,692.31', '$476.92', '24', 'Nov 27', '2', '$961.00'],
  ['$225,000', '$8,653.85', '$536.54', '22', 'Oct 30', '4', '$2,511.00'],
  ['$250,000', '$9,615.38', '$596.15', '20', 'Oct 2', '6', '$4,061.00'],
  ['$300,000', '$11,538.46', '$715.38', '16', 'Aug 7', '10', '$7,161.00'],
  ['$350,000', '$13,461.54', '$834.62', '14', 'Jul 10', '12', '$10,261.00'],
  ['$400,000', '$15,384.62', '$953.85', '12', 'Jun 12', '14', '$13,361.00'],
  ['$500,000', '$19,230.77', '$1,192.31', '10', 'May 15', '16', '$19,561.00'],
]

// From this site's calculator (calculateTakeHome), single filer, standard deduction, 2026, no pre-tax deductions.
// [salary, Social Security, SS as % of pay, Medicare incl. Additional Medicare, Texas, California, New York take-home]
const takeHomeRows: [string, string, string, string, string, string, string][] = [
  ['$150,000', '$9,300', '6.20%', '$2,175', '$113,791', '$103,703', '$105,452'],
  ['$184,500', '$11,439', '6.20%', '$2,675', '$137,372', '$124,076', '$126,877'],
  ['$200,000', '$11,439', '5.72%', '$2,900', '$148,927', '$134,189', '$137,463'],
  ['$250,000', '$11,439', '4.58%', '$4,075', '$183,182', '$163,794', '$168,434'],
  ['$300,000', '$11,439', '3.81%', '$5,250', '$215,177', '$191,139', '$197,003'],
  ['$400,000', '$11,439', '2.86%', '$7,600', '$277,827', '$244,036', '$252,803'],
]

export default function SocialSecurityWageBase2026() {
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
          aria-label="Progress bar of year-to-date wages filling toward the 2026 Social Security wage base of $184,500"
        >
          <rect width="600" height="200" rx="12" fill="#2563eb" />
          <rect x="20" y="20" width="560" height="160" rx="8" fill="rgba(255,255,255,0.08)" />
          <text x="300" y="52" textAnchor="middle" fontSize="13" fontWeight="600" fill="rgba(255,255,255,0.75)" fontFamily="sans-serif">
            2026 SOCIAL SECURITY WAGE BASE
          </text>
          <rect x="40" y="62" width="520" height="28" rx="6" fill="rgba(255,255,255,0.15)" />
          <rect x="40" y="62" width="406" height="28" rx="6" fill="rgba(255,255,255,0.55)" />
          <line x1="560" y1="55" x2="560" y2="100" stroke="rgba(255,255,255,0.9)" strokeWidth="2" strokeDasharray="4 2" />
          <text x="40" y="108" textAnchor="start" fontSize="10" fill="rgba(255,255,255,0.6)" fontFamily="sans-serif">$0 YTD</text>
          <text x="560" y="108" textAnchor="end" fontSize="10" fill="rgba(255,255,255,0.8)" fontFamily="sans-serif">CAP $184,500</text>
          <rect x="40" y="122" width="240" height="44" rx="6" fill="rgba(255,255,255,0.12)" />
          <text x="160" y="140" textAnchor="middle" fontSize="11" fontWeight="600" fill="#fff" fontFamily="sans-serif">Below the cap</text>
          <text x="160" y="157" textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.75)" fontFamily="sans-serif">6.2% Social Security withheld</text>
          <rect x="320" y="122" width="240" height="44" rx="6" fill="rgba(255,255,255,0.22)" />
          <text x="440" y="140" textAnchor="middle" fontSize="11" fontWeight="600" fill="#fff" fontFamily="sans-serif">Above the cap</text>
          <text x="440" y="157" textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.75)" fontFamily="sans-serif">0% Social Security, bigger checks</text>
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
        The Social Security Wage Base: What Happens When You Hit the $184,500 Cap in 2026
      </h1>

      <ArticleMeta slug="social-security-wage-base-2026" />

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
          In 2026 you pay 6.2% Social Security tax on the first <strong>$184,500</strong> of wages from each employer, then it stops for the rest of the year. The most any employee pays is <strong>$11,439</strong>. Your year-end bump equals 6.2% of everything you earn above $184,500: <strong>$961</strong> at $200,000, <strong>$4,061</strong> at $250,000, and <strong>$7,161</strong> at $300,000. The cap rises to $192,300 in 2027, and the deduction comes back with your first January paycheck.
        </p>
      </div>

      <p style={p}>
        If you earn more than $184,500, one line on your pay stub goes to zero sometime in the second half of the year. Your gross pay stays the same, but your deposit jumps. That is the <strong>Social Security wage base</strong>, and this guide shows exactly which paycheck it hits at your salary, how big the jump is, and the three situations where it works differently than people expect: two jobs, a big bonus, and pre-tax health premiums.
      </p>

      <p style={p}>
        The take-home figures below come from this site&rsquo;s own paycheck calculator for a single filer taking the standard deduction. The paycheck-timing figures use the 2026 wage base from the{' '}
        <a href="https://www.ssa.gov/oact/cola/cbb.html" {...ext} style={link}>Social Security Administration</a> and the 6.2% employee rate in{' '}
        <a href="https://www.irs.gov/taxtopics/tc751" {...ext} style={link}>IRS Topic 751</a>.
      </p>

      <h2 style={h2}>What is the Social Security wage base for 2026?</h2>

      <p style={p}>
        The wage base (the Social Security Administration calls it the &ldquo;contribution and benefit base&rdquo;) is the most wages that Social Security tax applies to in one calendar year. For 2026 it is <strong>$184,500</strong>, according to the{' '}
        <a href="https://www.ssa.gov/oact/cola/cbb.html" {...ext} style={link}>SSA contribution and benefit base page</a>. You pay 6.2% on every dollar up to that line and nothing above it. Your employer pays a matching 6.2% on the same wages, and its share stops at the same point.
      </p>

      <div style={mono}>
        Maximum employee Social Security tax, 2026
        <br />
        $184,500 &times; 6.2% = <strong>$11,439.00</strong>
      </div>

      <p style={p}>
        Medicare is different. The 1.45% Medicare tax has no wage base, so it runs on every dollar all year. Once your wages from one employer pass $200,000, your employer must also withhold an extra 0.9% Additional Medicare Tax, whatever your filing status, per{' '}
        <a href="https://www.irs.gov/taxtopics/tc560" {...ext} style={link}>IRS Topic 560</a>. So at high incomes, one payroll tax switches off while another gets bigger.
      </p>

      <p style={p}>
        The base rises most years with average national wages. That is why a salary that cleared the cap a few years ago may not clear it now.
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Year</th>
              <th style={thR}>Wage base</th>
              <th style={thR}>Change</th>
              <th style={thR}>Max employee tax (6.2%)</th>
            </tr>
          </thead>
          <tbody>
            {baseRows.map(([year, base, change], i) => {
              const max = (Number(base.replace(/[$,]/g, '')) * 0.062).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
              const bold = year === '2026'
              return (
                <tr key={year} style={{ background: bold ? '#eff6ff' : i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                  <td style={{ ...td, fontWeight: bold ? 700 : 400, color: bold ? '#1e293b' : '#475569' }}>{year}</td>
                  <td style={{ ...tdR, fontWeight: bold ? 700 : 400 }}>{base}</td>
                  <td style={{ ...tdR, color: '#059669' }}>{change || 'n/a'}</td>
                  <td style={tdR}>${max}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <p style={note}>
        Sources: 2022 to 2026 from the{' '}
        <a href="https://www.ssa.gov/oact/cola/cbb.html" {...ext} style={{ color: '#2563eb' }}>SSA contribution and benefit base history</a>. 2027 from the SSA notice{' '}
        <a href="https://public-inspection.federalregister.gov/2026-21796.pdf" {...ext} style={{ color: '#2563eb' }}>Cost-of-Living Increase and Other Determinations for 2027</a> (Federal Register).
      </p>

      <h2 style={h2}>When does Social Security tax stop in 2026 at your salary?</h2>

      <p style={p}>
        Payroll software keeps a running year-to-date (YTD) total of your Social Security wages. On the paycheck where that total crosses $184,500, it withholds 6.2% only on the part below the line. Every check after that has no Social Security tax at all.
      </p>

      <p style={p}>
        The table below assumes biweekly pay with the first payday on Friday, January 9, 2026, so there are 26 checks. If your first payday was a week earlier or later, shift the date by that week.
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Salary</th>
              <th style={thR}>Gross per check</th>
              <th style={thR}>Social Security per check</th>
              <th style={thR}>Cap reached on check #</th>
              <th style={th}>Payday</th>
              <th style={thR}>Checks with $0 SS</th>
              <th style={thR}>Year-end bump</th>
            </tr>
          </thead>
          <tbody>
            {capRows.map(([salary, gross, ss, check, date, free, bump], i) => (
              <tr key={salary} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={{ ...td, fontWeight: 600, color: '#1e293b' }}>{salary}</td>
                <td style={tdR}>{gross}</td>
                <td style={{ ...tdR, color: '#dc2626' }}>{ss}</td>
                <td style={{ ...tdR, color: '#2563eb', fontWeight: 700 }}>{check}</td>
                <td style={td}>{date}</td>
                <td style={tdR}>{free}</td>
                <td style={{ ...tdR, color: '#059669', fontWeight: 700 }}>{bump}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        Computed from the 2026 wage base and 6.2% rate. &ldquo;Year-end bump&rdquo; is the Social Security you do not pay on the partial check plus the checks after it. It always equals 6.2% of your salary above $184,500.
      </p>

      <p style={p}>
        That last column gives you a shortcut you can use at any salary: <strong>subtract $184,500 from your annual wages and multiply by 6.2%</strong>. That is how much more you take home in the final part of the year than you would if the deduction never stopped. At $275,000 it is $90,500 &times; 6.2% = $5,611.
      </p>

      <p style={p}>
        Paid twice a month or monthly? The total bump is the same, because it only depends on your salary. What changes is how it is spread out. At $250,000 paid semimonthly, the cap hits on check 18 of 24 and the last six checks are each $645.83 larger. Paid monthly, it hits on the September check, and the October, November, and December checks are each $1,291.67 larger.
      </p>

      <h2 style={h2}>Worked example: $250,000 in Texas, paid every two weeks</h2>

      <p style={p}>
        Here is every step for a single filer in{' '}
        <a href="/texas" style={link}>Texas</a>, where there is no state income tax, so the only lines that move are Social Security and Medicare. Federal income tax withholding does not change when you hit the cap, because Social Security tax is not deducted before income tax is figured.
      </p>

      <div style={mono}>
        <strong>Step 1. Gross pay per check</strong>
        <br />
        $250,000 &divide; 26 = $9,615.38
        <div style={rule} />
        <strong>Step 2. FICA on a normal check (checks 1 to 19)</strong>
        <br />
        Social Security: $9,615.38 &times; 6.2% = $596.15
        <br />
        Medicare: $9,615.38 &times; 1.45% = $139.42
        <br />
        FICA per check = <strong>$735.57</strong>
        <div style={rule} />
        <strong>Step 3. The check that crosses the cap (check 20, Oct 2)</strong>
        <br />
        YTD after check 19: 19 &times; $9,615.38 = $182,692.31
        <br />
        Room left under the cap: $184,500 &minus; $182,692.31 = $1,807.69
        <br />
        Social Security on check 20: $1,807.69 &times; 6.2% = $112.08
        <div style={rule} />
        <strong>Step 4. Additional Medicare starts (check 21, Oct 16)</strong>
        <br />
        YTD after check 20: $192,307.69, after check 21: $201,923.08
        <br />
        Extra 0.9% on $1,923.08 above $200,000 = $17.31
        <div style={rule} />
        <strong>Step 5. Checks 22 to 26</strong>
        <br />
        Social Security: $0.00
        <br />
        Medicare: $139.42 + ($9,615.38 &times; 0.9% = $86.54) = $225.96
        <br />
        Net pay rises by $735.57 &minus; $225.96 = <strong>$509.61 per check</strong>
        <div style={rule} />
        <strong>Step 6. Year check</strong>
        <br />
        Social Security: 19 &times; $596.15 + $112.08 = <strong>$11,439.00</strong> (the 2026 maximum)
        <br />
        Additional Medicare: $17.31 + 5 &times; $86.54 = $450.00 (0.9% of $50,000)
      </div>

      <p style={p}>
        So this worker sees a check that is $509.61 larger from late October to Christmas. Over the full year the engine puts take-home at <strong>$183,182</strong> in Texas. That annual figure already includes the cap, because it charges Social Security only on the first $184,500.
      </p>

      <h2 style={h2}>How much does the cap change your take-home pay for the year?</h2>

      <p style={p}>
        Because Social Security is a fixed $11,439 above the cap, it shrinks as a share of your pay as you earn more. Medicare keeps growing. The table shows both, plus full-year take-home in{' '}
        <a href="/texas" style={link}>Texas</a>,{' '}
        <a href="/california" style={link}>California</a>, and{' '}
        <a href="/new-york" style={link}>New York</a>.
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Salary</th>
              <th style={thR}>Social Security</th>
              <th style={thR}>SS as % of pay</th>
              <th style={thR}>Medicare</th>
              <th style={thR}>Texas</th>
              <th style={thR}>California</th>
              <th style={thR}>New York</th>
            </tr>
          </thead>
          <tbody>
            {takeHomeRows.map(([salary, ss, pct, med, tx, ca, ny], i) => (
              <tr key={salary} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={{ ...td, fontWeight: 600, color: '#1e293b' }}>{salary}</td>
                <td style={{ ...tdR, color: '#dc2626' }}>{ss}</td>
                <td style={tdR}>{pct}</td>
                <td style={tdR}>{med}</td>
                <td style={{ ...tdR, color: '#059669', fontWeight: 600 }}>{tx}</td>
                <td style={{ ...tdR, color: '#059669', fontWeight: 600 }}>{ca}</td>
                <td style={{ ...tdR, color: '#059669', fontWeight: 600 }}>{ny}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        From this site&rsquo;s calculator: single filer, standard deduction, 2026 tables, no pre-tax deductions. Medicare includes the 0.9% Additional Medicare Tax above $200,000. Take-home is after federal income tax, state income tax, Social Security, and Medicare.
      </p>

      <p style={p}>
        The cap matters more than state choice for some people. Going from $200,000 to $250,000 adds $50,000 of wages but zero Social Security tax. Federal income tax on that slice is taxed at 24% and 32%, Medicare at 2.35%, and California adds its own bite, which is why California take-home rises by about $29,600 on that $50,000 while Texas rises by about $34,300.
      </p>

      <h2 style={h2}>What if you have two jobs or changed jobs this year?</h2>

      <p style={p}>
        Each employer applies the $184,500 cap on its own. A new employer does not know what your old one paid you, so it starts your YTD count at zero. If your combined wages pass the cap, too much Social Security tax comes out of your pay.
      </p>

      <div style={mono}>
        Job A wages: $120,000 &times; 6.2% = $7,440.00
        <br />
        Job B wages: $90,000 &times; 6.2% = $5,580.00
        <br />
        Total withheld = $13,020.00
        <br />
        2026 maximum = $11,439.00
        <div style={rule} />
        Excess you get back = <strong>$1,581.00</strong>
      </div>

      <p style={p}>
        You do not lose that money. When you have more than one employer and your total wages are over the wage base, you claim the excess as a credit on your federal income tax return, per{' '}
        <a href="https://www.irs.gov/taxtopics/tc608" {...ext} style={link}>IRS Topic 608</a>. If you are married filing jointly, each spouse figures it separately, so you cannot combine your wages with your spouse&rsquo;s to reach the cap. If a single employer took too much, the IRS says the employer should fix it, and if it does not you can file Form 843 with your W-2s.
      </p>

      <p style={p}>
        The mistake to avoid: people who switch jobs in the fall often forget to look at Box 4 on both W-2s. Missing the credit in the example above costs $1,581. For more on how two paychecks interact, see our guide to{' '}
        <a href="/blog/two-jobs-tax-withholding" style={link}>tax withholding with two jobs</a>.
      </p>

      <h2 style={h2}>Do bonuses, 401(k) contributions, and health premiums count toward the cap?</h2>

      <h3 style={h3}>Bonuses count, and they move the date</h3>
      <p style={p}>
        A bonus is Social Security wages, so it pushes your YTD total up early. Take a $200,000 salary with a $30,000 bonus on the March 20 paycheck. Without the bonus, the cap hits on check 24 in late November. With it, the cap hits on check 21 (October 16), and five checks are Social Security free. Here is the part most people miss: at this pay level you pay the $11,439 maximum either way, so <strong>over the full year the bonus adds no Social Security tax at all</strong>. The $1,860 taken from the bonus check is simply money that would have come out of your autumn paychecks instead. Our guide on{' '}
        <a href="/blog/how-bonuses-are-taxed" style={link}>how bonuses are taxed</a> covers the federal withholding side.
      </p>

      <h3 style={h3}>401(k) deferrals still count</h3>
      <p style={p}>
        Traditional 401(k) contributions lower your income tax, but they are still wages for Social Security and Medicare, per{' '}
        <a href="https://www.irs.gov/taxtopics/tc424" {...ext} style={link}>IRS Topic 424</a>. So a 401(k) does not delay the cap. In our calculator, a $190,000 earner in Texas who saves 10% still pays the full $11,439. See{' '}
        <a href="/blog/how-401k-contributions-affect-your-paycheck" style={link}>how 401(k) contributions affect your paycheck</a>.
      </p>

      <h3 style={h3}>Pre-tax health premiums do not count</h3>
      <p style={p}>
        Health, dental, and vision premiums you pay through a Section 125 cafeteria plan are generally excluded from Social Security wages, per{' '}
        <a href="https://www.irs.gov/publications/p15b" {...ext} style={link}>IRS Publication 15-B</a>. That can keep you just under the cap. In our calculator, a $190,000 earner with $6,000 of pre-tax premiums has $184,000 of Social Security wages and pays $11,408, so the deduction never quite switches off. This is why your W-2 Box 3 can be lower than Box 1 plus your 401(k) deferrals.
      </p>

      <h2 style={h2}>Why did my paycheck get bigger in the fall, and will it shrink in January?</h2>

      <p style={p}>
        If your deposit jumped by several hundred dollars with no raise, check the Social Security line on your stub. If it reads $0.00 and the YTD column shows $11,439.00, you hit the cap. Our{' '}
        <a href="/blog/how-to-read-your-pay-stub" style={link}>pay stub guide</a> shows where those columns are.
      </p>

      <p style={p}>
        Yes, it will shrink. On January 1 your YTD total resets to zero and the full 6.2% comes back with your first paycheck of 2027. The Additional Medicare Tax also resets, so for the $250,000 Texas worker above, the first January check is about $509.61 smaller than the December one. Plan for that drop before you commit the extra money to a new monthly bill.
      </p>

      <p style={p}>
        In 2027 the cap rises to <strong>$192,300</strong>, so the maximum employee Social Security tax becomes $11,922.60 ($192,300 &times; 6.2%), according to the SSA&rsquo;s{' '}
        <a href="https://public-inspection.federalregister.gov/2026-21796.pdf" {...ext} style={link}>2027 cost-of-living notice</a>. If your salary stays at $250,000, you will pay $483.60 more Social Security in 2027 and your bump will be that much smaller.
      </p>

      <h2 style={h2}>Does the Additional Medicare Tax depend on whether you are married?</h2>

      <p style={p}>
        Your employer starts the 0.9% at $200,000 of your wages no matter how you file. But what you actually owe depends on your filing status: the threshold is $250,000 for married filing jointly, $125,000 for married filing separately, and $200,000 for everyone else, per{' '}
        <a href="https://www.irs.gov/taxtopics/tc560" {...ext} style={link}>IRS Topic 560</a>. If you earn $230,000 and your spouse earns nothing, your employer withholds 0.9% on $30,000 ($270), but you owe none of it and get it back when you file. If you both earn $150,000, nobody withholds it, but you owe 0.9% on the $50,000 above $250,000 ($450). For more, see{' '}
        <a href="/blog/fica-taxes-explained" style={link}>FICA taxes explained</a>.
      </p>

      <h2 style={h2}>What about self-employed workers?</h2>

      <p style={p}>
        Self-employed people pay both halves, 12.4% for Social Security, on net earnings up to the same $184,500, per the IRS{' '}
        <a href="https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes" {...ext} style={link}>self-employment tax page</a>. The 2026 maximum is $184,500 &times; 12.4% = $22,878.00. If you also have a W-2 job, your W-2 Social Security wages count first and shrink the room left for self-employment income. Our{' '}
        <a href="/blog/self-employment-tax-freelancers" style={link}>self-employment tax guide</a> walks through the math.
      </p>

      <h2 style={h2}>Does earning above the cap raise your Social Security benefit?</h2>

      <p style={p}>
        No. The SSA credits your earnings record with no more than the wage base each year, so income above $184,500 in 2026 does not increase your future benefit. Your benefit is based on your 35 highest years of indexed earnings, as the{' '}
        <a href="https://www.ssa.gov/oact/cola/Benefits.html" {...ext} style={link}>SSA benefit formula page</a> explains. That is the logic behind the cap: tax stops where benefit credit stops.
      </p>

      <h2 style={h2}>Frequently asked questions</h2>

      <h3 style={h3}>Do you get Social Security tax back if you earn over the limit?</h3>
      <p style={p}>
        With one employer, you should not overpay, because payroll stops at $184,500. With two or more employers, each withholds up to the cap, so you can overpay. You claim the excess as a credit on your federal return, as{' '}
        <a href="https://www.irs.gov/taxtopics/tc608" {...ext} style={link}>IRS Topic 608</a> explains.
      </p>

      <h3 style={h3}>What is the maximum Social Security tax for 2026?</h3>
      <p style={p}>
        $11,439 for an employee, which is 6.2% of $184,500. Your employer pays another $11,439. A self-employed person pays up to $22,878.
      </p>

      <h3 style={h3}>Does my employer stop paying Social Security tax too?</h3>
      <p style={p}>
        Yes. The employer&rsquo;s 6.2% applies to the same wages as yours, so it stops at $184,500 as well. Medicare continues for both of you, but only the employee pays the extra 0.9% Additional Medicare Tax.
      </p>

      <h3 style={h3}>Why does my W-2 Box 3 show less than my salary?</h3>
      <p style={p}>
        Box 3 shows Social Security wages, and it can never exceed the wage base for one employer. If you earned $250,000, Box 3 shows $184,500 and Box 4 shows $11,439. If Box 3 is below your salary and you earned less than the cap, pre-tax Section 125 benefits are the usual reason.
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
          See Your Full Paycheck Breakdown
        </p>
        <p style={{ fontSize: '0.9375rem', color: '#475569', marginBottom: '1rem', lineHeight: 1.6 }}>
          Enter your salary, state, filing status, and pre-tax deductions to see how much goes to Social Security, Medicare, and income tax, and what you keep each paycheck.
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
          <a href="https://www.ssa.gov/oact/cola/cbb.html" {...ext} style={{ color: '#2563eb' }}>Social Security Administration: contribution and benefit base ($184,500 for 2026, history since 2022)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://public-inspection.federalregister.gov/2026-21796.pdf" {...ext} style={{ color: '#2563eb' }}>SSA, Federal Register: Cost-of-Living Increase and Other Determinations for 2027 ($192,300 wage base)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/taxtopics/tc751" {...ext} style={{ color: '#2563eb' }}>IRS Topic 751: Social Security and Medicare withholding rates</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/taxtopics/tc560" {...ext} style={{ color: '#2563eb' }}>IRS Topic 560: Additional Medicare Tax</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/taxtopics/tc608" {...ext} style={{ color: '#2563eb' }}>IRS Topic 608: Excess Social Security and RRTA tax withheld</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/taxtopics/tc424" {...ext} style={{ color: '#2563eb' }}>IRS Topic 424: 401(k) plans</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/publications/p15b" {...ext} style={{ color: '#2563eb' }}>IRS Publication 15-B: Employer&rsquo;s Tax Guide to Fringe Benefits (cafeteria plans)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes" {...ext} style={{ color: '#2563eb' }}>IRS: Self-employment tax (Social Security and Medicare taxes)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.ssa.gov/oact/cola/Benefits.html" {...ext} style={{ color: '#2563eb' }}>Social Security Administration: benefit formula and primary insurance amount</a>
        </li>
      </ul>

      <ArticleFooter current="social-security-wage-base-2026" />
    </article>
  )
}
