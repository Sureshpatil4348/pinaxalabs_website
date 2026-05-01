import PageShell from '../../components/site/PageShell';

export const metadata = {
  title: 'Why Pinaxa — vs. Kyriba, Kantox, Bank FX Desks',
  description:
    'The only AI-native platform being built to hedge exposure, not just record it. See how Pinaxa is being designed against the alternatives.',
};

const COMPARISON = [
  {
    dimension: 'Intelligence',
    legacyTMS: 'Retrofitted AI',
    kantox: 'Rule-based',
    smb: 'Basic automation',
    bank: 'Human judgment',
    pinaxa: 'AI-native, ground-up',
  },
  {
    dimension: 'Execution',
    legacyTMS: 'Manual / separate',
    kantox: 'Partial',
    smb: 'Limited',
    bank: 'Manual, spread-loaded',
    pinaxa: 'Autonomous, end-to-end',
  },
  {
    dimension: 'Transaction scope',
    legacyTMS: 'Invoices only',
    kantox: 'Currency flows',
    smb: 'Invoices',
    bank: 'Ad-hoc',
    pinaxa: 'All cross-border',
  },
  {
    dimension: 'India / EM ready',
    legacyTMS: 'Minimal',
    kantox: 'None',
    smb: 'None',
    bank: 'INR-only desks',
    pinaxa: 'INR-first, RBI-aligned',
  },
  {
    dimension: 'Deployment',
    legacyTMS: '6–12 months',
    kantox: '3–6 months',
    smb: 'Weeks',
    bank: 'N/A',
    pinaxa: 'Weeks',
  },
  {
    dimension: 'Cost',
    legacyTMS: '$50K–$1M+',
    kantox: '$50–200K',
    smb: '$5–20K',
    bank: 'Hidden in spreads',
    pinaxa: '$80–250K, transparent',
  },
  {
    dimension: 'Mid-market fit',
    legacyTMS: 'Overbuilt',
    kantox: 'Partial',
    smb: 'Underbuilt',
    bank: 'Misaligned',
    pinaxa: 'Purpose-built',
  },
];

const SECTORS = [
  'Pharma', 'Auto & Components', 'Oil, Gas & Energy', 'IT Services',
  'Electronics', 'Chemicals', 'Textiles', 'Agro', 'Gems & Jewellery',
];

export default function WhyPinaxa() {
  return (
    <PageShell>
      {/* ── CATEGORY GAP ─────────────────────────────────────────── */}
      <section className="section-container py-12 md:py-16">
        <div className="mb-8">
          <span className="eyebrow">The gap in the market</span>
          <h1 className="h2 max-w-2xl">Three categories of tooling exist today. None of them solve the problem.</h1>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {[
            {
              title: 'Legacy Treasury Management Systems',
              body: 'Kyriba, FIS, GTreasury and ION are powerful record-keeping platforms — but they were built two decades ago to track exposure, not to hedge it. Implementations run 6–12 months and $50K–$1M+ per year. AI is being retrofitted, not built in. Mid-market enterprises are overbuilt for and underserved.',
            },
            {
              title: 'Currency-management point tools',
              body: 'Kantox (now inside BNP Paribas), AtlasFX, Bound, HedgeFlows. These automate parts of the workflow — pricing, payment, or risk analytics — but none combine ingestion, decisioning, execution, and accounting in a single AI-native flow. Most have minimal India and emerging-market presence.',
            },
            {
              title: 'Bank FX desks',
              body: 'The default "solution" for most mid-market companies today. Banks profit from the gap — charging SMEs up to 25× higher FX spreads than large corporates. Reactive, manual, and incentive-misaligned with the customer.',
            },
          ].map(({ title, body }) => (
            <article key={title} className="card">
              <h3 className="h3 text-base mb-3">{title}</h3>
              <p className="text-cream-muted text-sm leading-relaxed">{body}</p>
            </article>
          ))}
        </div>

        <div className="p-6 md:p-8 rounded-2xl border border-[rgba(208,215,213,0.2)] bg-[rgba(122,133,129,0.12)] text-white">
          <p className="text-[rgba(199,219,212,1)] font-bold text-xl md:text-2xl tracking-[-0.02em]">
            Pinaxa is being built to occupy the empty quadrant: AI-native, end-to-end, India-first, bank-agnostic.
          </p>
        </div>
      </section>

      {/* ── COMPARISON TABLE ─────────────────────────────────────── */}
      <section className="section-container border-t border-navy-border py-12 md:py-16">
        <div className="mb-8">
          <span className="eyebrow">Side by side</span>
          <h2 className="h2">How Pinaxa is being designed against the alternatives.</h2>
        </div>

        <div className="rounded-2xl border border-navy-border overflow-x-auto">
          <table className="data-table min-w-[800px]">
            <thead>
              <tr>
                <th>Dimension</th>
                <th>Legacy TMS</th>
                <th>Kantox</th>
                <th>SMB tools</th>
                <th>Bank FX desks</th>
                <th className="text-green">Pinaxa</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row) => (
                <tr key={row.dimension}>
                  <td className="text-cream font-medium text-sm">{row.dimension}</td>
                  <td className="text-xs">{row.legacyTMS}</td>
                  <td className="text-xs">{row.kantox}</td>
                  <td className="text-xs">{row.smb}</td>
                  <td className="text-xs">{row.bank}</td>
                  <td className="highlight text-sm font-semibold">{row.pinaxa}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="font-mono text-xs text-muted italic mt-5">
          We are building Pinaxa to sell through banks, not against them. That single architectural choice removes the largest sales blocker in treasury software.
        </p>
      </section>

      {/* ── STRUCTURAL ADVANTAGES ────────────────────────────────── */}
      <section className="section-container border-t border-navy-border py-12 md:py-16">
        <div className="mb-8">
          <span className="eyebrow">What makes Pinaxa structural</span>
          <h2 className="h2">Why this is a defensible category, not a feature.</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              num: '01',
              title: 'One platform, full loop',
              body: 'No other player combines transaction ingestion → AI strategy selection → autonomous execution → IFRS 9 / ASC 815 accounting in a single unified layer. Incumbents stitch two or three tools to achieve the same outcome — and still leave the treasurer in the loop on every decision.',
            },
            {
              num: '02',
              title: 'Bank-agnostic, not bank-captive',
              body: 'Kantox sits inside BNP Paribas. Kyriba partners with select banks. Pinaxa is being designed to route hedges to your existing banking panel — which is why banks will distribute us instead of fighting us. This single architectural choice removes the largest sales blocker in treasury software.',
            },
            {
              num: '03',
              title: 'Built for the $95B gap, not the $0 SMB',
              body: "The 1,700 listed multinationals Kyriba already serves report $95B in annual FX damage. The mid-market — companies with $100M to $1B in revenue and $50M to $500M in cross-border flow — bleeds proportionally more per dollar of revenue, with zero purpose-built tooling. That is Pinaxa's primary market.",
            },
          ].map(({ num, title, body }) => (
            <article key={num} className="card">
              <span className="font-mono text-green text-xs font-bold mb-3 block">{num}</span>
              <h3 className="h3 text-base mb-3">{title}</h3>
              <p className="text-cream-muted text-sm leading-relaxed">{body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── WHO WE BUILD FOR ─────────────────────────────────────── */}
      <section className="section-container border-t border-navy-border py-12 md:py-16">
        <div className="mb-8">
          <span className="eyebrow">Who we build for</span>
          <h2 className="h2">Mid-market enterprises with the volume to feel the pain — and no quant team.</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-4">
          {/* Buyer */}
          <article className="card">
            <h3 className="h3 text-sm text-green mb-4">The buyer</h3>
            <ul className="divide-y divide-navy-border">
              {['CFO (economic buyer)', 'Group Treasurer (champion)', 'FX Operations (user)'].map((item) => (
                <li key={item} className="py-3 text-cream-muted text-sm">{item}</li>
              ))}
            </ul>
          </article>

          {/* Company */}
          <article className="card">
            <h3 className="h3 text-sm text-green mb-4">The company</h3>
            <ul className="divide-y divide-navy-border">
              {[
                'Revenue $100M–$1B',
                'Cross-border flow $50M–$500M',
                "Today's tooling: Excel + bank desks",
                "Today's pain: 3–7% silent margin loss",
              ].map((item) => (
                <li key={item} className="py-3">
                  <span className="font-mono text-sm text-cream-muted">{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* Sectors */}
        <div className="card">
          <h3 className="h3 text-sm text-green mb-4">Sectors we will start with</h3>
          <div className="flex flex-wrap gap-2 mb-5">
            {SECTORS.map((s) => (
              <span key={s} className="tag">{s}</span>
            ))}
          </div>
          <p className="text-cream-muted text-sm leading-relaxed border-t border-navy-border pt-4">
            <strong className="text-cream font-medium">Geography we will expand into:</strong>{' '}
            India (HQ) → GCC → Singapore / SEA → EU (Phase 2)
          </p>
        </div>
      </section>
    </PageShell>
  );
}
