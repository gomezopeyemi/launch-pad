'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { PreviewPage } from '@/components/ui/PreviewPage';

// ─── Types ────────────────────────────────────────────────────
interface StartupAnswers {
  name: string;       // Q1: Startup name
  what: string;       // Q2: What it does
  audience: string;   // Q3: Target audience
  benefit: string;    // Q4: Key benefit
  cta: string;        // Q5: Call to action label
}

// ─── The 5 questions ─────────────────────────────────────────
const QUESTIONS = [
  {
    id: 'name' as keyof StartupAnswers,
    label: "What's your startup called?",
    placeholder: 'e.g. Acme, Stripe, Notion…',
    hint: 'Your brand name. Keep it short and punchy.',
  },
  {
    id: 'what' as keyof StartupAnswers,
    label: 'What does it do? (one sentence)',
    placeholder: 'e.g. The easiest way to manage your team\'s tasks',
    hint: 'Be specific. The clearer, the better.',
  },
  {
    id: 'audience' as keyof StartupAnswers,
    label: 'Who is it for?',
    placeholder: 'e.g. Remote teams, solo developers, indie hackers…',
    hint: 'Describe your ideal customer in a few words.',
  },
  {
    id: 'benefit' as keyof StartupAnswers,
    label: "What's the #1 benefit your users get?",
    placeholder: 'e.g. Save 5 hours a week on meetings',
    hint: 'The transformation you create. Be concrete.',
  },
  {
    id: 'cta' as keyof StartupAnswers,
    label: 'What should your button say?',
    placeholder: 'e.g. Get early access, Start free trial, Join waitlist…',
    hint: 'Your main call-to-action. Make it irresistible.',
  },
];

// ─── Page Component ───────────────────────────────────────────
export default function StartupModePage() {
  const [step, setStep] = useState(0);                         // Current question index
  const [answers, setAnswers] = useState<StartupAnswers>({
    name: '', what: '', audience: '', benefit: '', cta: '',
  });
  const [value, setValue] = useState('');                      // Current input value
  const [done, setDone] = useState(false);                     // Show preview?
  const [generating, setGenerating] = useState(false);

  const currentQ = QUESTIONS[step];
  const isLast = step === QUESTIONS.length - 1;

  // Advance to next question or finish
  const handleNext = async () => {
    if (!value.trim()) return;

    const updated = { ...answers, [currentQ.id]: value.trim() };
    setAnswers(updated);

    if (isLast) {
      setGenerating(true);
      // Simulate a brief "generating" moment for delight
      await new Promise((r) => setTimeout(r, 1200));
      setGenerating(false);
      setDone(true);
    } else {
      setValue('');
      setStep(step + 1);
    }
  };

  // Allow Enter key to advance
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleNext();
    }
  };

  // Reset to start
  const handleReset = () => {
    setStep(0);
    setAnswers({ name: '', what: '', audience: '', benefit: '', cta: '' });
    setValue('');
    setDone(false);
  };

  // ── Generating State ──
  if (generating) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: 'var(--color-bg)' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="text-5xl mb-4 animate-bounce">🚀</div>
          <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>
            Building your landing page…
          </h2>
          <p style={{ color: 'var(--color-text-muted)' }}>Just a moment.</p>
        </motion.div>
      </div>
    );
  }

  // ── Preview State ──
  if (done) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: 'var(--color-bg)' }}>
        <Navbar />
        <PreviewPage answers={answers} onReset={handleReset} />
      </div>
    );
  }

  // ── Wizard State ──
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--color-bg)' }}>
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-xl">

          {/* Step counter */}
          <div className="flex items-center gap-2 mb-8">
            {QUESTIONS.map((_, i) => (
              <div
                key={i}
                className="h-1.5 rounded-full flex-1 transition-all duration-500"
                style={{
                  backgroundColor: i <= step
                    ? 'var(--color-accent)'
                    : 'var(--color-border)',
                }}
              />
            ))}
          </div>

          {/* Question card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Step label */}
              <p className="text-sm font-medium mb-2" style={{ color: 'var(--color-accent)' }}>
                Question {step + 1} of {QUESTIONS.length}
              </p>

              {/* Question */}
              <h1
                className="text-2xl sm:text-3xl font-bold mb-2"
                style={{ color: 'var(--color-text)' }}
              >
                {currentQ.label}
              </h1>

              {/* Hint */}
              <p className="text-sm mb-6" style={{ color: 'var(--color-text-muted)' }}>
                {currentQ.hint}
              </p>

              {/* Input */}
              <input
                autoFocus
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={currentQ.placeholder}
                className="w-full px-5 py-4 text-lg rounded-xl border outline-none focus:ring-2 transition-all"
                style={{
                  backgroundColor: 'var(--color-bg-subtle)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                  // Focus ring via inline style so it inherits accent color
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'var(--color-accent)';
                  e.target.style.boxShadow = '0 0 0 3px var(--color-accent-light)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'var(--color-border)';
                  e.target.style.boxShadow = 'none';
                }}
              />

              {/* Actions */}
              <div className="flex items-center justify-between mt-5">
                {/* Back button */}
                {step > 0 ? (
                  <button
                    onClick={() => { setStep(step - 1); setValue(answers[QUESTIONS[step - 1].id]); }}
                    className="text-sm font-medium hover:opacity-70 transition-opacity"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    ← Back
                  </button>
                ) : (
                  <span />
                )}

                {/* Next / Finish button */}
                <button
                  onClick={handleNext}
                  disabled={!value.trim()}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white transition-all hover:scale-[1.02] disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{ backgroundColor: 'var(--color-accent)' }}
                >
                  {isLast ? '🚀 Generate my page' : 'Next →'}
                </button>
              </div>

              {/* Keyboard hint */}
              <p className="text-xs mt-4 text-center" style={{ color: 'var(--color-text-muted)' }}>
                Press <kbd className="px-1.5 py-0.5 rounded border text-xs" style={{ borderColor: 'var(--color-border)' }}>Enter</kbd> to continue
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
