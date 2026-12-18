import type { Metadata } from 'next'
import ArticleFooter from '@/components/ArticleFooter'
import ArticleMeta from '@/components/ArticleMeta'

export const metadata: Metadata = {
  title: { absolute: 'Home Office Deduction 2026: Who Can Claim It (and Who Cannot)' },
  description:
    'W-2 employees cannot claim a home office deduction in 2026. Freelancers can, and a $3,240 deduction cut one designer\u2019s federal tax by $746.87. Full math inside.',
  alternates: { canonical: '/blog/home-office-deduction-2026' },
  keywords:
    'home office deduction 2026, can I deduct home office, home office tax deduction, self-employed home office, Form 8829, simplified home office method, remote work tax deduction 2026, home office stipend taxable',
  openGraph: {
    type: 'article',
    url: '/blog/home-office-deduction-2026',
    images: [{ url: '/og/blog/home-office-deduction-2026', width: 1200, height: 630 }],
    title: 'Home Office Deduction 2026: Who Can Claim It (and Who Cannot)',
    description:
      'Employees are shut out of the federal home office deduction for good. Freelancers can claim it. Here is who qualifies, both methods, and the real dollar savings.',
  },
}

const p = { fontSize: '1.0625rem', lineHeight: 1.75, color: '#1e293b', marginBottom: '1.5rem' } as const
const h2 = { fontSize: '1.375rem', fontWeight: 700, color: '#1e293b', marginTop: '2.5rem', marginBottom: '0.75rem' } as const
const h3 = { fontSize: '1.125rem', fontWeight: 600, color: '#1e293b', marginTop: '1.5rem', marginBottom: '0.5rem' } as const
const ul = { fontSize: '1.0625rem', lineHeight: 1.75, color: '#1e293b', marginBottom: '1.5rem', paddingLeft: '1.5rem' } as const
const li = { marginBottom: '0.75rem' } as const
const link = { color: '#2563eb', textDecoration: 'underline' } as const
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const
const th = { padding: '0.75rem 1rem', borderBottom: '2px solid #e2e8f0', fontWeight: 600, color: '#1e293b' } as const
const td = { padding: '0.625rem 1rem', borderBottom: '1px solid #e2e8f0', color: '#475569' } as const
const mono = "'JetBrains Mono', monospace"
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

const stipendRows: [string, string, string, string, string, string][] = [
  ['Texas', '$61,592.50', '$62,436.70', '$844.20', '$355.80', '/texas'],
  ['Florida', '$61,592.50', '$62,436.70', '$844.20', '$355.80', '/florida'],
  ['Ohio', '$60,246.38', '$61,057.58', '$811.20', '$388.80', '/ohio'],
  ['North Carolina', '$59,108.73', '$59,905.05', '$796.32', '$403.68', '/north-carolina'],
  ['Colorado', '$58,934.90', '$59,726.30', '$791.40', '$408.60', '/colorado'],
  ['Illinois', '$57,880.00', '$58,664.80', '$784.80', '$415.20', '/illinois'],
  ['Massachusetts', '$57,842.50', '$58,626.70', '$784.20', '$415.80', '/massachusetts'],
  ['Georgia', '$58,322.80', '$59,104.72', '$781.92', '$418.08', '/georgia'],
  ['New York', '$57,886.65', '$58,660.65', '$774.00', '$426.00', '/new-york'],
  ['Oregon', '$55,571.19', '$56,310.39', '$739.20', '$460.80', '/oregon'],
  ['California', '$58,479.87', '$59,212.47', '$732.60', '$467.40', '/california'],
]

export default function HomeOfficeDeduction2026() {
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
          aria-label="A house with a desk inside, split into a W-2 side marked no deduction and a freelancer side marked deduction allowed"
        >
          <rect width="600" height="200" rx="12" fill="#0891b2" />
          <rect x="20" y="20" width="560" height="160" rx="8" fill="rgba(255,255,255,0.08)" />
          {/* House */}
          <polygon points="60,100 120,55 180,100" fill="rgba(255,255,255,0.3)" />
          <rect x="72" y="100" width="96" height="62" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
          {/* Desk and monitor */}
          <rect x="88" y="140" width="64" height="5" fill="#fff" />
          <rect x="92" y="145" width="4" height="17" fill="#fff" />
          <rect x="144" y="145" width="4" height="17" fill="#fff" />
          <rect x="104" y="118" width="32" height="20" rx="2" fill="rgba(255,255,255,0.85)" />
          <text x="120" y="178" textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.8)" fontFamily="sans-serif">Exclusive + regular use</text>
          {/* W-2 card */}
          <rect x="215" y="45" width="165" height="110" rx="8" fill="rgba(255,255,255,0.12)" />
          <text x="297" y="75" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff" fontFamily="sans-serif">W-2 employee</text>
          <circle cx="297" cy="108" r="20" fill="none" stroke="#fff" strokeWidth="3" />
          <line x1="283" y1="94" x2="311" y2="122" stroke="#fff" strokeWidth="3" />
          <text x="297" y="145" textAnchor="middle" fontSize="12" fill="rgba(255,255,255,0.85)" fontFamily="monospace">$0 federal</text>
          {/* Freelancer card */}
          <rect x="400" y="45" width="165" height="110" rx="8" fill="rgba(255,255,255,0.2)" />
          <text x="482" y="75" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff" fontFamily="sans-serif">Freelancer</text>
          <polyline points="468,108 478,118 498,96" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <text x="482" y="145" textAnchor="middle" fontSize="12" fill="rgba(255,255,255,0.85)" fontFamily="monospace">$5/sq ft or actual</text>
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
        Home Office Deduction 2026: Who Can Claim It (and Who Cannot)
      </h1>

      <ArticleMeta slug="home-office-deduction-2026" />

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
          If you get a W-2, you cannot deduct a home office on your 2026 federal return, and that ban is now permanent. If you are self-employed, you can. The simplified method is <strong>$5 per square foot, up to 300 square feet ($1,500)</strong>. In our worked example, a Texas freelancer earning $75,000 who deducts $3,240 of actual home costs cuts federal tax by <strong>$746.87</strong>, because the deduction lowers both self-employment tax and income tax.
        </p>
      </div>

      <p style={p}>
        Millions of people now work from a spare bedroom. Most of them assume that room is worth something at tax time. For employees, it is not, at least on the federal return. For freelancers and side-gig workers, it can be worth several hundred dollars a year, and more if you live somewhere expensive.
      </p>
      <p style={p}>
        This guide covers who qualifies, how both IRS methods work, a simple rule for picking the better one, and what a W-2 employee can do instead. The paycheck figures come from this site&rsquo;s own calculator for a single filer taking the{' '}
        <a href="/blog/standard-deduction-vs-itemized-deductions" style={link}>standard deduction</a> of $16,100 in 2026.
      </p>

      {/* Section 1 */}
      <h2 style={h2}>Can W-2 employees deduct a home office in 2026?</h2>

      <p style={p}>
        No. Before 2018, employees could deduct unreimbursed job costs, including a home office, as a miscellaneous itemized deduction above 2% of income. The 2017 tax law suspended that deduction through 2025. The 2025 tax law (the One Big Beautiful Bill Act) then made the elimination permanent. An IRS presenter put it plainly in the agency&rsquo;s{' '}
        <a href="https://www.irs.gov/newsroom/understanding-the-working-families-tax-cuts-individual-tax-provisions-youtube-video-text-script" {...ext} style={link}>Working Families Tax Cuts webinar</a>: the elimination of that miscellaneous deduction &ldquo;is made permanent.&rdquo;
      </p>
      <p style={p}>
        The December 2026 edition of{' '}
        <a href="https://www.irs.gov/publications/p529" {...ext} style={link}>IRS Publication 529</a>{' '}
        says you can no longer claim any miscellaneous itemized deduction subject to the 2% limit, including unreimbursed employee expenses. It lists only four groups that can still deduct some job costs on Form 2106:
      </p>
      <ul style={ul}>
        <li style={li}>Armed Forces reservists</li>
        <li style={li}>Qualified performing artists</li>
        <li style={li}>Fee-basis state or local government officials</li>
        <li style={li}>Employees with impairment-related work expenses</li>
      </ul>
      <p style={p}>
        Starting in 2026, Publication 529 also lets eligible K-12 educators deduct qualifying classroom expenses as an itemized deduction, in addition to the smaller above-the-line amount. That covers supplies and similar costs, not a general home office.
      </p>

      <div
        style={{
          padding: '1.25rem 1.5rem',
          background: '#fef2f2',
          border: '1px solid #fecaca',
          borderRadius: '12px',
          marginBottom: '1.5rem',
        }}
      >
        <p style={{ fontSize: '1rem', color: '#dc2626', fontWeight: 600, marginBottom: '0.25rem' }}>
          Common mistake: claiming it anyway
        </p>
        <p style={{ fontSize: '0.9375rem', color: '#475569', margin: 0, lineHeight: 1.6 }}>
          Some remote employees open a Schedule C just to claim their home office. If you have no self-employment income, there is no business to deduct it against, and the IRS can disallow it and charge interest on the tax you owe. It does not matter that your employer requires you to work from home.
        </p>
      </div>

      {/* Section 2 */}
      <h2 style={h2}>Is a home office stipend from my employer taxable?</h2>

      <p style={p}>
        Since you cannot deduct the room, the best move for an employee is to get your employer to cover costs. How they pay you matters a lot. Under the rules in{' '}
        <a href="https://www.irs.gov/publications/p15" {...ext} style={link}>IRS Publication 15, section 5</a>, there are two kinds of payment:
      </p>
      <ul style={ul}>
        <li style={li}>
          <strong>Accountable plan reimbursement.</strong> You spent the money on allowable work costs, you prove it to your employer within a reasonable time, and you return any excess. These payments are not wages. No income tax, no Social Security, no Medicare. You keep every dollar.
        </li>
        <li style={li}>
          <strong>Flat stipend (nonaccountable plan).</strong> A fixed amount paid whether or not you show receipts. The IRS treats it as supplemental wages, subject to income tax, Social Security, and Medicare. It shows up in Box 1 of your W-2.
        </li>
      </ul>
      <p style={p}>
        To see the gap in dollars, we ran a $100 a month stipend ($1,200 a year) through our calculator for someone earning $75,000. The table shows annual take-home without and with the stipend, how much of the $1,200 you actually keep, and how much goes to tax.
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9375rem', border: '1px solid #e2e8f0' }}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={{ ...th, textAlign: 'left' }}>State</th>
              <th style={{ ...th, textAlign: 'right' }}>Take-home at $75,000</th>
              <th style={{ ...th, textAlign: 'right' }}>With $1,200 stipend</th>
              <th style={{ ...th, textAlign: 'right' }}>You keep</th>
              <th style={{ ...th, textAlign: 'right' }}>Lost to tax</th>
            </tr>
          </thead>
          <tbody>
            {stipendRows.map(([name, base, withS, kept, lost, href], i) => (
              <tr key={name} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>
                  <a href={href} style={link}>{name}</a>
                </td>
                <td style={{ ...td, textAlign: 'right', fontFamily: mono }}>{base}</td>
                <td style={{ ...td, textAlign: 'right', fontFamily: mono }}>{withS}</td>
                <td style={{ ...td, textAlign: 'right', fontFamily: mono, color: '#059669' }}>{kept}</td>
                <td style={{ ...td, textAlign: 'right', fontFamily: mono, color: '#dc2626' }}>{lost}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ fontSize: '0.875rem', color: '#94a3b8', marginBottom: '1.5rem' }}>
        Single filer, standard deduction, 2026 federal brackets, state tables from this site&rsquo;s calculator. Figures are annual tax owed, not per-check withholding.
      </p>
      <p style={p}>
        In every state, $264 of the $1,200 goes to federal income tax (22% bracket) and $91.80 goes to Social Security and Medicare (7.65%). State tax takes the rest, from $0 in{' '}
        <a href="/texas" style={link}>Texas</a> and Florida to $111.60 in{' '}
        <a href="/california" style={link}>California</a>. So a California worker keeps about 61 cents of each stipend dollar, while an accountable plan would let them keep all of it.
      </p>
      <p style={p}>
        <strong>Decision rule:</strong> if your employer offers a flat stipend, ask whether it can be paid as a reimbursement against receipts instead. It costs the company nothing extra, and it also saves the employer its own 7.65% share of payroll tax. If you are weighing a remote offer against an office job, our{' '}
        <a href="/blog/remote-work-and-state-taxes" style={link}>remote work and state taxes guide</a> covers which state gets to tax your pay.
      </p>

      {/* Section 3 */}
      <h2 style={h2}>Who can claim the home office deduction?</h2>

      <p style={p}>
        You can claim it if you have self-employment income reported on Schedule C. That includes:
      </p>
      <ul style={ul}>
        <li style={li}>
          <strong>Freelancers and independent contractors</strong> who receive{' '}
          <a href="/blog/w2-vs-1099-taxes" style={link}>1099 income</a>
        </li>
        <li style={li}>
          <strong>Gig and platform workers</strong> who run the business side from home. See our{' '}
          <a href="/blog/side-hustle-taxes-gig-workers" style={link}>side hustle tax guide</a> for the rest of the picture.
        </li>
        <li style={li}><strong>Sole proprietors</strong> of an unincorporated business</li>
        <li style={li}><strong>Partners</strong>, who claim qualifying costs through the partnership rules</li>
      </ul>
      <p style={p}>
        If you have a W-2 job and a side business, you can deduct the space you use for the side business. The space still has to pass the tests below, and the deduction can only offset the side business income.
      </p>

      <h3 style={h3}>The tests your space must pass</h3>
      <p style={p}>
        According to{' '}
        <a href="https://www.irs.gov/publications/p587" {...ext} style={link}>IRS Publication 587</a>, you must use part of your home <strong>regularly and exclusively</strong> for business, and it must be your <strong>principal place of business</strong> or a place where you regularly meet clients. A spare room used only as an office passes. A dining table where your family eats does not, even if you work there eight hours a day. A guest room that hosts visitors twice a year fails the exclusive test too.
      </p>

      {/* Section 4 */}
      <h2 style={h2}>How does the simplified method work?</h2>

      <div
        style={{
          padding: '1.25rem 1.5rem',
          background: '#f0fdf4',
          border: '1px solid #bbf7d0',
          borderRadius: '12px',
          marginBottom: '1.5rem',
          textAlign: 'center',
        }}
      >
        <p style={{ fontSize: '1.25rem', fontWeight: 700, color: '#059669', margin: '0 0 0.25rem 0', fontFamily: mono }}>
          $5 &times; office square feet
        </p>
        <p style={{ fontSize: '0.875rem', color: '#475569', margin: 0 }}>Area capped at 300 square feet, so the most you can deduct is $1,500</p>
      </div>
      <p style={p}>
        Publication 587 sets the $5 rate and the 300 square foot cap. A 150 square foot office gives you $750. You enter it straight on Schedule C, with no Form 8829.
      </p>
      <p style={p}>
        The trade-offs: you cannot deduct depreciation for that year (the IRS treats it as zero), you cannot carry an unused amount forward, and the deduction cannot exceed the gross income from the business minus your other business expenses. The upside is no receipts for rent or utilities and nothing to recapture when you sell a home you own.
      </p>

      {/* Section 5 */}
      <h2 style={h2}>How does the regular (actual expense) method work?</h2>
      <p style={p}>
        The regular method uses{' '}
        <a href="https://www.irs.gov/forms-pubs/about-form-8829" {...ext} style={link}>Form 8829</a>. You find your business-use percentage (office square feet divided by total home square feet) and apply it to indirect costs for the whole home: rent or mortgage interest, property tax, insurance, utilities, and general repairs. Direct costs that benefit only the office, such as painting that room, are deductible in full. Homeowners can also depreciate the business share of the building (not the land), which is recaptured as ordinary income when you sell.
      </p>
      <p style={p}>
        If your home costs are more than your business income allows in a given year, the excess carries forward to the next year you use the regular method. That is something the simplified method cannot do.
      </p>

      <h3 style={h3}>Which method should you use?</h3>
      <p style={p}>
        Here is a quick test most guides skip. Add up your yearly home costs that the regular method counts (rent, or mortgage interest plus property tax, plus insurance and utilities). Divide by your home&rsquo;s total square feet. That is your cost per square foot per year.
      </p>
      <ul style={ul}>
        <li style={li}><strong>Above $5:</strong> the regular method gives a bigger deduction for the same office.</li>
        <li style={li}><strong>Below $5:</strong> the simplified method wins, and it is less work.</li>
        <li style={li}><strong>Office over 300 square feet:</strong> the regular method can count the whole space, so it usually wins even near $5.</li>
      </ul>
      <p style={p}>
        A renter paying $2,000 a month for 1,200 square feet is at $20 per square foot from rent alone, four times the simplified rate. Most renters in cities clear $5 easily. A homeowner with a paid-off house in a low-tax area may not. You can switch methods from year to year.
      </p>

      {/* Section 6: Worked example */}
      <h2 style={h2}>How much does the home office deduction actually save?</h2>
      <p style={p}>
        Maya is a freelance graphic designer in{' '}
        <a href="/texas" style={link}>Texas</a>, which has no state income tax. Her net profit before any home office deduction is $75,000. She rents a 1,200 square foot apartment for $2,000 a month ($24,000 a year), pays $1,920 a year in utilities, and uses a 150 square foot bedroom only as her office. She is single and takes the standard deduction.
      </p>
      <p style={p}>
        Her business-use share is 150 &divide; 1,200 = 12.5%. Under the regular method that is 12.5% of $24,000 rent ($3,000) plus 12.5% of $1,920 utilities ($240), for a <strong>$3,240</strong> deduction. The simplified method gives 150 &times; $5 = <strong>$750</strong>. Here is the full federal math with the regular method, using the 2026 brackets and $16,100 standard deduction, the 92.35% self-employment base from{' '}
        <a href="https://www.irs.gov/taxtopics/tc554" {...ext} style={link}>IRS Topic 554</a>, the 15.3% rate from the{' '}
        <a href="https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes" {...ext} style={link}>IRS self-employment tax page</a>, and the 20% deduction for{' '}
        <a href="https://www.irs.gov/newsroom/qualified-business-income-deduction" {...ext} style={link}>qualified business income</a>.
      </p>

      <div style={calcBox}>
{`Net profit before home office         $75,000.00
Home office deduction (regular)       - $3,240.00
Net profit                            $71,760.00

Self-employment tax
  $71,760.00 x 92.35%                 $66,270.36
  Social Security 12.4%                $8,217.52
  Medicare 2.9%                        $1,921.84
  SE tax                              $10,139.36

Income tax
  Net profit                          $71,760.00
  Less half of SE tax                 - $5,069.68
  Adjusted gross income               $66,690.32
  Less standard deduction            - $16,100.00
  Taxable income before QBI           $50,590.32
  QBI deduction (20% x $50,590.32)    - $10,118.06
  Taxable income                      $40,472.26
  10% on first $12,400                 $1,240.00
  12% on $28,072.26                    $3,368.67
  Income tax                           $4,608.67

Total federal tax                     $14,748.03
Left after federal tax                $57,011.97`}
      </div>
      <p style={p}>
        The QBI deduction is limited to 20% of taxable income before QBI when that is smaller than 20% of business income, which it is here. Running the same steps with no home office deduction and with the $750 simplified amount gives this:
      </p>

      <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9375rem', border: '1px solid #e2e8f0' }}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={{ ...th, textAlign: 'left' }}>Maya, Texas, $75,000 profit</th>
              <th style={{ ...th, textAlign: 'right' }}>No deduction</th>
              <th style={{ ...th, textAlign: 'right' }}>Simplified ($750)</th>
              <th style={{ ...th, textAlign: 'right' }}>Regular ($3,240)</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Self-employment tax', '$10,597.16', '$10,491.19', '$10,139.36'],
              ['Federal income tax', '$4,897.74', '$4,830.82', '$4,608.67'],
              ['Total federal tax', '$15,494.90', '$15,322.01', '$14,748.03'],
            ].map(([label, a, b, c], i) => (
              <tr key={label} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>{label}</td>
                <td style={{ ...td, textAlign: 'right', fontFamily: mono }}>{a}</td>
                <td style={{ ...td, textAlign: 'right', fontFamily: mono }}>{b}</td>
                <td style={{ ...td, textAlign: 'right', fontFamily: mono }}>{c}</td>
              </tr>
            ))}
            <tr style={{ background: '#f0fdf4' }}>
              <td style={{ ...td, fontWeight: 700, color: '#1e293b', borderTop: '2px solid #e2e8f0' }}>Federal tax saved</td>
              <td style={{ ...td, textAlign: 'right', fontFamily: mono, borderTop: '2px solid #e2e8f0' }}>$0</td>
              <td style={{ ...td, textAlign: 'right', fontFamily: mono, fontWeight: 700, color: '#059669', borderTop: '2px solid #e2e8f0' }}>$172.89</td>
              <td style={{ ...td, textAlign: 'right', fontFamily: mono, fontWeight: 700, color: '#059669', borderTop: '2px solid #e2e8f0' }}>$746.87</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style={p}>
        Three things stand out. First, Maya is in the 12% bracket, not 22%, once the half SE tax, standard deduction, and QBI deduction come off. Guides that multiply the deduction by 22% overstate her income tax savings. Second, the bigger saving is self-employment tax: $457.80 of the $746.87. That is why each deduction dollar is worth about 23 cents to her, almost double her income tax bracket. Third, picking the simplified method by habit would cost her $573.98 a year in federal tax.
      </p>
      <p style={p}>
        Internet and phone are not part of the home office calculation. The business share of those bills is a separate business expense on Schedule C, so Maya can deduct her work share of internet on top of the $3,240.
      </p>

      {/* Section 7: State */}
      <h2 style={h2}>Does the home office deduction lower state taxes too?</h2>
      <p style={p}>
        For freelancers, usually yes. Most states with an income tax start from federal adjusted gross income, so the deduction flows through. Maya&rsquo;s regular-method deduction lowers her AGI by $3,011.10 (the $3,240 deduction minus the smaller half SE tax deduction). Here is what that is worth in state tax if she lived elsewhere, using this site&rsquo;s state tables:
      </p>
      <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9375rem', border: '1px solid #e2e8f0' }}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={{ ...th, textAlign: 'left' }}>State</th>
              <th style={{ ...th, textAlign: 'right' }}>State tax saved (regular)</th>
              <th style={{ ...th, textAlign: 'right' }}>State tax saved (simplified)</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['California', '/california', '$240.88', '$55.76'],
              ['New York', '/new-york', '$176.15', '$40.77'],
              ['Georgia', '/georgia', '$156.27', '$36.17'],
              ['Illinois', '/illinois', '$149.05', '$34.50'],
              ['Colorado', '/colorado', '$132.49', '$30.67'],
            ].map(([name, href, reg, simp], i) => (
              <tr key={name} style={{ background: i % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                <td style={td}>
                  <a href={href} style={link}>{name}</a>
                </td>
                <td style={{ ...td, textAlign: 'right', fontFamily: mono, color: '#059669' }}>{reg}</td>
                <td style={{ ...td, textAlign: 'right', fontFamily: mono }}>{simp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ fontSize: '0.875rem', color: '#94a3b8', marginTop: '-1rem', marginBottom: '1.5rem' }}>
        Assumes the state starts from federal AGI and uses the single standard deduction in this site&rsquo;s state tables. Local taxes such as New York City are not included.
      </p>
      <p style={p}>
        There is also a twist for employees. Some states never adopted the federal ban. California&rsquo;s{' '}
        <a href="https://www.ftb.ca.gov/forms/2025/2025-540-ca-instructions.html" {...ext} style={link}>2025 Schedule CA (540) instructions</a>{' '}
        say California does not conform to the federal suspension of miscellaneous deductions, so unreimbursed employee expenses above 2% of federal AGI can still be itemized on the state return. New York&rsquo;s{' '}
        <a href="https://www.tax.ny.gov/forms/current-forms/it/it196i.htm" {...ext} style={link}>2025 Form IT-196 instructions</a>{' '}
        also keep a worksheet for unreimbursed employee business expenses. If you are a remote employee in one of these states and you itemize there, check whether your qualifying home office costs count. These are the latest posted instructions, so confirm the 2026 versions when they come out.
      </p>

      {/* Section 8: How to claim */}
      <h2 style={h2}>How to claim it and what records to keep</h2>
      <ul style={ul}>
        <li style={li}><strong>Simplified method:</strong> enter the square footage on Schedule C. No extra form.</li>
        <li style={li}><strong>Regular method:</strong> complete Form 8829 and carry the result to Schedule C.</li>
      </ul>
      <p style={p}>
        Keep a simple floor plan with the office and total square footage, a dated photo showing the room set up only for work, and your rent or mortgage statements and utility bills. Because the deduction also lowers self-employment tax, it changes your quarterly estimated payments. Our{' '}
        <a href="/blog/self-employment-tax-freelancers" style={link}>self-employment tax guide</a> walks through those.
      </p>

      {/* FAQ */}
      <h2 style={h2}>Frequently asked questions</h2>

      <h3 style={h3}>Can I deduct my home office if I work from home for my employer full time?</h3>
      <p style={p}>
        Not on your federal return. The deduction for unreimbursed employee expenses is permanently gone, except for reservists, qualified performing artists, fee-basis officials, and impairment-related costs. Your best options are an accountable-plan reimbursement from your employer or, in states like California, an itemized deduction on the state return.
      </p>

      <h3 style={h3}>What is the maximum home office deduction with the simplified method?</h3>
      <p style={p}>
        $1,500. The rate is $5 per square foot and the area is capped at 300 square feet. The regular method has no fixed cap, but it is limited by your business income, with any excess carried forward.
      </p>

      <h3 style={h3}>Can I claim a home office if I have a W-2 job and a side business?</h3>
      <p style={p}>
        Yes, for the side business, as long as the space is used regularly and only for that business and it is the main place you run it. The deduction offsets your side business income and its self-employment tax. It is limited to what the side business earns, so it cannot create a loss that shelters your W-2 wages.
      </p>

      <h3 style={h3}>Is a work-from-home stipend taxed?</h3>
      <p style={p}>
        A flat stipend paid without receipts is taxable wages. In our table, a $1,200 stipend at $75,000 leaves you between $732.60 and $844.20 depending on your state. A reimbursement under an accountable plan, where you document costs and return any excess, is tax-free.
      </p>

      <h3 style={h3}>Does the home office deduction trigger an audit?</h3>
      <p style={p}>
        The IRS does not publish audit triggers. The real risk is claiming a space that fails the exclusive-use test or claiming it with no business income. Keep the floor plan, photos, and bills, and you can back up the deduction if asked.
      </p>

      {/* CTA */}
      <div
        style={{
          marginTop: '2.5rem',
          marginBottom: '2rem',
          padding: '1.5rem',
          background: '#f0fdf4',
          border: '1px solid #bbf7d0',
          borderRadius: '12px',
          textAlign: 'center',
        }}
      >
        <p style={{ fontSize: '1.125rem', fontWeight: 600, color: '#1e293b', marginBottom: '0.75rem' }}>
          See What Your Paycheck Really Looks Like
        </p>
        <p style={{ fontSize: '0.9375rem', color: '#475569', marginBottom: '1rem', lineHeight: 1.6 }}>
          Weighing a stipend, a raise, or a move? Run your salary through our free calculator for federal, state, and FICA taxes in all 50 states.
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
          <a href="https://www.irs.gov/publications/p587" {...ext} style={{ color: '#2563eb' }}>IRS Publication 587 (2025), Business Use of Your Home</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/publications/p529" {...ext} style={{ color: '#2563eb' }}>IRS Publication 529 (12/2026), Miscellaneous Deductions</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/newsroom/understanding-the-working-families-tax-cuts-individual-tax-provisions-youtube-video-text-script" {...ext} style={{ color: '#2563eb' }}>IRS, Understanding the Working Families Tax Cuts: Individual Tax Provisions (transcript)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/publications/p15" {...ext} style={{ color: '#2563eb' }}>IRS Publication 15, Employer&rsquo;s Tax Guide, section 5: accountable and nonaccountable plans</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/forms-pubs/about-form-8829" {...ext} style={{ color: '#2563eb' }}>IRS, About Form 8829, Expenses for Business Use of Your Home</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/taxtopics/tc554" {...ext} style={{ color: '#2563eb' }}>IRS Topic 554, Self-Employment Tax (92.35% base)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes" {...ext} style={{ color: '#2563eb' }}>IRS, Self-Employment Tax (Social Security and Medicare Taxes)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/newsroom/qualified-business-income-deduction" {...ext} style={{ color: '#2563eb' }}>IRS, Qualified Business Income Deduction</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" {...ext} style={{ color: '#2563eb' }}>IRS Rev. Proc. 2025-32, 2026 tax brackets and standard deduction</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.ftb.ca.gov/forms/2025/2025-540-ca-instructions.html" {...ext} style={{ color: '#2563eb' }}>California FTB, 2025 Instructions for Schedule CA (540)</a>
        </li>
        <li style={{ marginBottom: '0.375rem' }}>
          <a href="https://www.tax.ny.gov/forms/current-forms/it/it196i.htm" {...ext} style={{ color: '#2563eb' }}>New York State, 2025 Instructions for Form IT-196, Itemized Deductions</a>
        </li>
      </ul>

      <ArticleFooter current="home-office-deduction-2026" />
    </article>
  )
}
