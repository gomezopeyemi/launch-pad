import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import './globals.css';

export const metadata: Metadata = {
  title: 'LaunchPad — Build landing pages that convert',
  description: 'The fastest way for early-stage founders to ship beautiful landing pages. No code required.',
  openGraph: {
    title: 'LaunchPad',
    description: 'Build landing pages that convert',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {/*
          ThemeProvider from next-themes handles dark/light mode.
          suppressHydrationWarning on <html> prevents mismatch warnings.
          attribute="class" adds/removes .dark class on <html>.
        */}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
