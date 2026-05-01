import PageShell from '../../components/site/PageShell';

export const metadata = {
  title: 'About — Pinaxa Labs',
  description:
    'Pinaxa Labs is building the AI-native treasury platform for cross-border businesses. Headquartered in Bengaluru, India.',
};

export default function About() {
  return (
    <PageShell>
      <section className="section-container">
        <span className="eyebrow">Company</span>
        <h1 className="h1 mb-6">About Pinaxa Labs</h1>
        <div className="max-w-2xl space-y-6 text-cream-muted text-sm leading-relaxed">
          <p>
            Pinaxa Labs is building the intelligence layer for cross-border treasury — an AI-native
            platform that reads every transaction, selects the optimal hedge, and executes it
            autonomously.
          </p>
          <p>
            We are pre-launch, headquartered in Bengaluru, India, and focused on global businesses
            that run on SAP, Oracle, NetSuite, Tally, and AD–I bank rails.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
