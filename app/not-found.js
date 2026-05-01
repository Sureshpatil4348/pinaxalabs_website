import PageShell from '../components/site/PageShell';
import JoinButton from '../components/early-access/JoinButton';
import Link from 'next/link';

export const metadata = {
  title: '404 — Pinaxa Labs',
};

export default function NotFound() {
  return (
    <PageShell>
      <section className="section-container min-h-[60vh] flex flex-col justify-center">
        <span className="font-mono text-green text-2xs tracking-[0.2em] uppercase mb-6 block">
          404
        </span>
        <h1
          className="text-cream font-bold tracking-[-0.04em] leading-[1.02] mb-6"
          style={{ fontSize: 'clamp(2.2rem, 5vw, 4.5rem)', maxWidth: '800px' }}
        >
          This page doesn't exist. Your FX losses, unfortunately, still do.
        </h1>
        <p className="lead max-w-lg mb-10">
          Head back to <Link href="/" className="text-green hover:underline">pinaxalabs.com</Link> or join the early access list so we can fix the latter.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/" className="btn-primary px-7 py-3 text-sm">
            Back to home
          </Link>
          <JoinButton className="btn-secondary px-7 py-3 text-sm" />
        </div>
      </section>
    </PageShell>
  );
}
