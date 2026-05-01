import PageShell from '../components/site/PageShell';
import TerminalMockup from '../components/visuals/TerminalMockup';
import JoinButton from '../components/early-access/JoinButton';
import Link from 'next/link';

export const metadata = {
  title: 'Pinaxa Labs — AI-Native Cross-Border Treasury, In Build',
  description:
    'Building the intelligence layer that hedges every cross-border transaction autonomously. Eliminate the 3–7% FX leakage on your P&L.',
};

export default function Home() {
  return (
    <PageShell>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="section-container pb-0 pt-16 md:pt-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-w-0">
          {/* Left */}
          <div className="min-w-0">
            <span className="eyebrow">Pinaxa Labs · Built For Global Businesses</span>
            <h2 className="h2 max-w-2xl mt-2 mb-6">
              The intelligence layer for cross-border treasury.
            </h2>
            <p className="lead max-w-lg">
              Global businesses silently bleed 3–7% of every cross-border transaction to FX volatility. We are building the AI-native treasury platform that reads every transaction, picks the optimal hedge, and executes it autonomously — closing the gap between trade and settlement.
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-8">
              <JoinButton className="btn-primary px-7 py-3.5 text-sm" />
              <Link href="/platform" className="btn-secondary px-7 py-3.5 text-sm">
                See what we're building →
              </Link>
            </div>
          
          </div>

          {/* Terminal — one instance for all breakpoints (avoids duplicate timers / hidden-subtree issues) */}
          <div className="w-full min-w-0 max-w-xl mx-auto lg:mx-0 lg:justify-self-end">
            <TerminalMockup />
          </div>
        </div>
      </section>

      {/* ── THE PROBLEM ──────────────────────────────────────────── */}
      <section className="section-container py-12 md:py-16">
        <div className="mb-14">
          <span className="eyebrow">The 3–7% margin you can't see</span>
          <h2 className="h2">Treasury still moves at the speed of spreadsheets. The market doesn't.</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              stat: '1–4%',
              title: 'Bank FX margins',
              body: 'Spreads charged on every conversion. SMEs pay up to 25× more than large corporates.',
            },
            {
              stat: '~50%',
              title: 'Of corporate FX exposure sits unhedged globally',
              body: 'Cash-constrained firms hedge only 20%.',
            },
            {
              stat: '80%',
              title: 'Of treasurers still run FX forecasting on spreadsheets',
              body: 'Fewer than 1 in 10 have moved AI from pilot to production.',
            },
          ].map(({ stat, title, body }) => (
            <article key={title} className="card flex flex-col gap-3">
              <span className="stat-number">{stat}</span>
              <h3 className="h3 text-base">{title}</h3>
              <p className="text-cream-muted text-sm leading-relaxed">{body}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 p-6 md:p-8 rounded-2xl border border-[rgba(99,77,117,0.02)] bg-[rgba(218,236,229,0.12)]">
          <p
            className="text-[rgba(205,216,218,1)] font-bold tracking-[-0.025em] leading-tight"
            style={{ fontSize: 'clamp(1.4rem, 3vw, 2.2rem)' }}
          >
            3–7% of every cross-border transaction is silently lost. No incumbent has solved this at scale.
          </p>
        </div>
        <p className="font-mono text-2xs text-muted mt-4">
          Sources: Kyriba Currency Impact Report · Wise G20 Report 2025 · Citi Treasury Diagnostics · Coalition Greenwich 2025
        </p>
      </section>

      {/* ── WHY NOW ──────────────────────────────────────────────── */}
      <section className="section-container border-t border-navy-border py-12 md:py-16">
        <div className="mb-12">
          <span className="eyebrow">Why now</span>
          <h2 className="h2 max-w-2xl">A regulatory mandate is forming around a market that has tripled.</h2>
        </div>

        {/* Big stat tiles */}
        <div className="grid md:grid-cols-3 gap-4 mb-10">
          {[
            { stat: '$31.7T', label: 'B2B cross-border flow today, projected to reach $50T by 2032' },
            { stat: '$60B', label: "India's daily FX turnover — doubled from $32B in just 4 years" },
            { stat: '32%', label: 'YoY surge in Indian importer hedging in 2025' },
          ].map(({ stat, label }) => (
            <article key={stat} className="card text-center py-10">
              <span className="font-mono text-green font-bold leading-none block mb-4"
                style={{ fontSize: 'clamp(2.5rem, 4.5vw, 3.75rem)' }}>
                {stat}
              </span>
              <p className="text-cream-muted text-sm leading-relaxed">{label}</p>
            </article>
          ))}
        </div>

        {/* Three forces */}
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              num: '01',
              title: 'Regulatory tailwind',
              body: "RBI's UFCE Directions impose a 25-percentage-point risk-weight penalty on banks lending to underhedged corporates. NCAER (2025) has formally recommended mandatory minimum hedge ratios, modelled on Brazil and Indonesia.",
            },
            {
              num: '02',
              title: 'AI inflection',
              body: 'Fewer than 1 in 10 treasurers have moved AI from pilot to production. 80% still run FX forecasting on spreadsheets. The window to ship an AI-native treasury layer is open today.',
            },
            {
              num: '03',
              title: 'Volume explosion',
              body: "India's cross-border trade alone is $1.74T annually. Mid-market firms — too big to ignore FX, too small to staff a quant team — have no purpose-built tool today.",
            },
          ].map(({ num, title, body }) => (
            <article key={num} className="card">
              <span className="font-mono text-green text-sm font-bold mb-3 block">{num}</span>
              <h3 className="h3 text-base mb-2">{title}</h3>
              <p className="text-cream-muted text-sm leading-relaxed">{body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── WHAT WE'RE BUILDING ──────────────────────────────────── */}
      <section className="section-container border-t border-navy-border py-12 md:py-16">
        <div className="mb-14">
          <span className="eyebrow">Our approach</span>
          <h2 className="h2">One platform. Every transaction. Every currency. Fully automated.</h2>
        </div>

        {/* 4-step loop */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              step: '01',
              title: 'Ingest',
              body: 'Every cross-border transaction streamed from ERP, invoicing, or banking feeds — invoices, fuel, components, commodities.',
            },
            {
              step: '02',
              title: 'Decide',
              body: 'AI evaluates amount, currency pair, tenure and live market data. Selects forwards, options, swaps, or natural hedge.',
            },
            {
              step: '03',
              title: 'Execute',
              body: 'Multi-bank RFQ routed in seconds. Pinaxa books the hedge through the client\'s existing banking rails.',
            },
            {
              step: '04',
              title: 'Account',
              body: 'IFRS 9 / ASC 815 hedge accounting and exposure analytics produced automatically — audit-ready.',
            },
          ].map(({ step, title, body }, i) => (
            <article
              key={step}
              className="card relative overflow-hidden"
              style={{
                borderTop: i === 0 || i === 2 ? '2px solid rgba(0,208,132,0.3)' : undefined,
              }}
            >
              <span className="font-mono text-3xl font-bold text-green/20 leading-none mb-4 block">
                {step}
              </span>
              <h3 className="h3 text-lg mb-2">{title}</h3>
              <p className="text-cream-muted text-sm leading-relaxed">{body}</p>
              {/* connector arrow */}
              {i < 3 && (
                <span className="hidden lg:block absolute -right-2.5 top-1/2 -translate-y-1/2 text-green/40 text-lg z-10">
                  →
                </span>
              )}
            </article>
          ))}
        </div>

        <p className="font-mono text-xs text-muted mt-6 italic">
          Bank-agnostic by design. We are building Pinaxa to route hedges through clients' existing banking relationships — complement, not threat.
        </p>
      </section>

      {/* ── DIFFERENTIATORS ──────────────────────────────────────── */}
      <section className="section-container border-t border-navy-border py-12 md:py-16">
        <div className="mb-12">
          <span className="eyebrow">Why Pinaxa</span>
          <h2 className="h2 max-w-2xl">
            The only AI-native platform being built to <em className="not-italic text-green">hedge</em> exposure — not just record it.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              num: '01',
              title: 'AI-native, not AI-bolted',
              body: 'We are building ground-up with intelligence at the core. Legacy TMS retrofit AI on top of record-keeping systems built two decades ago.',
            },
            {
              num: '02',
              title: 'Execution included',
              body: 'Kantox automates currency management. Kyriba tracks exposure. Pinaxa is being built as the only unified flow from invoice ingestion to hedge execution.',
            },
            {
              num: '03',
              title: 'India-first, EM-priced',
              body: 'INR-centric flows, native AD-I bank rails, RBI-aligned. Built for the $80–250K ACV range vs. Kyriba\'s $50K–$1M+ with 6–12 month rollouts.',
            },
            {
              num: '04',
              title: 'Every cross-border transaction',
              body: 'Designed to hedge the full spectrum — invoices, fuel procurement, commodity buys, component imports, royalty payments. Not just invoices.',
            },
            {
              num: '05',
              title: 'Bank-agnostic, not bank-captive',
              body: "Routes through the client's existing banking relationships. We are building to sell through banks, not against them.",
            },
            {
              num: '06',
              title: 'Regulatory alignment',
              body: 'RBI is moving toward mandatory hedging. Pinaxa is being built as the infrastructure that makes compliance automatic instead of manual.',
            },
          ].map(({ num, title, body }) => (
            <article key={num} className="card">
              <span className="font-mono text-green text-xs font-bold mb-3 block">{num}</span>
              <h3 className="h3 text-base mb-2">{title}</h3>
              <p className="text-cream-muted text-sm leading-relaxed">{body}</p>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
