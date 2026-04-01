'use client';

import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Features } from '@/components/sections/Features';
import { FAQ } from '@/components/sections/FAQ';
import { CTA } from '@/components/sections/CTA';

// ─── Template Data ────────────────────────────────────────────

const FEATURES = [
  { icon: '🧠', title: 'Trained on your data', description: 'Point it at your docs, codebase, or knowledge base. It learns fast.' },
  { icon: '💬', title: 'Natural language interface', description: 'Talk to it like a human. Get answers, not query strings.' },
  { icon: '🔄', title: 'Continuous learning', description: 'Every interaction makes it smarter. It gets better the more you use it.' },
  { icon: '🛡️', title: 'Private by default', description: 'Your data never leaves your infrastructure. Privacy is not optional.' },
  { icon: '🔗', title: 'API-first', description: 'Integrate into any workflow with our clean REST and WebSocket APIs.' },
  { icon: '⚙️', title: 'Fine-tuning ready', description: 'Customize model behavior. Adjust tone, format, and domain knowledge.' },
];

const FAQ_ITEMS = [
  { question: 'How is this different from ChatGPT?', answer: 'We\'re trained specifically on your domain data. General-purpose models give general answers. We give precise ones.' },
  { question: 'Does it hallucinate?', answer: 'We use retrieval-augmented generation (RAG) to ground every answer in real sources. Hallucinations drop by 90%+.' },
  { question: 'How long does setup take?', answer: 'Connect your data sources in under 10 minutes. Our ingestion pipeline handles the rest automatically.' },
  { question: 'What data sources do you support?', answer: 'PDFs, Notion, Confluence, Google Docs, GitHub, Slack, and custom APIs via webhooks.' },
];

// ─── Stat component ───────────────────────────────────────────
function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-4xl font-bold mb-1" style={{ color: 'var(--color-accent)' }}>{value}</div>
      <div className="text-sm" style={{ color: 'var(--color-text-muted)' }}>{label}</div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────
export default function AIProductTemplate() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-bg)' }}>
      <Navbar />

      {/* Custom hero for AI aesthetic */}
      <section className="relative overflow-hidden pt-24 pb-24 hero-glow">
        {/* Animated grid background */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(var(--color-text) 1px, transparent 1px), linear-gradient(90deg, var(--color-text) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border text-sm font-medium"
            style={{
              borderColor: 'var(--color-accent)',
              color: 'var(--color-accent)',
              backgroundColor: 'var(--color-accent-light)',
            }}
          >
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: 'var(--color-accent)' }} />
            Now in early access
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.06] mb-6"
            style={{ color: 'var(--color-text)' }}
          >
            AI that actually{' '}
            <span style={{ color: 'var(--color-accent)' }}>understands</span>
            {' '}your business.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl max-w-2xl mx-auto mb-10"
            style={{ color: 'var(--color-text-muted)' }}
          >
            Stop fighting generic AI. Train a model on your own data and get answers that are actually correct.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <a
              href="#"
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-base text-white transition-all hover:scale-[1.02]"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              Request early access →
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-base transition-all hover:scale-[1.02]"
              style={{
                backgroundColor: 'var(--color-bg-muted)',
                color: 'var(--color-text)',
                border: '1px solid var(--color-border)',
              }}
            >
              Watch the demo
            </a>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="grid grid-cols-3 gap-8 max-w-lg mx-auto pt-10 border-t"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <Stat value="10ms" label="Avg. response time" />
            <Stat value="99.9%" label="Uptime SLA" />
            <Stat value="90%↓" label="Hallucination rate" />
          </motion.div>
        </div>
      </section>

      <Features
        headline="A smarter way to access your knowledge"
        subheadline="Built for teams who can't afford wrong answers."
        features={FEATURES}
        columns={3}
      />

      {/* How it works section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold text-center mb-14"
            style={{ color: 'var(--color-text)' }}
          >
            Up and running in 3 steps
          </motion.h2>

          <div className="space-y-5">
            {[
              { step: '01', title: 'Connect your data', desc: 'Link your docs, Notion, Slack, GitHub — wherever your knowledge lives.' },
              { step: '02', title: 'We handle indexing', desc: 'Our pipeline processes, embeds, and stores your data securely in minutes.' },
              { step: '03', title: 'Start asking questions', desc: 'Use our chat UI, API, or embed it anywhere. Instant, grounded answers.' },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex gap-6 items-start p-6 rounded-2xl border"
                style={{ backgroundColor: 'var(--color-bg-subtle)', borderColor: 'var(--color-border)' }}
              >
                <span className="text-2xl font-bold font-mono" style={{ color: 'var(--color-accent)' }}>
                  {item.step}
                </span>
                <div>
                  <h3 className="font-semibold text-lg mb-1" style={{ color: 'var(--color-text)' }}>{item.title}</h3>
                  <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <FAQ headline="Questions from curious minds" items={FAQ_ITEMS} />

      <CTA
        headline="The future of knowledge work is here."
        subheadline="Join 500+ teams on the early access waitlist."
        ctaLabel="Request access"
        ctaHref="#"
      />

      <Footer />
    </div>
  );
}
