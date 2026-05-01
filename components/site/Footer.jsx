import Link from 'next/link';

export default function Footer() {
  return (
    <>
      {/* Main footer */}
      <footer className="border-t border-navy-border">
        <div className="max-w-content mx-auto px-6 md:px-10 py-12 md:py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {/* Brand col */}
            <div className="col-span-2 md:col-span-1">
              <p className="font-bold text-cream tracking-[-0.02em] text-base mb-2">
                Pinaxa<span className="text-green">Labs</span>
              </p>
              <p className="text-muted text-sm leading-relaxed">
                The intelligence layer for cross-border treasury.
              </p>
            </div>

            {/* Company */}
            <div className="flex flex-col gap-3">
              <p className="font-mono text-2xs text-muted tracking-widest uppercase">Company</p>
              <Link href="/platform" className="text-sm text-cream-muted hover:text-cream transition-colors">Platform</Link>
              <Link href="/why-pinaxa" className="text-sm text-cream-muted hover:text-cream transition-colors">Why Pinaxa</Link>
            </div>

            {/* Connect */}
            <div className="flex flex-col gap-3">
              <p className="font-mono text-2xs text-muted tracking-widest uppercase">Connect</p>
              <a
                href="mailto:support@pinaxalabs.com"
                className="text-sm text-cream-muted hover:text-green transition-colors"
              >
                support@pinaxalabs.com
              </a>
              <a
                href="https://www.linkedin.com/in/sureshpatil43/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-cream-muted hover:text-green transition-colors"
              >
                LinkedIn
              </a>
            </div>

            {/* Legal */}
            <div className="flex flex-col gap-3">
              <p className="font-mono text-2xs text-muted tracking-widest uppercase">Legal</p>
              <Link href="/privacy" className="text-sm text-cream-muted hover:text-cream transition-colors">Privacy</Link>
              <Link href="/terms" className="text-sm text-cream-muted hover:text-cream transition-colors">Terms</Link>
            </div>
          </div>

          <div className="border-t border-navy-border pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
            <p className="text-muted text-xs">
              253, SMT Rukkavva Junnur, Mudhol — 587313, Karnataka, India
            </p>
            <p className="text-muted text-xs">
              © 2026 Pinaxa Labs Pvt Ltd. Made in Bengaluru.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
