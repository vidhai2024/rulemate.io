// app/providers/AuthProvider.tsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import type { Subscription } from '@supabase/supabase-js';

type AppUser = {
  id: string;
  email?: string | null;
  full_name?: string | null;
};

type AuthContextValue = {
  user: AppUser | null;
  loading: boolean;
  signUp: (email: string, password: string, fullName?: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    let subscription: Subscription | null = null;

    (async () => {
      console.log('[AuthProvider] initializing session check...');
      try {
        // Attempt to get session. This should not hang — if it does, we'll log and timeout.
        const resp = await supabase.auth.getSession();
        // resp shape (v2): { data: { session }, error? }
        // Defensive checks:
        const session = (resp as any)?.data?.session ?? null;
        console.log('[AuthProvider] getSession response:', resp);
        if (session?.user && mounted) {
          const u = {
            id: session.user.id,
            email: session.user.email,
            full_name: (session.user.user_metadata as any)?.full_name ?? null,
          };
          setUser(u);
          console.log('[AuthProvider] user set from session', u);
        } else {
          console.log('[AuthProvider] no active session found');
        }
      } catch (err) {
        console.error('[AuthProvider] getSession error', err);
      } finally {
        if (mounted) {
          setLoading(false);
          console.log('[AuthProvider] finished initial session check, loading=false');
        }
      }
    })();

    // Subscribe to auth state changes
    try {
      const listener = supabase.auth.onAuthStateChange((_event, session) => {
        console.log('[AuthProvider] onAuthStateChange event:', _event, session);
        if (session?.user) {
          setUser({
            id: session.user.id,
            email: session.user.email,
            full_name: (session.user.user_metadata as any)?.full_name ?? null,
          });
        } else {
          setUser(null);
        }
      });

      // listener shape: { data: { subscription } }
      subscription = (listener as any)?.data?.subscription ?? null;
      if (!subscription) {
        console.warn('[AuthProvider] auth.onAuthStateChange returned unexpected shape:', listener);
      } else {
        console.log('[AuthProvider] auth subscription created');
      }
    } catch (err) {
      console.error('[AuthProvider] onAuthStateChange subscribe error', err);
    }

    // Safety: if nothing resolved in 8s, stop loading so UI doesn't block forever (for debug)
    const timeout = setTimeout(() => {
      if (mounted && loading) {
        console.warn('[AuthProvider] auth initialization timed out — forcing loading=false (debug only)');
        setLoading(false);
      }
    }, 8000);

    return () => {
      mounted = false;
      clearTimeout(timeout);
      try {
        if (subscription && typeof subscription.unsubscribe === 'function') {
          subscription.unsubscribe();
          console.log('[AuthProvider] auth subscription unsubscribed');
        }
      } catch (err) {
        console.warn('[AuthProvider] error unsubscribing', err);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function signUp(email: string, password: string, fullName?: string) {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName ?? null } },
      });
      if (error) throw error;
    } finally {
      setLoading(false);
    }
  }

  async function signIn(email: string, password: string) {
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;
      if (data?.user) {
        setUser({
          id: data.user.id,
          email: data.user.email,
          full_name: (data.user.user_metadata as any)?.full_name ?? null,
        });
      }
    } finally {
      setLoading(false);
    }
  }

  async function signOut() {
    try {
      await supabase.auth.signOut();
      setUser(null);
    } catch (err) {
      console.warn('[AuthProvider] signOut error', err);
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};
