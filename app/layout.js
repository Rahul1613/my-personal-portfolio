import './globals.css';
import { Bebas_Neue, DM_Sans, DM_Mono, Space_Grotesk } from 'next/font/google';

const bebas = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  weight: ['300', '400', '500'],
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const dmMono = DM_Mono({
  weight: ['300', '400', '500'],
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-grotesk',
  display: 'swap',
});

export const metadata = {
  title: 'Rahul Hiratsingh Sisode — AppSec · Developer · Marketer',
  description:
    'Certified Ethical Hacker (CEH), B.E. (AI & ML) 2026 & MBA in progress. Explore Rahul\'s portfolio across Developer, Marketer, and Security Analyst paths — AgentForge, SafeGuard, WebGuard, VidyutNav, CrackStation, GitaMind & more.',
  keywords: ['Certified Ethical Hacker', 'CEH', 'Application Security', 'AI Developer', 'Full Stack', 'Next.js', 'React', 'Django', 'Kotlin', 'Security', 'Marketing', 'Portfolio'],
  authors: [{ name: 'Rahul Hiratsingh Sisode' }],
  openGraph: {
    title: 'Rahul Hiratsingh Sisode — Choose Your Path',
    description: '3 self-shipped products. 4 real internships. Zero fluff.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bebas.variable} ${dmSans.variable} ${dmMono.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
