import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MENTORA AI - Your Personal AI Teacher That Learns With You',
  description:
    'MENTORA AI is a premium AI-powered education platform. Every student gets a personal Socratic AI tutor, adaptive pacing, and a real-time cognitive learning twin.',
  keywords: [
    'AI Education',
    'Personal AI Tutor',
    'Adaptive Learning',
    'Learning Twin',
    'Socratic AI',
    'EdTech Platform',
    'STEM AI Tutor',
    'Teacher Dashboard',
  ],
  authors: [{ name: 'MENTORA AI Inc.' }],
  openGraph: {
    title: 'MENTORA AI - Your Personal AI Teacher That Learns With You',
    description:
      'Every student gets a personal AI tutor. Learning adapts to each individual. Powered by Gemma architecture and Socratic AI models.',
    url: 'https://mentora.ai',
    siteName: 'MENTORA AI',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MENTORA AI - Your Personal AI Teacher That Learns With You',
    description: 'AI-powered education platform providing personalized AI learning twins for students & educators.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-cream text-navy-900 font-sans selection:bg-amber-100 selection:text-amber-700">
        {children}
      </body>
    </html>
  );
}
