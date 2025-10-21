import React, { useState } from 'react';
import { Layout } from './components/layout';
import { Toaster } from './components/ui/sonner';
import { LandingPage } from './components/ui/landing-page';
import { AuthModal } from './components/ui/auth-modal';
import { Dashboard } from './components/ui/dashboard';

type AppState = 'landing' | 'dashboard';
type AuthModalState = { isOpen: boolean; mode: 'signin' | 'signup' | 'pricing' };

export default function App() {
  const [currentView, setCurrentView] = useState<AppState>('landing');
  const [authModal, setAuthModal] = useState<AuthModalState>({ isOpen: false, mode: 'signin' });
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleGetStarted = () => {
    setAuthModal({ isOpen: true, mode: 'pricing' });
  };

  const handleAuthComplete = () => {
    setIsAuthenticated(true);
    setCurrentView('dashboard');
    setAuthModal({ isOpen: false, mode: 'signin' });
  };

  const handleRunAnalysis = () => {
    // Switch to the existing flow-based interface
    setCurrentView('dashboard');
    // Could expand this to show the existing Layout component
  };

  if (currentView === 'landing' && !isAuthenticated) {
    return (
      <>
        <LandingPage onGetStarted={handleGetStarted} />
        <AuthModal 
          isOpen={authModal.isOpen}
          onClose={() => setAuthModal({ ...authModal, isOpen: false })}
          mode={authModal.mode}
        />
        <Toaster />
      </>
    );
  }

  if (currentView === 'dashboard' && isAuthenticated) {
    return (
      <>
        <Dashboard onRunAnalysis={() => setCurrentView('dashboard')} />
        <Toaster />
      </>
    );
  }

  // Fallback to existing layout for the flow interface
  return (
    <>
      <Layout />
      <Toaster />
    </>
  );
}
