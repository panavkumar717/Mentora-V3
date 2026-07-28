'use client';

import React, { useState } from 'react';
import LenisProvider from '@/components/LenisProvider';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import CallToAction from '@/components/CallToAction';
import Footer from '@/components/Footer';
import AITutorWidget from '@/components/AITutorWidget';
import AuthModal from '@/components/AuthModal';
import DemoModal from '@/components/DemoModal';

export default function Home() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signup');
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const handleOpenAuth = (mode: 'signin' | 'signup' = 'signin') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleSignInSuccess = () => {
    setAuthModalOpen(false);
    window.location.href = '/dashboard';
  };

  return (
    <LenisProvider>
      <main className="min-h-screen bg-cream text-navy-900 selection:bg-amber-100 selection:text-amber-700">
        <Navbar onOpenAuth={handleOpenAuth} />

        <Hero
          onOpenAuth={() => handleOpenAuth('signup')}
          onOpenDemo={() => setDemoModalOpen(true)}
        />

        <CallToAction onOpenAuth={() => handleOpenAuth('signup')} />

        <Footer />

        <AITutorWidget />

        <AuthModal
          isOpen={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          initialMode={authMode}
          onSignInSuccess={handleSignInSuccess}
        />

        <DemoModal
          isOpen={demoModalOpen}
          onClose={() => setDemoModalOpen(false)}
        />
      </main>
    </LenisProvider>
  );
}
