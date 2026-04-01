'use client';

import { motion } from 'framer-motion';

interface PricingTier {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  cta: string;
  href: string;
  highlighted?: boolean; // The "recommended" tier
}

interface PricingProps {
  headline?: string;
  subheadline?: string;
  tiers: PricingTier[];
}

/**
 * Pricing — show your plans. The highlighted tier gets a subtle accent border.
 */
export function Pricing({
  headline = 'Simple, honest pricing',
  subheadline,
  tiers,
}: PricingProps) {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>
            {headline}
          </h2>
          {subheadline && (
            <p className="text-lg" style={{ color: 'var(--color-text-muted)' }}>
              {subheadline}
            </p>
          )}
        </motion.div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative flex flex-col p-7 rounded-2xl border"
              style={{
                backgroundColor: tier.highlighted
                  ? 'var(--color-accent-light)'
                  : 'var(--color-bg-subtle)',
                borderColor: tier.highlighted
                  ? 'var(--color-accent)'
                  : 'var(--color-border)',
              }}
            >
              {/* Recommended badge */}
              {tier.highlighted && (
                <span
                  className="absolute -top-3 left-6 text-xs font-semibold px-3 py-1 rounded-full text-white"
                  style={{ backgroundColor: 'var(--color-accent)' }}
                >
                  Recommended
                </span>
              )}

              {/* Tier info */}
              <div className="mb-6">
                <p className="font-semibold text-sm mb-1" style={{ color: 'var(--color-text-muted)' }}>
                  {tier.name}
                </p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold" style={{ color: 'var(--color-text)' }}>
                    {tier.price}
                  </span>
                  {tier.period && (
                    <span className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                      {tier.period}
                    </span>
                  )}
                </div>
                <p className="text-sm mt-2" style={{ color: 'var(--color-text-muted)' }}>
                  {tier.description}
                </p>
              </div>

              {/* Feature list */}
              <ul className="flex-1 space-y-3 mb-8">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm" style={{ color: 'var(--color-text)' }}>
                    <span style={{ color: 'var(--color-accent)' }}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={tier.href}
                className="text-center px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
                style={tier.highlighted ? {
                  backgroundColor: 'var(--color-accent)',
                  color: '#ffffff',
                } : {
                  backgroundColor: 'var(--color-bg-muted)',
                  color: 'var(--color-text)',
                  border: '1px solid var(--color-border)',
                }}
              >
                {tier.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
