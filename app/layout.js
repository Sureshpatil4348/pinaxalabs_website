import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata = {
  title: 'Pinaxa Labs — The intelligence layer for cross-border treasury',
  description:
    'Pinaxa is building the AI-native treasury platform that reads every cross-border transaction, picks the optimal hedge, and executes it autonomously. Pre-launch. Bengaluru, India.',
  openGraph: {
    title: 'Pinaxa Labs — AI-Native Cross-Border Treasury, In Build',
    description:
      'Building the intelligence layer that hedges every cross-border transaction autonomously. Eliminate the 3–7% FX leakage on your P&L.',
    siteName: 'Pinaxa Labs',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-navy text-cream antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
