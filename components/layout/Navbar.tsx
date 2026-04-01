'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { motion, AnimatePresence } from 'framer-motion';

// Color preset options
const COLOR_PRESETS = [
  { id: 'blue',   label: 'Startup Blue',   color: '#2563eb' },
  { id: 'hacker', label: 'Hacker Green',   color: '#22c55e' },
  { id: 'sunset', label: 'Sunset Orange',  color: '#f97316' },
];

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [activePreset, setActivePreset] = useState('blue');
  const [menuOpen, setMenuOpen] = useState(false);

  // Avoid hydration mismatch — only render theme UI on client
  useEffect(() => { setMounted(true); }, []);

  // Apply the color preset to <html> as data-theme
  const applyPreset = (id: string) => {
    setActivePreset(id);
    const html = document.documentElement;
    if (id === 'blue') {
      html.removeAttribute('data-theme');
    } else {
      html.setAttribute('data-theme', id);
    }
  };

  return (
    <nav
      className="sticky top-0 z-50 border-b backdrop-blur-lg"
      style={{
        backgroundColor: 'rgba(var(--color-bg), 0.8)',
        borderColor: 'var(--color-border)',
        // Safari backdrop-filter fix:
        WebkitBackdropFilter: 'blur(12px)',
      }}
    >
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-lg" style={{ color: 'var(--color-text)' }}>
          <span className="text-xl">🚀</span>
          <span>LaunchPad</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden sm:flex items-center gap-6">
          <Link href="/dashboard" className="text-sm font-medium hover:opacity-70 transition-opacity" style={{ color: 'var(--color-text-muted)' }}>
            Templates
          </Link>
          <Link href="/startup-mode" className="text-sm font-medium hover:opacity-70 transition-opacity" style={{ color: 'var(--color-text-muted)' }}>
            Startup Mode
          </Link>
        </div>

        {/* Right side controls */}
        <div className="flex items-center gap-3">

          {/* Color preset swatches */}
          {mounted && (
            <div className="hidden sm:flex items-center gap-1.5">
              {COLOR_PRESETS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => applyPreset(p.id)}
                  title={p.label}
                  className="w-4 h-4 rounded-full border-2 transition-transform hover:scale-110"
                  style={{
                    backgroundColor: p.color,
                    borderColor: activePreset === p.id ? p.color : 'transparent',
                    outline: activePreset === p.id ? `2px solid ${p.color}` : 'none',
                    outlineOffset: '2px',
                  }}
                />
              ))}
            </div>
          )}

          {/* Dark mode toggle */}
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-base transition-colors hover:scale-105"
              style={{
                backgroundColor: 'var(--color-bg-muted)',
                color: 'var(--color-text)',
              }}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
          )}

          {/* CTA button */}
          <Link
            href="/startup-mode"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all hover:scale-[1.02]"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            Get started
          </Link>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="sm:hidden w-9 h-9 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: 'var(--color-bg-muted)', color: 'var(--color-text)' }}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="sm:hidden border-t px-6 py-4 flex flex-col gap-4"
            style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-bg)' }}
          >
            <Link href="/dashboard" onClick={() => setMenuOpen(false)} style={{ color: 'var(--color-text)' }}>Templates</Link>
            <Link href="/startup-mode" onClick={() => setMenuOpen(false)} style={{ color: 'var(--color-text)' }}>Startup Mode</Link>
            <Link href="/startup-mode" onClick={() => setMenuOpen(false)} className="px-4 py-2 rounded-lg text-sm font-semibold text-white text-center" style={{ backgroundColor: 'var(--color-accent)' }}>
              Get started
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
