import type { Metadata } from 'next'
import ArticleFooter from '@/components/ArticleFooter'
import ArticleMeta from '@/components/ArticleMeta'

export const metadata: Metadata = {
  title: { absolute: 'How Much Is a $1 Raise After Taxes? 2026 Math by Wage and State' },
  description:
    'A $1 an hour raise adds $2,080 a year before tax. In 2026 most full-time workers keep $1,489 to $1,713 of it. See your wage, state, and per-paycheck amount.',
  alternates: { canonical: '/blog/1-dollar-raise-after-taxes' },
  keywords:
    '$1 raise after taxes, how much is a $1 raise per year, 1 dollar raise per hour, $1 an hour raise per paycheck, is a $1 raise good, $1 raise vs 3 percent raise',
  openGraph: {
    type: 'article',
    url: '/blog/1-dollar-raise-after-taxes',
    images: [{ url: '/og/blog/1-dollar-raise-after-taxes', width: 1200, height: 630 }],
    title: 'How Much Is a $1 Raise After Taxes? 2026 Math by Wage and State',
    description:
      'A $1 raise is $2,080 a year before tax. At $20 an hour in Texas you keep $1,671.28, or $64.28 per biweekly check. All 50 states and every wage band.',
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

// [raise, federal income tax on the raise, FICA on the raise, take-home gain per year, per biweekly check, kept per $1]
// Computed with this site's calculator: Texas (no state income tax), single filer, standard deduction, 40 hours x 52 weeks, tax year 2026.
const wageRows: [string, string, string, string, string, string][] = [
  ['$12 to $13', '$208.00', '$159.12', '$1,712.88', '$65.88', '$0.82'],
  ['$15 to $16', '$249.60', '$159.12', '$1,671.28', '$64.28', '$0.80'],
  ['$20 to $21', '$249.60', '$159.12', '$1,671.28', '$64.28', '$0.80'],
  ['$25 to $26', '$249.60', '$159.12', '$1,671.28', '$64.28', '$0.80'],
  ['$30 to $31', '$249.60', '$159.12', '$1,671.28', '$64.28', '$0.80'],
  ['$31.50 to $32.50', '$359.60', '$159.12', '$1,561.28', '$60.05', '$0.75'],
  ['$35 to $36', '$457.60', '$159.12', '$1,463.28', '$56.28', '$0.70'],
  ['$50 to $51', '$457.60', '$159.12', '$1,463.28', '$56.28', '$0.70'],
]

// [state, slug, state income tax on the raise, take-home gain per year, per biweekly check]
// $20 to $21 an hour, 40 hours x 52 weeks, single filer, standard deduction, tax year 2026.
const stateRows: [string, string, string, string, string][] = [
  ['Texas (and the other 8 no-tax states)', 'texas', '$0.00', '$1,671.28', '$64.28'],
  ['North Dakota', 'north-dakota', '$40.56', '$1,630.72', '$62.72'],
  ['Arizona', 'arizona', '$52.00', '$1,619.28', '$62.28'],
  ['Ohio', 'ohio', '$57.20', '$1,614.08', '$62.08'],
  ['Pennsylvania', 'pennsylvania', '$63.86', '$1,607.42', '$61.82'],
  ['North Carolina', 'north-carolina', '$82.99', '$1,588.28', '$61.09'],
  ['California', 'california', '$83.20', '$1,588.08', '$61.08'],
  ['Illinois', 'illinois', '$102.96', '$1,568.32', '$60.32'],
  ['Georgia', 'georgia', '$107.95', '$1,563.33', '$60.13'],
  ['New York', 'new-york', '$121.68', '$1,549.60', '$59.60'],
  ['Hawaii', 'hawaii', '$164.32', '$1,506.96', '$57.96'],
  ['Oregon', 'oregon', '$182.00', '$1,489.28', '$57.28'],
]

// [hours per week, extra gross per year, take-home gain per year, per week]
const hoursRows: [string, string, string, string][] = [
  ['20 hours', '$1,040', '$856.44', '$16.47'],
  ['30 hours', '$1,560', '$1,253.46', '$24.10'],
  ['40 hours', '$2,080', '$1,671.28', '$32.14'],
]

// [current wage, 3% raise gross, 3% raise take-home, $1 raise take-home]
const compareRows: [string, string, string, string][] = [
  ['$15', '$936.00', '$752.08', '$1,671.28'],
  ['$20', '$1,248.00', '$1,002.77', '$1,671.28'],
  ['$30', '$1,872.00', '$1,504.15', '$1,671.28'],
  ['$40', '$2,496.00', '$1,755.94', '$1,463.28'],
]

const faqs: [string, string][] = [
  [
    'How much is a $1 raise per year?',
    'At 40 hours a week for 52 weeks, a $1 raise is $2,080 a year before taxes. After federal income tax, Social Security, and Medicare, a single filer earning $15 to $31 an hour keeps $1,671.28 of it in a state with no income tax, which is about $139 a month.',
  ],
  [
    'How much is a $1 raise per paycheck?',
    'Before taxes it is $80 per biweekly paycheck, $40 per weekly check, or $86.67 per semimonthly check at 40 hours a week. After taxes, a worker at $20 an hour in Texas sees about $64.28 more on each biweekly check. In a state with an income tax the gain is usually $57 to $63.',
  ],
  [
    'Can a $1 raise put me in a higher tax bracket and lower my pay?',
    'No. The federal system taxes only the dollars above each bracket line at the higher rate. If a raise carries you past a line, only the part above it is taxed more, and your take-home still goes up. A $31.50 worker who gets a $1 raise crosses into the 22% bracket and still keeps $1,561.28 more a year.',
  ],
  [
    'Is a $1 raise good?',
    'It depends on your wage. At $15 an hour a $1 raise is a 6.7% increase, well above a typical annual raise. At $40 an hour it is 2.5%. A quick rule: if you earn under $33.33 an hour, $1 beats a 3% raise. Above that, the percentage raise is worth more.',
  ],
]

export default function OneDollarRaiseAfterTaxes() {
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
          aria-label="A $1 per hour raise grows to $2,080 a year before tax and $1,671.28 after tax for a $20 an hour worker in Texas"
        >
          <rect width="600" height="200" rx="12" fill="#d97706" />
          <rect x="20" y="20" width="560" height="160" rx="8" fill="rgba(255,255,255,0.1)" />
          {/* Coin */}
          <circle cx="110" cy="100" r="58" fill="rgba(255,255,255,0.25)" />
          <circle cx="110" cy="100" r="46" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="3" />
          <text x="110" y="112" textAnchor="middle" fontSize="34" fontWeight="700" fill="#fff" fontFamily="monospace">+$1</text>
          <text x="110" y="178" textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.8)" fontFamily="sans-serif">PER HOUR</text>
          {/* Arrow */}
          <line x1="185" y1="100" x2="225" y2="100" stroke="rgba(255,255,255,0.7)" strokeWidth="3" />
          <polygon points="225,92 240,100 225,108" fill="rgba(255,255,255,0.7)" />
          {/* Bars */}
          <text x="410" y="44" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff" fontFamily="sans-serif">ONE YEAR, $20 TO $21 AN HOUR</text>
          <rect x="260" y="58" width="300" height="34" rx="6" fill="rgba(255,255,255,0.3)" />
          <text x="272" y="80" fontSize="12" fill="#fff" fontFamily="sans-serif">Before tax</text>
          <text x="548" y="80" textAnchor="end" fontSize="15" fontWeight="700" fill="#fff" fontFamily="monospace">$2,080.00</text>
          <rect x="260" y="104" width="241" height="34" rx="6" fill="rgba(255,255,255,0.55)" />
          <text x="272" y="126" fontSize="12" fill="#78350f" fontWeight="600" fontFamily="sans-serif">You keep</text>
          <text x="548" y="126" textAnchor="end" fontSize="15" fontWeight="700" fill="#fff" fontFamily="monospace">$1,671.28</text>
          <text x="410" y="166" textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.8)" fontFamily="sans-serif">Single filer, Texas, 40 hours a week, tax year 2026</text>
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
        How Much Is a $1 Raise After Taxes? 2026 Math by Wage and State
      </h1>

      <ArticleMeta slug="1-dollar-raise-after-taxes" />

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
          A $1 an hour raise is worth <strong>$2,080 a year</strong> before taxes if you work 40 hours a week. In 2026, a single filer earning $15 to $31 an hour keeps <strong>$1,671.28</strong> of it in a state with no income tax. That is <strong>$64.28 more per biweekly paycheck</strong>, or about 80 cents of every new dollar. At $20 an hour in a state with an income tax, you keep $1,489 to $1,631 a year, depending on the state.
        </p>
      </div>

      <p style={p}>
        A raise of one dollar an hour sounds small when your manager says it out loud. Spread across a full year of work, it is not small at all. The catch is that the number you hear is a before-tax number, and your paycheck is an after-tax number. This guide closes that gap. You will see exactly what a $1 raise adds to each check at your wage, in your state, and at your hours, with every step of the math shown.
      </p>

      <p style={p}>
        All of the tables below come from this site&rsquo;s own paycheck calculator, using the 2026 federal brackets, the 2026 standard deduction of $16,100, and the 2026 Social Security and Medicare rates. They assume a single filer who takes the standard deduction and has no pre-tax deductions unless a section says otherwise.
      </p>

      <h2 style={h2}>How much is a $1 raise per year before taxes?</h2>

      <p style={p}>
        Start with hours. A full-time schedule of 40 hours a week for 52 weeks is 2,080 hours. Multiply that by $1 and you get $2,080 a year. Your pay frequency only changes how that total is sliced:
      </p>

      <ul style={ul}>
        <li style={li}><strong>Weekly pay (52 checks):</strong> $40 more per check before taxes</li>
        <li style={li}><strong>Biweekly pay (26 checks):</strong> $80 more per check</li>
        <li style={li}><strong>Semimonthly pay (24 checks):</strong> $86.67 more per check</li>
        <li style={li}><strong>Monthly pay (12 checks):</strong> $173.33 more per check</li>
      </ul>

      <p style={p}>
        If you work fewer hours, the raise is worth less in dollars, but the share you keep stays about the same. We cover part-time hours in a table further down. For more on turning hourly pay into yearly pay and back, see our guide on{' '}
        <a href="/blog/how-to-calculate-hourly-rate-from-salary" style={link}>how to calculate an hourly rate from a salary</a>.
      </p>

      <h2 style={h2}>How much of a $1 raise do you keep after taxes?</h2>

      <p style={p}>
        Three taxes take a bite out of every new dollar, and a fourth applies in most states:
      </p>

      <ul style={ul}>
        <li style={li}><strong>Social Security:</strong> 6.2% of wages up to the 2026 wage base of $184,500 (<a href="https://www.ssa.gov/oact/cola/cbb.html" {...ext} style={link}>SSA</a>). On $2,080 that is $128.96.</li>
        <li style={li}><strong>Medicare:</strong> 1.45% of all wages. On $2,080 that is $30.16.</li>
        <li style={li}><strong>Federal income tax:</strong> your marginal bracket rate, which is the rate on your last dollar of taxable income. For most hourly workers that is 12%.</li>
        <li style={li}><strong>State income tax:</strong> zero in nine states, and a few cents per dollar in the rest.</li>
      </ul>

      <p style={p}>
        Social Security and Medicare together always take $159.12 out of a $2,080 raise. The federal income tax piece is what changes from one wage to the next. Here is the full picture for a worker in Texas, which has no state income tax:
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Raise</th>
              <th style={thR}>Federal tax on raise</th>
              <th style={thR}>Social Security + Medicare</th>
              <th style={thR}>You keep per year</th>
              <th style={thR}>Per biweekly check</th>
              <th style={thR}>Kept per $1</th>
            </tr>
          </thead>
          <tbody>
            {wageRows.map(([raise, fed, fica, net, biweekly, kept]) => (
              <tr key={raise}>
                <td style={{ ...td, fontWeight: 600, color: '#1e293b' }}>{raise}</td>
                <td style={tdR}>{fed}</td>
                <td style={tdR}>{fica}</td>
                <td style={{ ...tdR, color: '#b45309', fontWeight: 600 }}>{net}</td>
                <td style={tdR}>{biweekly}</td>
                <td style={tdR}>{kept}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        Texas, single filer, standard deduction, 40 hours a week for 52 weeks, tax year 2026. Computed with this site&rsquo;s paycheck calculator.
      </p>

      <p style={p}>
        Notice how flat the middle of the table is. Anyone earning between about $13.70 and $31.97 an hour has every new dollar taxed at the same 12% federal rate, so the raise is worth exactly the same $1,671.28 whether you make $15 or $30. That is the single most useful fact in this guide: for a huge share of hourly workers, a $1 raise is worth about 80 cents an hour after taxes.
      </p>

      <h3 style={h3}>Where the bracket lines fall in hourly terms</h3>

      <p style={p}>
        You can turn the 2026 federal brackets into hourly wages. Add the $16,100 standard deduction to each bracket line, then divide by 2,080 hours:
      </p>

      <ul style={ul}>
        <li style={li}><strong>10% bracket:</strong> up to $12,400 of taxable income, which is $28,500 of wages, or about <strong>$13.70 an hour</strong>.</li>
        <li style={li}><strong>12% bracket:</strong> up to $50,400 of taxable income, which is $66,500 of wages, or about <strong>$31.97 an hour</strong>.</li>
        <li style={li}><strong>22% bracket:</strong> up to $105,700 of taxable income, which is $121,800 of wages, or about <strong>$58.56 an hour</strong>.</li>
      </ul>

      <p style={p}>
        If your wage sits below one of those lines and the raise carries you over it, part of the raise is taxed at the old rate and part at the new one. That is why the $31.50 row lands between the 12% and 22% rows. You never lose money by crossing a line. Our guide to{' '}
        <a href="/blog/tax-brackets-explained" style={link}>how tax brackets work</a> explains why.
      </p>

      <h2 style={h2}>Worked example: $20 to $21 an hour, step by step</h2>

      <p style={p}>
        Here is the math for a single filer in Texas who works 40 hours a week and gets a raise from $20 to $21. You can follow the same steps with your own wage.
      </p>

      <div style={mono}>
{`Old yearly pay:        $20 x 2,080 = $41,600.00
New yearly pay:        $21 x 2,080 = $43,680.00
Raise before tax:                    $2,080.00

Federal taxable, old:  $41,600 - $16,100 = $25,500
Federal taxable, new:  $43,680 - $16,100 = $27,580
Both fall in the 12% bracket ($12,400 to $50,400)
Federal tax on raise:  $2,080 x 12%   =   $249.60

Social Security:       $2,080 x 6.2%  =   $128.96
Medicare:              $2,080 x 1.45% =    $30.16
State income tax (TX):                      $0.00

Total tax on raise:                       $408.72
You keep:              $2,080 - $408.72 = $1,671.28

Per biweekly check:    $1,671.28 / 26 =    $64.28
Per month:             $1,671.28 / 12 =   $139.27
Per hour worked:       $1,671.28 / 2,080 =  $0.80`}
      </div>

      <p style={p}>
        Before the raise this worker took home $35,605.60 a year. After it, $37,276.88. The difference is the same $1,671.28. If you want the full $20 an hour breakdown by state, see our guide to{' '}
        <a href="/blog/20-an-hour-after-taxes" style={link}>$20 an hour after taxes</a>.
      </p>

      <p style={p}>
        The same raise in California adds one more line. California&rsquo;s tax on this worker rises from $844.60 to $927.80, so the state takes $83.20 of the raise and the worker keeps $1,588.08. That is $61.08 per biweekly check instead of $64.28. You can check your own wage on the{' '}
        <a href="/california" style={link}>California paycheck calculator</a>.
      </p>

      <h2 style={h2}>How much is a $1 raise worth in your state?</h2>

      <p style={p}>
        State income tax is the second biggest variable after your federal bracket. The table below holds the worker at $20 to $21 an hour and changes only the state.
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>State</th>
              <th style={thR}>State tax on raise</th>
              <th style={thR}>You keep per year</th>
              <th style={thR}>Per biweekly check</th>
            </tr>
          </thead>
          <tbody>
            {stateRows.map(([name, slug, stateTax, net, biweekly]) => (
              <tr key={slug}>
                <td style={td}>
                  <a href={`/${slug}`} style={{ color: '#2563eb' }}>{name}</a>
                </td>
                <td style={tdR}>{stateTax}</td>
                <td style={{ ...tdR, color: '#b45309', fontWeight: 600 }}>{net}</td>
                <td style={tdR}>{biweekly}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        $20 to $21 an hour, 40 hours a week, single filer, standard deduction, tax year 2026, state tables as used by this site&rsquo;s calculator. Local income taxes not included.
      </p>

      <p style={p}>
        Across all 50 states, the gap between the best and worst case is $182 a year, or exactly $7 per biweekly check. The nine states with no wage income tax (Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington, and Wyoming) all tie at $1,671.28. Oregon takes the most, because its rate on this slice of income is 8.75%. Our list of{' '}
        <a href="/blog/states-with-no-income-tax" style={link}>states with no income tax</a> covers what those states charge instead.
      </p>

      <p style={p}>
        One wrinkle: in progressive-tax states the state rate on your raise climbs with your wage, just like the federal rate. In California, the same $1 raise is taxed $83.20 by the state at $20 an hour but $166.40 at $30 an hour, because the second worker is in a higher California bracket. A $30 worker in California keeps $1,504.88, while a $30 worker in{' '}
        <a href="/ohio" style={link}>Ohio</a> keeps $1,614.08. If you live in a city with its own income tax, such as Philadelphia or Detroit, subtract that too. Our guide to{' '}
        <a href="/blog/local-income-taxes-2026" style={link}>local income taxes</a> lists the rates.
      </p>

      <h2 style={h2}>What if you work part time?</h2>

      <p style={p}>
        The raise scales with your hours. Here is a $20 to $21 raise in Texas at three schedules:
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Hours per week</th>
              <th style={thR}>Extra gross per year</th>
              <th style={thR}>You keep per year</th>
              <th style={thR}>Per week</th>
            </tr>
          </thead>
          <tbody>
            {hoursRows.map(([hours, gross, net, week]) => (
              <tr key={hours}>
                <td style={{ ...td, fontWeight: 600, color: '#1e293b' }}>{hours}</td>
                <td style={tdR}>{gross}</td>
                <td style={{ ...tdR, color: '#b45309', fontWeight: 600 }}>{net}</td>
                <td style={tdR}>{week}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        Texas, single filer, standard deduction, 52 weeks, tax year 2026. Computed with this site&rsquo;s paycheck calculator.
      </p>

      <p style={p}>
        At 20 hours a week the yearly wage is only $20,800, so the raise falls in the 10% federal bracket and you keep 82 cents of each dollar instead of 80. Lower income means a lower tax rate on the raise, not a higher one.
      </p>

      <h2 style={h2}>Is a $1 raise better than a 3% raise?</h2>

      <p style={p}>
        Employers often offer either a flat dollar raise or a percentage. The break-even point is easy to find. A 3% raise equals $1 an hour when your wage is $1 divided by 0.03, which is <strong>$33.33 an hour</strong>. Below that wage, the flat $1 wins. Above it, the 3% wins. For a 4% raise the line is $25, and for a 5% raise it is $20.
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1rem' }}>
        <table style={table}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>Current wage</th>
              <th style={thR}>3% raise, gross</th>
              <th style={thR}>3% raise, kept</th>
              <th style={thR}>$1 raise, kept</th>
            </tr>
          </thead>
          <tbody>
            {compareRows.map(([wage, pg, pn, dn]) => (
              <tr key={wage}>
                <td style={{ ...td, fontWeight: 600, color: '#1e293b' }}>{wage}</td>
                <td style={tdR}>{pg}</td>
                <td style={tdR}>{pn}</td>
                <td style={{ ...tdR, color: '#b45309', fontWeight: 600 }}>{dn}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        Texas, 40 hours a week, single filer, standard deduction, tax year 2026. Computed with this site&rsquo;s paycheck calculator.
      </p>

      <p style={p}>
        At $15 an hour, the $1 raise puts $919.20 more in your pocket each year than a 3% raise would. At $40 an hour, the 3% raise wins by $292.66. When you negotiate, ask for whichever form is bigger at your wage. Our guide to{' '}
        <a href="/blog/what-happens-to-taxes-when-you-get-a-raise" style={link}>what happens to your taxes when you get a raise</a> walks through a larger salary jump.
      </p>

      <h2 style={h2}>Three things that change the math</h2>

      <h3 style={h3}>1. Overtime makes each raise dollar worth $1.50</h3>

      <p style={p}>
        Under the Fair Labor Standards Act, nonexempt workers earn at least one and a half times their regular rate for hours over 40 in a workweek (<a href="https://www.dol.gov/agencies/whd/overtime" {...ext} style={link}>U.S. Department of Labor</a>). So a $1 raise lifts each overtime hour by $1.50. If you average five overtime hours a week, that is 260 hours a year and $390 more gross pay on top of the $2,080. For the $20 to $21 Texas worker, still in the 12% bracket, about $313.37 of that $390 reaches your paycheck.
      </p>

      <p style={p}>
        There is also a new federal deduction for the extra half of FLSA overtime pay, up to $12,500 a year ($25,000 joint), reduced once modified adjusted gross income passes $150,000 ($300,000 joint), according to the IRS (<a href="https://www.irs.gov/newsroom/what-to-know-about-the-no-tax-on-overtime-deduction" {...ext} style={link}>IRS: No Tax on Overtime deduction</a>). It is claimed when you file, not on your paycheck. The IRS says overtime is still subject to Social Security, Medicare, and normal income tax withholding unless you file a new W-4 that accounts for the deduction (<a href="https://www.irs.gov/pub/taxpros/fs-2026-13.pdf" {...ext} style={link}>IRS FS-2026-13</a>). Our tables above do not include this deduction. See{' '}
        <a href="/blog/how-overtime-pay-is-taxed" style={link}>how overtime pay is taxed</a> for more.
      </p>

      <h3 style={h3}>2. A 401(k) takes its cut first, and that is a good thing</h3>

      <p style={p}>
        If you save a percentage of pay in a 401(k), part of every raise goes there automatically. Take a worker in Texas going from $25 to $26 an hour with a 6% contribution. The raise sends $124.80 more a year into the 401(k), and take-home pay still rises by $1,561.46. Without the 401(k) it would have risen by $1,671.28. So you save $124.80 for retirement but your take-home falls by only $109.82, because 401(k) money skips federal income tax. Our guide to{' '}
        <a href="/blog/how-401k-contributions-affect-your-paycheck" style={link}>how 401(k) contributions affect your paycheck</a> has the details.
      </p>

      <h3 style={h3}>3. Low-wage workers can lose some tax credits</h3>

      <p style={p}>
        If you qualify for the Earned Income Tax Credit, a raise can shrink that credit once your income is past the phase-out point for your family size (<a href="https://www.irs.gov/credits-deductions/individuals/earned-income-tax-credit-eitc" {...ext} style={link}>IRS: Earned Income Tax Credit</a>). That loss shows up at tax time, not on your paycheck, so the per-check numbers above still hold. The raise still leaves you ahead in total, but the gain is smaller than the table suggests. Our{' '}
        <a href="/blog/earned-income-tax-credit-2026" style={link}>EITC guide</a> shows the 2026 thresholds.
      </p>

      <h2 style={h2}>A common mistake: expecting the full $80 per check</h2>

      <p style={p}>
        The most common surprise after a $1 raise is the first new paycheck. You were told $80 more every two weeks and you see about $64. Nothing went wrong. About $15.72 of every $80 goes to taxes: $6.12 of Social Security and Medicare and $9.60 of federal income tax at the 12% rate, plus state tax where you live.
      </p>

      <p style={p}>
        The real cost of this mistake comes when people budget the before-tax number. If you sign up for a new $80 every two weeks car payment or subscription bundle on the strength of a $1 raise, you will come up about $15.72 short each check, or roughly $409 over a year. Budget the after-tax figure from the tables above, or run your own numbers in the calculator.
      </p>

      <p style={p}>
        Also check your withholding after any raise if you hold a second job or your spouse works. Each employer withholds as if it were your only job, so extra income can be under-withheld. The{' '}
        <a href="https://www.irs.gov/individuals/tax-withholding-estimator" {...ext} style={link}>IRS Tax Withholding Estimator</a> and our guide to{' '}
        <a href="/blog/understanding-your-w4" style={link}>filling out your W-4</a> can help you fix it.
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
          See What Your Raise Is Worth
        </p>
        <p style={{ fontSize: '0.9375rem', color: '#475569', marginBottom: '1rem', lineHeight: 1.6 }}>
          Switch the calculator to hourly mode, enter your current wage, then enter your new wage. The difference in take-home is what your raise really adds.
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
          <a href="https://www.dol.gov/agencies/whd/overtime" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>U.S. Department of Labor, Wage and Hour Division: Overtime Pay</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/newsroom/what-to-know-about-the-no-tax-on-overtime-deduction" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>IRS, What to know about the No Tax on Overtime deduction</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/pub/taxpros/fs-2026-13.pdf" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>IRS Fact Sheet FS-2026-13: Questions and answers about the deduction for qualified overtime compensation</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/credits-deductions/individuals/earned-income-tax-credit-eitc" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>IRS, Earned Income Tax Credit (EITC)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/individuals/tax-withholding-estimator" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>IRS, Tax Withholding Estimator</a>
        </li>
      </ul>

      <ArticleFooter current="1-dollar-raise-after-taxes" />
    </article>
  )
}
