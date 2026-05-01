'use client';

const SUPPORT_GMAIL_COMPOSE_URL =
  'https://mail.google.com/mail/?view=cm&fs=1&to=' +
  encodeURIComponent('support@pinaxalabs.com');

export default function JoinButton({ className, children = 'Get in touch', variant = 'primary' }) {
  return (
    <button
      type="button"
      onClick={() => window.open(SUPPORT_GMAIL_COMPOSE_URL, '_blank', 'noopener,noreferrer')}
      className={className || (variant === 'primary' ? 'btn-primary' : 'btn-secondary')}
    >
      {children}
    </button>
  );
}
