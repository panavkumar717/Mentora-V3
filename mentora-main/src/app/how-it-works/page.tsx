'use client';

import React, { useState } from 'react';
import LenisProvider from '@/components/LenisProvider';
import Navbar from '@/components/Navbar';
import HowItWorks from '@/components/HowItWorks';
import LearningTwinSection from '@/components/LearningTwinSection';
import Footer from '@/components/Footer';
import AuthModal from '@/components/AuthModal';

export default function HowItWorksPage() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signup');

  const handleOpenAuth = (mode: 'signin' | 'signup' = 'signup') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  return (
    <LenisProvider>
      <main className="min-h-screen bg-cream text-navy-900 selection:bg-amber-100 selection:text-amber-700">
        <Navbar onOpenAuth={handleOpenAuth} />
        <div className="pt-20">
          <HowItWorks />
          <LearningTwinSection />
        </div>
        <Footer />
        <AuthModal
          isOpen={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          initialMode={authMode}
          onSignInSuccess={() => {
            setAuthModalOpen(false);
            window.location.href = '/dashboard';
          }}
        />
      </main>
    </LenisProvider>
  );
}
