import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Digital Product Generator',
  description: 'Generate, refine, save, and export premium digital products for creators.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="mx-auto min-h-screen max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <header className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-full border border-white/60 bg-white/80 px-5 py-3 shadow-sm backdrop-blur">
            <Link href="/" className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-950">
              Digital Product Generator
            </Link>
            <nav className="flex items-center gap-3 text-sm font-medium text-slate-600">
              <Link href="/" className="rounded-full px-4 py-2 hover:bg-slate-100">Home</Link>
              <Link href="/dashboard" className="rounded-full bg-slate-950 px-4 py-2 text-white">Dashboard</Link>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
