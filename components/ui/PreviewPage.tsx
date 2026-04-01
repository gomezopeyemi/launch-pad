'use client';

import { motion } from 'framer-motion';
import { Hero } from '@/components/sections/Hero';
import { Features } from '@/components/sections/Features';
import { CTA } from '@/components/sections/CTA';

interface StartupAnswers {
  name: string;
  what: string;
  audience: string;
  benefit: string;
  cta: string;
}

interface PreviewPageProps {
  answers: StartupAnswers;
  onReset: () => void;
}

/**
 * PreviewPage — takes the 5 Startup Mode answers and renders
 * a complete, styled landing page in real time.
 */
export function PreviewPage({ answers, onReset }: PreviewPageProps) {
  const { name, what, audience, benefit, cta } = answers;

  // ── Auto-generate features from the benefit ──────────────
  // In a real product you'd call an AI API here. We derive smart
  // defaults from the user's answers to keep this offline-capable.
  const generatedFeatures = [
    {
      icon: '⚡',
      title: 'Built for ' + audience,
      description: `${name} is designed from the ground up for ${audience}. Every feature ships with you in mind.`,
    },
    {
      icon: '🎯',
      title: benefit.split(' ').slice(0, 4).join(' ') + '…',
      description: benefit + '. Not a promise — a guarantee.',
    },
    {
      icon: '🔒',
      title: 'Enterprise-grade security',
      description: `Your data is safe with ${name}. We use best-in-class encryption and never sell your information.`,
    },
    {
      icon: '📊',
      title: 'Real-time analytics',
      description: `See exactly how ${name} is working for you. Dashboards that actually make sense.`,
    },
    {
      icon: '🤝',
      title: 'Dedicated support',
      description: `Real humans, not bots. Our team is always ready to help you get the most out of ${name}.`,
    },
    {
      icon: '🔌',
      title: 'Works with your stack',
      description: `${name} integrates with the tools you already use. No workflow disruption required.`,
    },
  ];

  return (
    <div>
      {/* ── Preview toolbar ── */}
      <div
        className="sticky top-16 z-40 border-b px-6 py-3 flex items-center justify-between"
        style={{
          backgroundColor: 'var(--color-bg-subtle)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div className="flex items-center gap-2">
          <span
            className="w-2.5 h-2.5 rounded-full animate-pulse"
            style={{ backgroundColor: '#22c55e' }}
          />
          <span className="text-sm font-medium" style={{ color: 'var(--color-text)' }}>
            Live preview — {name}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onReset}
            className="text-sm font-medium hover:opacity-70 transition-opacity"
            style={{ color: 'var(--color-text-muted)' }}
          >
            ← Start over
          </button>

          {/* Export code button */}
          <button
            onClick={() => {
              const code = generateExportCode(answers);
              const blob = new Blob([code], { type: 'text/plain' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `${name.toLowerCase().replace(/\s+/g, '-')}-landing.tsx`;
              a.click();
            }}
            className="text-sm font-medium px-4 py-1.5 rounded-lg transition-all hover:scale-[1.02]"
            style={{
              backgroundColor: 'var(--color-bg-muted)',
              color: 'var(--color-text)',
              border: '1px solid var(--color-border)',
            }}
          >
            📥 Export code
          </button>

          {/* Deploy to Vercel */}
          <a
            href={`https://vercel.com/new?repository-url=https://github.com/your-org/launchpad-template`}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-semibold px-4 py-1.5 rounded-lg text-white transition-all hover:scale-[1.02]"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            🚀 Deploy to Vercel
          </a>
        </div>
      </div>

      {/* ── Generated landing page ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Hero */}
        <Hero
          badge={`Introducing ${name}`}
          headline={`${what.charAt(0).toUpperCase() + what.slice(1)}.`}
          subheadline={`Built for ${audience}. ${benefit}.`}
          ctaPrimary={{ label: cta, href: '#' }}
          ctaSecondary={{ label: 'See how it works →', href: '#features' }}
        />

        {/* Features */}
        <div id="features">
          <Features
            headline={`Why ${audience} love ${name}`}
            subheadline={`${name} is the fastest way to ${what.toLowerCase()}.`}
            features={generatedFeatures}
          />
        </div>

        {/* Testimonial strip */}
        <section className="py-16 px-6">
          <div
            className="max-w-5xl mx-auto p-8 rounded-2xl border text-center"
            style={{
              backgroundColor: 'var(--color-bg-subtle)',
              borderColor: 'var(--color-border)',
            }}
          >
            <p className="text-xl font-medium mb-4 italic" style={{ color: 'var(--color-text)' }}>
              "{name} helped us {benefit.toLowerCase()}. It's the product we've always wanted."
            </p>
            <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
              — Alex Chen, Founder @ ExampleCo
            </p>
          </div>
        </section>

        {/* CTA */}
        <CTA
          headline={`Ready to ${what.toLowerCase()}?`}
          subheadline={`Join thousands of ${audience} already using ${name}.`}
          ctaLabel={cta}
          ctaHref="#"
          secondaryLabel="Learn more"
          secondaryHref="#features"
        />
      </motion.div>
    </div>
  );
}

// ─── Code Export Helper ───────────────────────────────────────
/**
 * Generates a standalone Next.js page file the user can drop into their project.
 */
function generateExportCode(answers: StartupAnswers): string {
  return `// Generated by LaunchPad 🚀
// Drop this into your Next.js /app directory and customize freely.

import { Hero } from '@/components/sections/Hero';
import { Features } from '@/components/sections/Features';
import { CTA } from '@/components/sections/CTA';

export const metadata = {
  title: '${answers.name} — ${answers.what}',
  description: '${answers.benefit}',
};

export default function LandingPage() {
  return (
    <main>
      <Hero
        badge="Introducing ${answers.name}"
        headline="${answers.what.charAt(0).toUpperCase() + answers.what.slice(1)}."
        subheadline="Built for ${answers.audience}. ${answers.benefit}."
        ctaPrimary={{ label: '${answers.cta}', href: '#' }}
        ctaSecondary={{ label: 'See how it works →', href: '#features' }}
      />

      <Features
        headline="Why ${answers.audience} love ${answers.name}"
        subheadline="${answers.name} is the fastest way to ${answers.what.toLowerCase()}."
        features={[
          { icon: '⚡', title: 'Built for ${answers.audience}', description: 'Every feature designed with your workflow in mind.' },
          { icon: '🎯', title: '${answers.benefit}', description: 'Not a promise — a guarantee.' },
          { icon: '🔒', title: 'Enterprise-grade security', description: 'Your data stays yours, always.' },
        ]}
      />

      <CTA
        headline="Ready to ${answers.what.toLowerCase()}?"
        subheadline="Join thousands of ${answers.audience} already using ${answers.name}."
        ctaLabel="${answers.cta}"
        ctaHref="#"
      />
    </main>
  );
}
`;
}
