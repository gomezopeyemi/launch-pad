'use client';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { Features } from '@/components/sections/Features';
import { Pricing } from '@/components/sections/Pricing';
import { Testimonials } from '@/components/sections/Testimonials';
import { FAQ } from '@/components/sections/FAQ';
import { CTA } from '@/components/sections/CTA';

// ─── Template Data ────────────────────────────────────────────
// Edit these objects to customize the template content.

const FEATURES = [
  { icon: '⚡', title: 'Blazing fast setup', description: 'Get up and running in minutes. No lengthy onboarding, no sales calls required.' },
  { icon: '🔌', title: '100+ integrations', description: 'Connect with Slack, Notion, Linear, Jira, and every tool your team already loves.' },
  { icon: '📊', title: 'Real-time analytics', description: 'Watch your metrics move in real time. Make decisions with data, not gut feelings.' },
  { icon: '🔒', title: 'SOC 2 compliant', description: 'Enterprise-grade security out of the box. Your data is encrypted and always yours.' },
  { icon: '🤖', title: 'AI-powered', description: 'Smart suggestions, auto-tagging, and intelligent workflows that learn as you use them.' },
  { icon: '🌍', title: 'Global CDN', description: 'Deployed at the edge, your users get sub-100ms response times anywhere in the world.' },
];

const TESTIMONIALS = [
  { quote: "We replaced 4 tools with this one. Our team saves 8 hours a week and actually enjoys their workflow now.", author: 'Sarah K.', role: 'Head of Product, Acme Inc.' },
  { quote: "Best SaaS purchase of the year. The ROI was positive by week two. I've recommended it to every founder I know.", author: 'Marcus T.', role: 'CEO, BuildFast' },
  { quote: "The onboarding was shockingly smooth. We were live in an afternoon. The support team is world-class.", author: 'Priya M.', role: 'CTO, DataLayer' },
];

const PRICING = [
  {
    name: 'Starter',
    price: '$0',
    period: '/ month',
    description: 'Perfect for side projects and early validation.',
    features: ['Up to 3 projects', '1,000 events/mo', 'Community support', 'Basic analytics'],
    cta: 'Start for free',
    href: '#',
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/ month',
    description: 'For growing teams who need more power.',
    features: ['Unlimited projects', '100k events/mo', 'Priority support', 'Advanced analytics', 'API access', 'Custom integrations'],
    cta: 'Start free trial',
    href: '#',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For organizations with custom needs.',
    features: ['Everything in Pro', 'SSO / SAML', 'Dedicated SLA', 'Custom contracts', 'Onboarding session'],
    cta: 'Contact us',
    href: '#',
  },
];

const FAQ_ITEMS = [
  { question: 'Is there a free plan?', answer: 'Yes! Our Starter plan is free forever. No credit card required. Upgrade when you need more.' },
  { question: 'Can I cancel anytime?', answer: 'Absolutely. No long-term contracts, no lock-in. Cancel in two clicks from your dashboard.' },
  { question: 'How does billing work?', answer: 'We bill monthly or annually (save 20%). You can upgrade, downgrade, or cancel at any time.' },
  { question: 'Do you offer a trial?', answer: 'Pro plans come with a 14-day free trial. Full access, no credit card needed to start.' },
  { question: 'Where is my data stored?', answer: 'Your data is stored in encrypted, SOC 2 compliant data centers in the US and EU.' },
];

// ─── Page ─────────────────────────────────────────────────────
export default function SaaSTemplate() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-bg)' }}>
      <Navbar />

      <Hero
        badge="✨ Now with AI superpowers"
        headline="The last SaaS tool your team will ever need."
        subheadline="Replace your entire tool stack with one product. Built for modern teams who ship fast and think clearly."
        ctaPrimary={{ label: 'Start free — no credit card', href: '#' }}
        ctaSecondary={{ label: 'See a demo →', href: '#' }}
        accentWord="last"
      />

      <Features
        headline="Built for teams who move fast"
        subheadline="Every feature is designed to get out of your way and let you do your best work."
        features={FEATURES}
        columns={3}
      />

      <Testimonials
        headline="Trusted by 10,000+ teams"
        testimonials={TESTIMONIALS}
      />

      <Pricing
        headline="Simple, transparent pricing"
        subheadline="No hidden fees. No surprises. Cancel anytime."
        tiers={PRICING}
      />

      <FAQ
        headline="Got questions? We've got answers."
        items={FAQ_ITEMS}
      />

      <CTA
        headline="Start shipping better software today."
        subheadline="Join 10,000+ teams who've already made the switch."
        ctaLabel="Get started free"
        ctaHref="#"
        secondaryLabel="Talk to sales"
        secondaryHref="#"
      />

      <Footer />
    </div>
  );
}
