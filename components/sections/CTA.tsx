'use client';

import { motion } from 'framer-motion';

interface CTAProps {
  headline: string;
  subheadline?: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

/**
 * CTA — the closing argument. Make them click.
 */
export function CTA({
  headline,
  subheadline,
  ctaLabel,
  ctaHref,
  secondaryLabel,
  secondaryHref,
}: CTAProps) {
  return (
    <section className="py-20 px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto text-center p-12 rounded-3xl border"
        style={{
          backgroundColor: 'var(--color-accent-light)',
          borderColor: 'var(--color-accent)',
        }}
      >
        <h2
          className="text-3xl sm:text-4xl font-bold mb-4"
          style={{ color: 'var(--color-text)' }}
        >
          {headline}
        </h2>

        {subheadline && (
          <p className="text-lg mb-8" style={{ color: 'var(--color-text-muted)' }}>
            {subheadline}
          </p>
        )}

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={ctaHref}
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-base text-white transition-all hover:scale-[1.02] active:scale-[0.98]"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            {ctaLabel}
          </a>

          {secondaryLabel && secondaryHref && (
            <a
              href={secondaryHref}
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-base transition-all hover:scale-[1.02]"
              style={{
                backgroundColor: 'var(--color-bg)',
                color: 'var(--color-text)',
                border: '1px solid var(--color-border)',
              }}
            >
              {secondaryLabel}
            </a>
          )}
        </div>
      </motion.div>
    </section>
  );
}
