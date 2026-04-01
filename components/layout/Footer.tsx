import Link from 'next/link';

export function Footer() {
  return (
    <footer
      className="border-t py-12 px-6 mt-8"
      style={{ borderColor: 'var(--color-border)' }}
    >
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2 font-bold" style={{ color: 'var(--color-text)' }}>
          <span>🚀</span>
          <span>LaunchPad</span>
        </div>

        <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
          Built for founders who ship. © {new Date().getFullYear()} LaunchPad.
        </p>

        <div className="flex gap-6 text-sm" style={{ color: 'var(--color-text-muted)' }}>
          <Link href="/dashboard" className="hover:opacity-70 transition-opacity">Templates</Link>
          <Link href="/startup-mode" className="hover:opacity-70 transition-opacity">Startup Mode</Link>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:opacity-70 transition-opacity">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
