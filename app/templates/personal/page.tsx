'use client';

import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Features } from '@/components/sections/Features';
import { CTA } from '@/components/sections/CTA';

// ─── Template Data ────────────────────────────────────────────

const FEATURES = [
  { icon: '💡', title: 'Born from a real problem', description: 'I built this because I was frustrated. If you\'ve felt the same, you\'ll love what I made.' },
  { icon: '🛠️', title: 'Built by one person', description: 'No VC money, no 50-person team. Just me, the problem, and a lot of late nights.' },
  { icon: '🤝', title: 'Honest and direct', description: 'No dark patterns, no dark mode onboarding tricks. Just a product that does what it says.' },
  { icon: '📬', title: 'I read every email', description: 'Reach out anytime. You\'ll get a real reply from the person who built this.' },
];

// ─── Page ─────────────────────────────────────────────────────
export default function PersonalStartupTemplate() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-bg)' }}>
      <Navbar />

      {/* Hero - personal, warm, story-driven */}
      <section className="pt-20 pb-16 px-6 hero-glow">
        <div className="max-w-2xl mx-auto">
          {/* Founder avatar area */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-10"
          >
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold"
              style={{ backgroundColor: 'var(--color-accent-light)', color: 'var(--color-accent)' }}
            >
              👋
            </div>
            <div>
              <p className="font-semibold text-sm" style={{ color: 'var(--color-text)' }}>Made by Alex</p>
              <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Indie hacker & designer</p>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight mb-6"
            style={{ color: 'var(--color-text)' }}
          >
            I was tired of the problem.{' '}
            <span style={{ color: 'var(--color-accent)' }}>So I built the solution.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg leading-relaxed mb-10"
            style={{ color: 'var(--color-text-muted)' }}
          >
            This is the product I wish existed. After years of duct-taping together workarounds,
            I spent six months building something I'm genuinely proud of. It's small, focused,
            and does one thing really well.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <a
              href="#"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl font-semibold text-base text-white transition-all hover:scale-[1.02]"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              Try it — it's free to start
            </a>
            <a
              href="#story"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl font-semibold text-base transition-all hover:scale-[1.02]"
              style={{
                backgroundColor: 'var(--color-bg-muted)',
                color: 'var(--color-text)',
                border: '1px solid var(--color-border)',
              }}
            >
              Read my story
            </a>
          </motion.div>
        </div>
      </section>

      {/* Story section */}
      <section id="story" className="py-20 px-6">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 rounded-2xl border"
            style={{ backgroundColor: 'var(--color-bg-subtle)', borderColor: 'var(--color-border)' }}
          >
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>
              Why I built this
            </h2>
            <div className="space-y-4 text-base leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
              <p>
                Two years ago, I was spending 3 hours every week doing something that should take 5 minutes.
                I looked for a tool that solved it. Nothing existed. So I built a rough script for myself.
              </p>
              <p>
                My friends started asking for the script. Then their friends. Then I realized: this is a real problem
                that real people have. So I turned it into an actual product.
              </p>
              <p>
                I'm not trying to build a unicorn. I just want to make something useful, charge a fair price,
                and spend my days building something I'm proud of. If that resonates with you — welcome.
              </p>
              <p className="font-medium" style={{ color: 'var(--color-text)' }}>
                — Alex
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Features
        headline="What makes this different"
        subheadline="No bloat. No upsells. Just the features that matter."
        features={FEATURES}
        columns={2}
      />

      {/* Social proof — raw and honest */}
      <section className="py-16 px-6">
        <div className="max-w-2xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold mb-8 text-center"
            style={{ color: 'var(--color-text)' }}
          >
            What people are saying
          </motion.h2>

          <div className="space-y-4">
            {[
              { text: 'This is exactly what I needed. Took 10 minutes to set up and I\'ve been using it every day for 3 months.', name: 'Jamie L.', handle: '@jamiebuilds' },
              { text: 'Built by a real person who listens. I emailed a feature request and it shipped the next week. Unreal.', name: 'Chris P.', handle: '@chrisp_dev' },
              { text: 'I\'ve paid 10x more for tools that do 10x less. Genuinely the best $9/mo I spend.', name: 'Nadia R.', handle: '@nadiacodes' },
            ].map((item, i) => (
              <motion.div
                key={item.handle}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="p-5 rounded-xl border"
                style={{ backgroundColor: 'var(--color-bg-subtle)', borderColor: 'var(--color-border)' }}
              >
                <p className="text-sm mb-3" style={{ color: 'var(--color-text)' }}>"{item.text}"</p>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm" style={{ color: 'var(--color-text)' }}>{item.name}</span>
                  <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{item.handle}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Simple pricing */}
      <section className="py-16 px-6">
        <div className="max-w-sm mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl border"
            style={{ backgroundColor: 'var(--color-bg-subtle)', borderColor: 'var(--color-border)' }}
          >
            <p className="text-sm font-medium mb-2" style={{ color: 'var(--color-text-muted)' }}>One plan. No tricks.</p>
            <div className="text-5xl font-bold mb-1" style={{ color: 'var(--color-text)' }}>$9</div>
            <p className="text-sm mb-6" style={{ color: 'var(--color-text-muted)' }}>per month, cancel anytime</p>
            <ul className="text-sm space-y-2 mb-8 text-left">
              {['Full access to everything', 'Free updates forever', 'Direct email support', '14-day money-back guarantee'].map(f => (
                <li key={f} className="flex items-center gap-2" style={{ color: 'var(--color-text)' }}>
                  <span style={{ color: 'var(--color-accent)' }}>✓</span> {f}
                </li>
              ))}
            </ul>
            <a
              href="#"
              className="block px-6 py-3 rounded-xl font-semibold text-sm text-white transition-all hover:scale-[1.02]"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              Start free trial
            </a>
          </motion.div>
        </div>
      </section>

      <CTA
        headline="Ready to give it a shot?"
        subheadline="14-day free trial. No credit card. Just the product."
        ctaLabel="Try it free"
        ctaHref="#"
      />

      <Footer />
    </div>
  );
}
