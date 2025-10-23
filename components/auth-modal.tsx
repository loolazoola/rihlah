'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'signin' | 'signup';
}

export function AuthModal({ isOpen, onClose, initialMode = 'signin' }: AuthModalProps) {
  const router = useRouter();
  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const { signIn, signUp, profile, isAdmin } = useAuth();

  // Sync mode with initialMode when it changes
  useEffect(() => {
    console.log('[AuthModal] initialMode changed:', initialMode);
    setMode(initialMode);
  }, [initialMode]);

  // Handle modal open/close
  useEffect(() => {
    console.log('[AuthModal] Modal state changed:', { isOpen, mode, initialMode });
  }, [isOpen, mode, initialMode]);

  // Handle redirect after successful login
  useEffect(() => {
    if (success && !loading) {
      // Wait a bit for profile to be fetched, then redirect
      const redirectTimer = setTimeout(() => {
        console.log('[AuthModal] Redirect effect triggered:', { success, loading, isAdmin, profile });
        if (isAdmin) {
          console.log('[AuthModal] Redirecting to admin dashboard');
          router.push('/admin/dashboard');
        } else {
          console.log('[AuthModal] Redirecting to home page');
          router.push('/');
        }
      }, 1500);

      return () => clearTimeout(redirectTimer);
    }
  }, [success, isAdmin, loading, router]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('[AuthModal] Form submitted:', { mode, email });
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      if (mode === 'signup') {
        console.log('[AuthModal] Sign up mode');
        if (password !== confirmPassword) {
          console.log('[AuthModal] Passwords do not match');
          setError('Passwords do not match');
          setLoading(false);
          return;
        }
        console.log('[AuthModal] Calling signUp with email:', email);
        const { error } = await signUp(email, password);
        if (error) {
          console.error('[AuthModal] Sign up error:', error);
          setError(error.message);
        } else {
          console.log('[AuthModal] Sign up successful');
          setSuccess('Sign up successful! Please check your email to confirm your account.');
          setTimeout(() => {
            setEmail('');
            setPassword('');
            setConfirmPassword('');
            onClose();
          }, 2000);
        }
      } else {
        console.log('[AuthModal] Sign in mode');
        console.log('[AuthModal] Calling signIn with email:', email);
        const { error } = await signIn(email, password);
        if (error) {
          console.error('[AuthModal] Sign in error:', error);
          setError(error.message);
        } else {
          console.log('[AuthModal] Sign in successful');
          setSuccess('Sign in successful!');
          setTimeout(() => {
            setEmail('');
            setPassword('');
            onClose();
          }, 1000);
        }
      }
    } catch (err) {
      console.error('[AuthModal] Unexpected error:', err);
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-md mx-4 bg-slate-900 rounded-lg shadow-xl border border-slate-800 p-6 sm:p-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">
            {mode === 'signin' ? 'Sign In' : 'Create Account'}
          </h2>
          <p className="text-slate-400">
            {mode === 'signin'
              ? 'Welcome back to RKS #3 Event'
              : 'Join us for the RKS #3 Event'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email Input */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
            />
          </div>

          {/* Password Input */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
            />
          </div>

          {/* Confirm Password Input (Sign Up Only) */}
          {mode === 'signup' && (
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-300 mb-2">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
              />
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 text-sm">
              {success}
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Loading...' : mode === 'signin' ? 'Sign In' : 'Create Account'}
          </Button>
        </form>

        {/* Toggle Mode */}
        <div className="mt-6 text-center">
          <p className="text-slate-400 text-sm">
            {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
            <button
              onClick={() => {
                setMode(mode === 'signin' ? 'signup' : 'signin');
                setError(null);
                setSuccess(null);
              }}
              className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
            >
              {mode === 'signin' ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

