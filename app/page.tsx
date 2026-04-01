'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

// ─── Animation Variants ─────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

// ─── Feature Cards Data ─────────────────────────────────────
const features = [
  {
    icon: '⚡',
    title: 'Startup Mode',
    desc: 'Answer 5 questions. Get a full landing page in seconds. Ship before coffee gets cold.',
  },
  {
    icon: '🎨',
    title: 'Theme System',
    desc: 'Light/dark mode + color presets. Your brand, your vibe. Looks great everywhere.',
  },
  {
    icon: '📝',
    title: 'MDX Editing',
    desc: 'Edit content in markdown. Drop in React components. Full power, zero friction.',
  },
  {
    icon: '🚀',
    title: 'One-click Deploy',
    desc: 'Push to Vercel instantly. Your page is live in 30 seconds, not 30 days.',
  },
  {
    icon: '📐',
    title: 'Prebuilt Sections',
    desc: 'Hero, Features, Pricing, FAQ, Testimonials, CTA — all production-ready.',
  },
  {
    icon: '👁️',
    title: 'Live Preview',
    desc: 'See your changes in real-time. No guessing. No surprises.',
  },
];

// ─── Component ──────────────────────────────────────────────
export default function HomePage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-bg)' }}>
      <Navbar />

      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden pt-24 pb-20 hero-glow">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
          >
            {/* Badge */}
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 mb-6">
              <span
                className="text-sm font-medium px-4 py-1.5 rounded-full border"
                style={{
                  backgroundColor: 'var(--color-accent-light)',
                  borderColor: 'var(--color-accent)',
                  color: 'var(--color-accent)',
                }}
              >
                🎉 Now in public beta
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08] mb-6"
              style={{ color: 'var(--color-text)' }}
            >
              Ship your landing page{' '}
              <span style={{ color: 'var(--color-accent)' }}>today.</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={fadeUp}
              className="text-xl sm:text-2xl max-w-2xl mx-auto mb-10 leading-relaxed"
              style={{ color: 'var(--color-text-muted)' }}
            >
              LaunchPad helps early-stage founders build beautiful, converting
              landing pages — without fighting code or design tools.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                href="/startup-mode"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-base transition-all hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  backgroundColor: 'var(--color-accent)',
                  color: '#ffffff',
                }}
              >
                🚀 Try Startup Mode
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-base transition-all hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  backgroundColor: 'var(--color-bg-muted)',
                  color: 'var(--color-text)',
                  border: '1px solid var(--color-border)',
                }}
              >
                View Templates →
              </Link>
            </motion.div>
          </motion.div>

          {/* Hero visual — fake browser mockup */}
          <motion.div
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-20 rounded-2xl overflow-hidden border shadow-2xl mx-auto max-w-4xl"
            style={{
              borderColor: 'var(--color-border)',
              boxShadow: '0 40px 80px -20px var(--glow-color)',
            }}
          >
            {/* Browser chrome */}
            <div
              className="flex items-center gap-2 px-4 py-3 border-b"
              style={{ backgroundColor: 'var(--color-bg-muted)', borderColor: 'var(--color-border)' }}
            >
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-yellow-400" />
              <span className="w-3 h-3 rounded-full bg-green-400" />
              <div
                className="flex-1 mx-4 px-3 py-1 rounded-lg text-sm text-center"
                style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text-muted)' }}
              >
                mystartup.vercel.app
              </div>
            </div>
            {/* Mockup content */}
            <div
              className="p-8 text-left"
              style={{ backgroundColor: 'var(--color-bg-subtle)' }}
            >
              <div className="max-w-lg">
                <div
                  className="h-3 w-24 rounded-full mb-4"
                  style={{ backgroundColor: 'var(--color-accent)', opacity: 0.3 }}
                />
                <div
                  className="h-8 w-64 rounded-lg mb-3"
                  style={{ backgroundColor: 'var(--color-text)', opacity: 0.08 }}
                />
                <div
                  className="h-8 w-48 rounded-lg mb-6"
                  style={{ backgroundColor: 'var(--color-text)', opacity: 0.05 }}
                />
                <div
                  className="h-4 w-full rounded mb-2"
                  style={{ backgroundColor: 'var(--color-text)', opacity: 0.05 }}
                />
                <div
                  className="h-4 w-5/6 rounded mb-8"
                  style={{ backgroundColor: 'var(--color-text)', opacity: 0.04 }}
                />
                <div
                  className="h-10 w-36 rounded-xl"
                  style={{ backgroundColor: 'var(--color-accent)', opacity: 0.8 }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Features Section ── */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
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
              Everything you need to launch
            </h2>
            <p className="text-lg" style={{ color: 'var(--color-text-muted)' }}>
              Built for founders who move fast. No fluff, no filler.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="p-6 rounded-2xl border transition-all hover:scale-[1.01]"
                style={{
                  backgroundColor: 'var(--color-bg-subtle)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <div className="text-2xl mb-3">{f.icon}</div>
                <h3
                  className="font-semibold text-lg mb-2"
                  style={{ color: 'var(--color-text)' }}
                >
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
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
            Ready to launch?
          </h2>
          <p className="text-lg mb-8" style={{ color: 'var(--color-text-muted)' }}>
            Answer 5 questions. Get your landing page. Ship it today.
          </p>
          <Link
            href="/startup-mode"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base text-white transition-all hover:scale-[1.02] active:scale-[0.98]"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            Start for free — it's instant ⚡
          </Link>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
