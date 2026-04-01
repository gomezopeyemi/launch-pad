'use client';

import { motion } from 'framer-motion';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface FeaturesProps {
  headline?: string;
  subheadline?: string;
  features: Feature[];
  /** 2 or 3 columns */
  columns?: 2 | 3;
}

/**
 * Features — showcase what your product does.
 * Pass in an array of features with an icon, title, and description.
 */
export function Features({
  headline = 'Everything you need',
  subheadline,
  features,
  columns = 3,
}: FeaturesProps) {
  const gridClass = columns === 2
    ? 'grid-cols-1 sm:grid-cols-2'
    : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2
            className="text-3xl sm:text-4xl font-bold mb-4"
            style={{ color: 'var(--color-text)' }}
          >
            {headline}
          </h2>
          {subheadline && (
            <p className="text-lg max-w-xl mx-auto" style={{ color: 'var(--color-text-muted)' }}>
              {subheadline}
            </p>
          )}
        </motion.div>

        {/* Feature cards grid */}
        <div className={`grid ${gridClass} gap-5`}>
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="p-6 rounded-2xl border transition-all hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--color-bg-subtle)',
                borderColor: 'var(--color-border)',
              }}
            >
              {/* Icon with soft accent background */}
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-4"
                style={{ backgroundColor: 'var(--color-accent-light)' }}
              >
                {feature.icon}
              </div>

              <h3
                className="font-semibold text-lg mb-2"
                style={{ color: 'var(--color-text)' }}
              >
                {feature.title}
              </h3>

              <p
                className="text-sm leading-relaxed"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
