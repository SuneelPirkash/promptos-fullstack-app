import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PromptOS App — Full-Stack App',
  description: 'Built autonomously with PromptOS Next.js & Supabase full-stack engine.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100 min-h-screen antialiased">
        <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-emerald-400"></span>
            <span className="font-bold text-white tracking-tight">PromptOS App</span>
          </div>
          <span className="text-xs text-slate-400 font-mono">Next.js 15 · Supabase RLS</span>
        </header>
        <main className="p-6 max-w-5xl mx-auto">{children}</main>
      </body>
    </html>
  );
}
