/**
 * mdx-components.tsx
 *
 * This file is REQUIRED for MDX to work in the Next.js App Router.
 * It defines which React components are available inside .mdx files.
 *
 * Any component listed here can be used in MDX without importing it manually.
 */

import type { MDXComponents } from 'mdx/types';
import { Hero } from '@/components/sections/Hero';
import { Features } from '@/components/sections/Features';
import { Pricing } from '@/components/sections/Pricing';
import { Testimonials } from '@/components/sections/Testimonials';
import { FAQ } from '@/components/sections/FAQ';
import { CTA } from '@/components/sections/CTA';

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    // ── LaunchPad section components ─────────────────────────
    // These are available in all .mdx files automatically
    Hero,
    Features,
    Pricing,
    Testimonials,
    FAQ,
    CTA,

    // ── Custom HTML element overrides ────────────────────────
    // Override default HTML elements with styled versions
    h1: ({ children }) => (
      <h1
        className="text-4xl font-bold mb-6 mt-12"
        style={{ color: 'var(--color-text)' }}
      >
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2
        className="text-2xl font-bold mb-4 mt-10"
        style={{ color: 'var(--color-text)' }}
      >
        {children}
      </h2>
    ),
    p: ({ children }) => (
      <p
        className="text-base leading-relaxed mb-4"
        style={{ color: 'var(--color-text-muted)' }}
      >
        {children}
      </p>
    ),
    strong: ({ children }) => (
      <strong style={{ color: 'var(--color-text)', fontWeight: 600 }}>
        {children}
      </strong>
    ),
    a: ({ href, children }) => (
      <a
        href={href}
        className="underline underline-offset-2 hover:opacity-80 transition-opacity"
        style={{ color: 'var(--color-accent)' }}
      >
        {children}
      </a>
    ),
    hr: () => (
      <hr
        className="my-12"
        style={{ borderColor: 'var(--color-border)' }}
      />
    ),
    code: ({ children }) => (
      <code
        className="text-sm px-1.5 py-0.5 rounded font-mono"
        style={{
          backgroundColor: 'var(--color-bg-muted)',
          color: 'var(--color-accent)',
        }}
      >
        {children}
      </code>
    ),

    // Spread any additional components passed in
    ...components,
  };
}
