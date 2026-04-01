'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  headline?: string;
  items: FAQItem[];
}

/**
 * FAQ — answers common questions with a smooth accordion.
 * Click a question to expand the answer.
 */
export function FAQ({
  headline = 'Frequently asked questions',
  items,
}: FAQProps) {
  // Track which question is open (null = all closed)
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-24 px-6">
      <div className="max-w-2xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2
            className="text-3xl sm:text-4xl font-bold"
            style={{ color: 'var(--color-text)' }}
          >
            {headline}
          </h2>
        </motion.div>

        <div className="space-y-3">
          {items.map((item, i) => (
            <motion.div
              key={item.question}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="border rounded-xl overflow-hidden"
              style={{ borderColor: 'var(--color-border)' }}
            >
              {/* Question row */}
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left font-medium transition-colors hover:opacity-80"
                style={{
                  backgroundColor: open === i
                    ? 'var(--color-accent-light)'
                    : 'var(--color-bg-subtle)',
                  color: 'var(--color-text)',
                }}
              >
                <span>{item.question}</span>
                <span
                  className="text-lg ml-4 transition-transform duration-300"
                  style={{
                    transform: open === i ? 'rotate(45deg)' : 'rotate(0deg)',
                    color: 'var(--color-accent)',
                  }}
                >
                  +
                </span>
              </button>

              {/* Answer — animated expand/collapse */}
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p
                      className="px-5 pb-4 pt-1 text-sm leading-relaxed"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
