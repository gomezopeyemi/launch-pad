/**
 * Template registry — defines all available LaunchPad templates.
 * Add new templates here and they'll auto-appear in the dashboard.
 */

export interface Template {
  id: string;
  name: string;
  emoji: string;
  description: string;
  tags: string[];
  color: string;
  href: string;
}

export const TEMPLATES: Template[] = [
  {
    id: 'saas',
    name: 'SaaS',
    emoji: '💼',
    description: 'Clean, conversion-focused layout for software products.',
    tags: ['B2B', 'Software', 'Subscription'],
    color: '#2563eb',
    href: '/templates/saas',
  },
  {
    id: 'ai-product',
    name: 'AI Product',
    emoji: '🤖',
    description: 'Sleek, dark template built for AI tools and waitlists.',
    tags: ['AI/ML', 'Waitlist', 'Tech'],
    color: '#8b5cf6',
    href: '/templates/ai-product',
  },
  {
    id: 'personal',
    name: 'Personal Startup',
    emoji: '🌱',
    description: 'Warm, founder-forward design for indie projects.',
    tags: ['Solo Founder', 'Indie', 'Personal'],
    color: '#f97316',
    href: '/templates/personal',
  },
];

/**
 * getTemplate() — find a template by ID.
 */
export function getTemplate(id: string): Template | undefined {
  return TEMPLATES.find((t) => t.id === id);
}
