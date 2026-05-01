'use client';

import { useEffect, useRef, useState } from 'react';

export default function EarlyAccessModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const panelRef = useRef(null);
  const firstInputRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isOpen) {
      root.style.overflow = 'hidden';
      setTimeout(() => firstInputRef.current?.focus(), 50);
    } else {
      root.style.overflow = '';
    }
    return () => {
      root.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6"
      style={{ background: 'rgba(5,10,20,0.82)', backdropFilter: 'blur(6px)' }}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        ref={panelRef}
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-navy-card border border-navy-border rounded-3xl shadow-2xl"
        style={{ boxShadow: '0 32px 80px rgba(0,0,0,0.6)' }}
      >
        <div className="p-7 md:p-8">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-7">
            <div>
              <span className="eyebrow">Early access</span>
              <h2
                id="modal-title"
                className="text-cream font-bold tracking-[-0.03em] text-2xl md:text-3xl leading-tight"
              >
                Join the early access list.
              </h2>
            </div>
            <button
              onClick={onClose}
              aria-label="Close"
              className="flex-shrink-0 w-9 h-9 rounded-full border border-navy-border flex items-center justify-center text-muted hover:text-cream hover:border-green/40 transition-colors mt-1"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
          </div>

          {submitted ? (
            <div className="py-6 text-center">
              <div className="w-12 h-12 rounded-full bg-green-dim border border-green/30 flex items-center justify-center mx-auto mb-4">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 10l4 4 8-8" stroke="#00D084" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <p className="text-green font-semibold text-lg mb-2">You're on the list.</p>
              <p className="text-cream-muted text-sm leading-relaxed">
                Thanks. We will write personally as soon as we have something worth showing.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-cream tracking-wide">Full name</span>
                <input
                  ref={firstInputRef}
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className="w-full bg-navy border border-navy-border rounded-xl px-4 py-3 text-cream text-sm placeholder:text-muted focus:outline-none focus:border-green/50 transition-colors"
                  placeholder="Jane Smith"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-cream tracking-wide">Work email</span>
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="w-full bg-navy border border-navy-border rounded-xl px-4 py-3 text-cream text-sm placeholder:text-muted focus:outline-none focus:border-green/50 transition-colors"
                  placeholder="jane@company.com"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-cream tracking-wide">Company</span>
                <input
                  name="company"
                  type="text"
                  required
                  autoComplete="organization"
                  className="w-full bg-navy border border-navy-border rounded-xl px-4 py-3 text-cream text-sm placeholder:text-muted focus:outline-none focus:border-green/50 transition-colors"
                  placeholder="Acme Corp"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-cream tracking-wide">You are a…</span>
                <select
                  name="role"
                  required
                  className="w-full bg-navy border border-navy-border rounded-xl px-4 py-3 text-cream text-sm focus:outline-none focus:border-green/50 transition-colors appearance-none"
                  defaultValue=""
                >
                  <option value="" disabled>Select one</option>
                  <option>CFO</option>
                  <option>Treasurer</option>
                  <option>FX Operations</option>
                  <option>Bank Treasury</option>
                  <option>Investor</option>
                  <option>Other</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-cream tracking-wide">
                  One line on what you'd like to see Pinaxa solve first{' '}
                  <span className="text-muted font-normal">(optional)</span>
                </span>
                <textarea
                  name="priority"
                  rows={3}
                  className="w-full bg-navy border border-navy-border rounded-xl px-4 py-3 text-cream text-sm placeholder:text-muted focus:outline-none focus:border-green/50 transition-colors resize-none"
                  placeholder="e.g. hedge our USD/INR invoices automatically"
                />
              </label>

              <p className="text-muted text-xs leading-relaxed">
                By submitting, you agree to Pinaxa's Privacy Policy. We will only use this to update you on Pinaxa's progress.
              </p>

              <button type="submit" className="btn-primary w-full justify-center py-3.5 text-base mt-1">
                Join early access
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
