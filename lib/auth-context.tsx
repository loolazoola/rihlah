'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Session, User } from '@supabase/supabase-js';
import { supabase } from './supabase';

export type UserRole = 'user' | 'admin' | 'super_admin';

export interface UserProfile {
  id: string;
  full_name: string | null;
  phone_number: string | null;
  address: string | null;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  profile: UserProfile | null;
  loading: boolean;
  isAdmin: boolean;
  signUp: (email: string, password: string) => Promise<{ error: Error | null }>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<{ error: Error | null }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch user profile from database
  const fetchUserProfile = async (userId: string) => {
    console.log('[AuthContext] fetchUserProfile called for userId:', userId);
    try {
      console.log('[AuthContext] Querying profiles table for user:', userId);
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      console.log('[AuthContext] Profile query result:', { data, error });

      // If profile doesn't exist, create one with default values
      if (error?.code === 'PGRST116') {
        // PGRST116 = no rows returned
        console.log('[AuthContext] Profile not found (PGRST116), creating default profile for user:', userId);
        return await createDefaultProfile(userId);
      }

      if (error) {
        // Log detailed error information for debugging
        console.error('[AuthContext] Error fetching profile:', {
          code: error.code,
          message: error.message,
          details: error.details,
          hint: error.hint,
          status: error.status,
        });

        // If it's a permission error (PGRST403), try to create the profile
        if (error.code === 'PGRST403' || error.status === 403) {
          console.log('[AuthContext] Permission denied (PGRST403), attempting to create default profile for user:', userId);
          return await createDefaultProfile(userId);
        }

        console.log('[AuthContext] Returning null due to error');
        return null;
      }

      console.log('[AuthContext] Profile fetched successfully:', data);
      return data as UserProfile;
    } catch (error) {
      console.error('[AuthContext] Error fetching profile (catch block):', error);
      return null;
    }
  };

  // Create a default profile for a user
  const createDefaultProfile = async (userId: string) => {
    console.log('[AuthContext] createDefaultProfile called for userId:', userId);
    try {
      const profileData = {
        id: userId,
        full_name: null,
        phone_number: null,
        address: null,
        role: 'user',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      console.log('[AuthContext] Inserting default profile:', profileData);
      const { data, error } = await supabase
        .from('profiles')
        .insert(profileData)
        .select()
        .single();

      console.log('[AuthContext] Profile insert result:', { data, error });

      if (error) {
        console.error('[AuthContext] Error creating default profile:', {
          code: error.code,
          message: error.message,
          details: error.details,
          hint: error.hint,
          status: error.status,
        });
        return null;
      }

      console.log('[AuthContext] Default profile created successfully for user:', userId, data);
      return data as UserProfile;
    } catch (error) {
      console.error('[AuthContext] Error creating default profile (catch block):', error);
      return null;
    }
  };

  useEffect(() => {
    // Check for existing session on mount
    const checkSession = async () => {
      console.log('[AuthContext] checkSession called');
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        console.log('[AuthContext] Session retrieved:', { session: session?.user?.email });
        setSession(session);
        setUser(session?.user ?? null);

        // Fetch profile if user exists
        if (session?.user?.id) {
          console.log('[AuthContext] Fetching profile for user:', session.user.id);
          const userProfile = await fetchUserProfile(session.user.id);
          console.log('[AuthContext] Profile set:', userProfile);
          setProfile(userProfile);
        }
      } catch (error) {
        console.error('[AuthContext] Error checking session:', error);
      } finally {
        setLoading(false);
      }
    };

    checkSession();

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      console.log('[AuthContext] Auth state changed:', { event: _event, user: session?.user?.email });
      setSession(session);
      setUser(session?.user ?? null);

      // Fetch profile on auth state change
      if (session?.user?.id) {
        console.log('[AuthContext] Fetching profile after auth state change for user:', session.user.id);
        const userProfile = await fetchUserProfile(session.user.id);
        console.log('[AuthContext] Profile set after auth state change:', userProfile);
        setProfile(userProfile);
      } else {
        console.log('[AuthContext] No user, clearing profile');
        setProfile(null);
      }
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  const signUp = async (email: string, password: string) => {
    console.log('[AuthContext] signUp called with email:', email);
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
      });
      if (error) {
        console.error('[AuthContext] signUp error:', error);
      } else {
        console.log('[AuthContext] signUp successful');
      }
      return { error };
    } catch (error) {
      console.error('[AuthContext] signUp catch error:', error);
      return { error: error as Error };
    }
  };

  const signIn = async (email: string, password: string) => {
    console.log('[AuthContext] signIn called with email:', email);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        console.error('[AuthContext] signIn error:', error);
      } else {
        console.log('[AuthContext] signIn successful');
      }
      return { error };
    } catch (error) {
      console.error('[AuthContext] signIn catch error:', error);
      return { error: error as Error };
    }
  };

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      return { error };
    } catch (error) {
      return { error: error as Error };
    }
  };

  const isAdmin = profile?.role === 'admin' || profile?.role === 'super_admin';

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        profile,
        loading,
        isAdmin,
        signUp,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

