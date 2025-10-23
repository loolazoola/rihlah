'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, LogOut } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { AuthModal } from '@/components/auth-modal';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const { user, signOut } = useAuth();

  // Debug logging for header state
  const handleSignInClick = () => {
    console.log('[Header] Sign In button clicked');
    setAuthMode('signin');
    console.log('[Header] authMode set to: signin');
    setAuthModalOpen(true);
    console.log('[Header] authModalOpen set to: true');
  };

  const handleRegisterClick = () => {
    console.log('[Header] Register button clicked');
    setAuthMode('signup');
    console.log('[Header] authMode set to: signup');
    setAuthModalOpen(true);
    console.log('[Header] authModalOpen set to: true');
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Packages', href: '#packages' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authMode}
      />
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center">
              <span className="text-white font-bold text-lg">RKS</span>
            </div>
            <span className="hidden sm:inline text-white font-bold text-lg">RKS #3</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-slate-300 hover:text-white transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <>
                <span className="text-slate-300 text-sm">{user.email}</span>
                <Button
                  variant="outline"
                  className="border-red-400 text-red-300 hover:bg-red-500/10"
                  onClick={() => signOut()}
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="outline"
                  className="border-blue-400 text-blue-300 hover:bg-blue-500/10"
                  onClick={handleSignInClick}
                >
                  Sign In
                </Button>
                <Button
                  className="bg-blue-500 hover:bg-blue-600 text-white"
                  onClick={handleRegisterClick}
                >
                  Register
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white hover:text-slate-300 transition-colors"
          >
            {isOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="flex gap-2 pt-4 px-4">
              {user ? (
                <>
                  <span className="flex-1 text-slate-300 text-sm py-2 px-4">{user.email}</span>
                  <Button
                    variant="outline"
                    className="flex-1 border-red-400 text-red-300 hover:bg-red-500/10"
                    onClick={() => signOut()}
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    variant="outline"
                    className="flex-1 border-blue-400 text-blue-300 hover:bg-blue-500/10"
                    onClick={() => {
                      console.log('[Header Mobile] Sign In button clicked');
                      setAuthMode('signin');
                      setAuthModalOpen(true);
                      setIsOpen(false);
                    }}
                  >
                    Sign In
                  </Button>
                  <Button
                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white"
                    onClick={() => {
                      console.log('[Header Mobile] Register button clicked');
                      setAuthMode('signup');
                      setAuthModalOpen(true);
                      setIsOpen(false);
                    }}
                  >
                    Register
                  </Button>
                </>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
    </>
  );
}

