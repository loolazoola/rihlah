'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'admin' | 'super_admin' | 'any';
}

/**
 * ProtectedRoute Component
 * 
 * Protects routes based on authentication and role requirements.
 * 
 * Usage:
 * <ProtectedRoute requiredRole="admin">
 *   <AdminDashboard />
 * </ProtectedRoute>
 */
export function ProtectedRoute({ 
  children, 
  requiredRole = 'any' 
}: ProtectedRouteProps) {
  const router = useRouter();
  const { user, profile, loading, isAdmin } = useAuth();

  useEffect(() => {
    if (loading) return; // Wait for auth to load

    // Not authenticated
    if (!user || !profile) {
      router.push('/');
      return;
    }

    // Check role requirements
    if (requiredRole === 'admin' && !isAdmin) {
      router.push('/');
      return;
    }

    if (requiredRole === 'super_admin' && profile.role !== 'super_admin') {
      router.push('/');
      return;
    }
  }, [user, profile, loading, isAdmin, requiredRole, router]);

  // Show loading state while checking auth
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Not authorized
  if (!user || !profile) {
    return null;
  }

  if (requiredRole === 'admin' && !isAdmin) {
    return null;
  }

  if (requiredRole === 'super_admin' && profile.role !== 'super_admin') {
    return null;
  }

  return <>{children}</>;
}

