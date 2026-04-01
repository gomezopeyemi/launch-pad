'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

// ─── Template Registry ────────────────────────────────────────
const TEMPLATES = [
  {
    id: 'saas',
    name: 'SaaS',
    emoji: '💼',
    description: 'Clean, conversion-focused layout for software products. Pricing, features, social proof — all built in.',
    tags: ['B2B', 'Software', 'Subscription'],
    color: '#2563eb',
    href: '/templates/saas',
  },
  {
    id: 'ai',
    name: 'AI Product',
    emoji: '🤖',
    description: 'Dark, sleek template for AI tools. Perfect for waitlists, demos, and early-access launches.',
    tags: ['AI/ML', 'Waitlist', 'Tech'],
    color: '#8b5cf6',
    href: '/templates/ai-product',
  },
  {
    id: 'personal',
    name: 'Personal Startup',
    emoji: '🌱',
    description: 'Warm, founder-forward design. Great for solo products, indie hacks, and passion projects.',
    tags: ['Solo Founder', 'Indie', 'Personal'],
    color: '#f97316',
    href: '/templates/personal',
  },
];

export default function DashboardPage() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-bg)' }}>
      <Navbar />

      <main className="max-w-5xl mx-auto px-6 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>
            Choose a template
          </h1>
          <p className="text-lg" style={{ color: 'var(--color-text-muted)' }}>
            Pick a starting point and make it yours. Or use{' '}
            <Link href="/startup-mode" style={{ color: 'var(--color-accent)' }} className="underline underline-offset-2">
              Startup Mode
            </Link>{' '}
            to generate one from scratch.
          </p>
        </motion.div>

        {/* Template cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEMPLATES.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.09 }}
              onHoverStart={() => setHoveredId(t.id)}
              onHoverEnd={() => setHoveredId(null)}
            >
              <Link href={t.href} className="block group">
                <div
                  className="rounded-2xl border overflow-hidden transition-all duration-300"
                  style={{
                    borderColor: hoveredId === t.id ? t.color : 'var(--color-border)',
                    transform: hoveredId === t.id ? 'translateY(-4px)' : 'none',
                    boxShadow: hoveredId === t.id ? `0 20px 40px -10px ${t.color}30` : 'none',
                  }}
                >
                  {/* Thumbnail / color block */}
                  <div
                    className="h-40 flex items-center justify-center text-5xl"
                    style={{ backgroundColor: t.color + '15' }}
                  >
                    {t.emoji}
                  </div>

                  {/* Info */}
                  <div
                    className="p-5"
                    style={{ backgroundColor: 'var(--color-bg-subtle)' }}
                  >
                    <h3 className="font-bold text-lg mb-1" style={{ color: 'var(--color-text)' }}>
                      {t.name}
                    </h3>
                    <p className="text-sm mb-4" style={{ color: 'var(--color-text-muted)' }}>
                      {t.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {t.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-1 rounded-full font-medium"
                          style={{
                            backgroundColor: t.color + '15',
                            color: t.color,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* CTA row */}
                    <div className="flex items-center justify-between">
                      <span
                        className="text-sm font-semibold"
                        style={{ color: t.color }}
                      >
                        Use template →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}

          {/* "Start from scratch" card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link href="/startup-mode" className="block h-full">
              <div
                className="rounded-2xl border-2 border-dashed h-full flex flex-col items-center justify-center gap-4 p-8 text-center transition-all hover:-translate-y-1 min-h-[280px]"
                style={{ borderColor: 'var(--color-border)' }}
              >
                <div className="text-4xl">⚡</div>
                <div>
                  <h3 className="font-bold text-lg mb-1" style={{ color: 'var(--color-text)' }}>
                    Startup Mode
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                    Answer 5 questions. Get a custom landing page generated just for you.
                  </p>
                </div>
                <span
                  className="text-sm font-semibold"
                  style={{ color: 'var(--color-accent)' }}
                >
                  Try it free →
                </span>
              </div>
            </Link>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
