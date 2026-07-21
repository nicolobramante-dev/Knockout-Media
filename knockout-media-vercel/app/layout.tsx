import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Knockout Media | Social Media for Martial Arts Gyms',
  description: 'Knockout Media helps MMA, boxing, wrestling, BJJ and martial arts gyms dominate social media through strategy, short-form editing, YouTube content, captions and thumbnails.',
  metadataBase: new URL('https://example.com'),
  openGraph: { title: 'Knockout Media | Social Media for Martial Arts Gyms', description: 'Strategy, editing and content systems built for the fight game.', images: ['/images/og-placeholder.svg'], type: 'website' },
  twitter: { card: 'summary_large_image', title: 'Knockout Media', description: 'Make your gym impossible to ignore.', images: ['/images/og-placeholder.svg'] },
  robots: { index: true, follow: true }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
