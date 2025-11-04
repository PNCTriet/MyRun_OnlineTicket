"use client";
import { createClient } from '@/lib/supabase';
import { User } from '@supabase/supabase-js';
import { createContext, useContext, useEffect, useState } from 'react';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
  signInWithGoogle: (redirectTo?: string, tickets?: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    // Get initial session
    const getInitialSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      setLoading(false);
    };

    getInitialSession();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setUser(session?.user ?? null);
        setLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, [supabase.auth]);

  const signOut = async () => {
    try {
      await supabase.auth.signOut();
    } finally {
      // Redirect to centralized Gateway logout to clear gateway session too
      const redirectBack = `${window.location.origin}/`;
      const gatewayLogout = `https://auth.howlstudio.tech/auth/logout?redirect_to=${encodeURIComponent(redirectBack)}`;
      window.location.href = gatewayLogout;
    }
  };

  const signInWithGoogle = async (redirectTo?: string, tickets?: string) => {
    // client intended redirect after inject finishes
    const clientRedirect = redirectTo || window.location.pathname || '/'
    const encodedClientRedirect = encodeURIComponent(clientRedirect)
    const ticketsParam = tickets ? `&tickets=${encodeURIComponent(tickets)}` : ''

    // Build client inject URL that Gateway will redirect back to
    // Example: https://quyech.com/inject?post_login_redirect=%2Fcheckout&tickets=abc
    const clientInjectUrl = `${window.location.origin}/inject?post_login_redirect=${encodedClientRedirect}${ticketsParam}`

    // Gateway entrypoint (Gateway performs OAuth and then redirects to clientInjectUrl with token params)
    const gatewayUrl = `https://auth.howlstudio.tech/auth/callback?redirect_to=${encodeURIComponent(clientInjectUrl)}`

    // Hard redirect to Gateway
    window.location.href = gatewayUrl
  };

  const value = {
    user,
    loading,
    signOut,
    signInWithGoogle,
  };

  return (
    <AuthContext.Provider value={value}>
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