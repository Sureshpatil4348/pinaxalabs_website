import PageShell from '../../components/site/PageShell';

export const metadata = {
  title: 'Platform — Pinaxa Labs',
  description:
    'A centralized intelligence layer between your ERP and global FX rails. Ingest, decide, execute, account — fully automated.',
};

const ARCH_BLOCKS = [
  {
    label: 'Input layer · Source systems',
    title: 'SAP · Oracle · NetSuite · Tally · Bank statements · Invoicing tools · Custom APIs',
    color: 'border-muted/30',
  },
  {
    label: 'Pinaxa intelligence layer · AI hedging engine',
    title: 'Exposure aggregation · Strategy selection · Autonomous execution · IFRS 9 / ASC 815',
    color: 'border-green/30',
    highlight: true,
  },
  {
    label: 'Execution rails · FX venues & banks',
    title: 'AD-I banks · Bloomberg FXGO · 360T · Multi-bank RFQ · Forwards · Options · Swaps',
    color: 'border-muted/30',
  },
];

const CAPABILITIES = [
  {
    step: '01',
    title: 'Exposure Intelligence',
    body: "Real-time aggregation across every entity, every currency, and every transaction type. From a single $5,000 invoice to a $50M crude purchase, Pinaxa will reconcile your ERP, bank statements, and invoicing tools into a single live view of net exposure — forecast 1, 7, 30, 90, and 180 days forward.",
  },
  {
    step: '02',
    title: 'Strategy Engine',
    body: "A per-transaction evaluation on amount, currency pair, tenure, live volatility, correlation, and cost-of-carry. The engine will choose between forwards, options, swaps, structured collars, or natural hedge — backtested against ten years of EM and G10 currency data, and constrained by your board-approved hedge policy.",
  },
  {
    step: '03',
    title: 'Autonomous Execution',
    body: "Multi-bank RFQ in seconds across your AD-I bank panel. Best-execution scorecard on every trade — spread vs. mid, response latency, hit rate. One-click override for the treasurer; full straight-through processing for routine flow. Settlement instructions auto-generated and pushed to the booking bank.",
  },
  {
    step: '04',
    title: 'Accounting & Audit',
    body: "IFRS 9 and ASC 815 hedge documentation generated at the moment a trade is booked. Effectiveness testing automated. Every decision logged with the input data, model version, and counterparty response — so your audit trail is immutable, exportable, and regulator-ready.",
  },
];

const PHASES = [
  { phase: 'Discovery', duration: 'Week 1', outcome: 'Exposure mapping, policy capture, integration scoping.' },
  { phase: 'Connect', duration: 'Weeks 2–3', outcome: 'ERP and banking connectors deployed. Historical data backfilled.' },
  { phase: 'Calibrate', duration: 'Week 4', outcome: 'AI runs in shadow mode against your last four quarters of FX flow.' },
  { phase: 'Go-live', duration: 'Weeks 5–6', outcome: 'Phased autonomous execution. The treasurer keeps override at all times.' },
];

export default function Platform() {
  return (
    <PageShell>
      {/* ── ARCHITECTURE ─────────────────────────────────────────── */}
      <section className="section-container border-t border-navy-border py-12 md:py-16">
        <span className="eyebrow">The architecture</span>
        <h2 className="h2 mb-12">How Pinaxa will sit inside your treasury stack.</h2>

        <div className="max-w-2xl mx-auto">
          {ARCH_BLOCKS.map((block, i) => (
            <div key={i}>
              <div
                className={`rounded-2xl p-7 border ${block.color} ${
                  block.highlight
                    ? 'bg-green-dim'
                    : 'bg-navy-card'
                }`}
              >
                <span className={`eyebrow ${block.highlight ? 'text-green' : 'text-muted'}`}>
                  {block.label}
                </span>
                <p className="text-cream font-semibold text-base leading-relaxed mt-1">
                  {block.title}
                </p>
              </div>
              {i < ARCH_BLOCKS.length - 1 && (
                <div className="flex items-center justify-center py-3">
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-px h-6 bg-green/30" />
                    <span className="text-green text-lg">↓</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <p className="font-mono text-xs text-muted italic mt-8">
          Bank-agnostic by design. Pinaxa will route hedges through your existing banking relationships — complement, not threat.
        </p>
      </section>

      {/* ── CAPABILITIES ─────────────────────────────────────────── */}
      <section className="section-container border-t border-navy-border py-12 md:py-16">
        <span className="eyebrow">The closed loop</span>
        <h2 className="h2 mb-12">What each layer of Pinaxa will do.</h2>

        <div className="grid md:grid-cols-2 gap-4">
          {CAPABILITIES.map(({ step, title, body }) => (
            <article key={step} className="card">
              <span className="font-mono text-green text-xs font-bold mb-3 block">{step}</span>
              <h3 className="h3 text-lg mb-3">{title}</h3>
              <p className="text-cream-muted text-sm leading-relaxed">{body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── DEPLOYMENT ───────────────────────────────────────────── */}
      <section className="section-container border-t border-navy-border py-12 md:py-16">
        <span className="eyebrow">Rollout by design</span>
        <h2 className="h2 mb-12">Live in weeks, not quarters.</h2>

        <div className="rounded-2xl border border-navy-border overflow-hidden">
          <table className="data-table">
            <thead>
              <tr>
                <th>Phase</th>
                <th>Duration</th>
                <th>Outcome</th>
              </tr>
            </thead>
            <tbody>
              {PHASES.map(({ phase, duration, outcome }) => (
                <tr key={phase}>
                  <td className="highlight">{phase}</td>
                  <td className="font-mono text-sm text-cream-muted">{duration}</td>
                  <td>{outcome}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="font-mono text-2xs text-muted mt-5 italic">
          This is the deployment model Pinaxa is being engineered for. Real-world timelines will vary by client complexity.
        </p>
      </section>
    </PageShell>
  );
}
