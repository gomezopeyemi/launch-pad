'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface HeroProps {
  badge?: string;
  headline: string;
  subheadline: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
  // Highlight a keyword in the headline with accent color
  accentWord?: string;
}

/**
 * Hero — the first section every visitor sees.
 * Customize via props; the accent color auto-inherits from your CSS theme.
 */
export function Hero({
  badge,
  headline,
  subheadline,
  ctaPrimary,
  ctaSecondary,
  accentWord,
}: HeroProps) {
  // If accentWord is set, split the headline around it for colorization
  const parts = accentWord
    ? headline.split(accentWord)
    : [headline];

  return (
    <section className="relative overflow-hidden pt-20 pb-24 hero-glow">
      <div className="max-w-4xl mx-auto px-6 text-center">

        {/* Optional badge chip */}
        {badge && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <span
              className="text-sm font-medium px-4 py-1.5 rounded-full border"
              style={{
                backgroundColor: 'var(--color-accent-light)',
                borderColor: 'var(--color-accent)',
                color: 'var(--color-accent)',
              }}
            >
              {badge}
            </span>
          </motion.div>
        )}

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08] mb-6"
          style={{ color: 'var(--color-text)' }}
        >
          {accentWord ? (
            <>
              {parts[0]}
              <span style={{ color: 'var(--color-accent)' }}>{accentWord}</span>
              {parts[1]}
            </>
          ) : (
            headline
          )}
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-xl sm:text-2xl max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: 'var(--color-text-muted)' }}
        >
          {subheadline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href={ctaPrimary.href}
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-base text-white transition-all hover:scale-[1.02] active:scale-[0.98] hover:opacity-90"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            {ctaPrimary.label}
          </Link>

          {ctaSecondary && (
            <Link
              href={ctaSecondary.href}
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-base transition-all hover:scale-[1.02] active:scale-[0.98]"
              style={{
                backgroundColor: 'var(--color-bg-muted)',
                color: 'var(--color-text)',
                border: '1px solid var(--color-border)',
              }}
            >
              {ctaSecondary.label}
            </Link>
          )}
        </motion.div>
      </div>
    </section>
  );
}
