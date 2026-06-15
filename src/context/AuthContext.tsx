import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';

type AuthMode = 'supabase';

interface CustomerUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  pincode?: string;
}

interface SignupInput {
  name: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  pincode?: string;
  password: string;
}

interface LoginInput {
  email: string;
  password: string;
}

interface AuthResult {
  ok: boolean;
  message?: string;
}

interface AuthContextType {
  authMode: AuthMode;
  loading: boolean;
  user: CustomerUser | null;
  login: (input: LoginInput) => Promise<AuthResult>;
  signup: (input: SignupInput) => Promise<AuthResult>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

function profileFromSupabaseUser(user: User): CustomerUser {
  return {
    id: user.id,
    name: String(user.user_metadata?.name || user.email?.split('@')[0] || 'Customer'),
    email: user.email || '',
    phone: String(user.user_metadata?.phone || ''),
    address: String(user.user_metadata?.address || ''),
    city: String(user.user_metadata?.city || ''),
    pincode: String(user.user_metadata?.pincode || ''),
  };
}

async function saveProfile(userId: string, input: Omit<SignupInput, 'password'>) {
  const profile = {
    id: userId,
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    phone: input.phone?.trim() || null,
    address: input.address?.trim() || null,
    city: input.city?.trim() || null,
    pincode: input.pincode?.trim() || null,
    updated_at: new Date().toISOString(),
  };

  return supabase.from('profiles').upsert(profile, { onConflict: 'id' });
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<CustomerUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setUser(data.session?.user ? profileFromSupabaseUser(data.session.user) : null);
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ? profileFromSupabaseUser(session.user) : null);
      setLoading(false);
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const signup = useCallback(async (input: SignupInput): Promise<AuthResult> => {
    const email = input.email.trim().toLowerCase();
    const name = input.name.trim();
    const password = input.password.trim();

    if (!name || !email || !password) {
      return { ok: false, message: 'Name, email, and password are required.' };
    }

    if (password.length < 6) {
      return { ok: false, message: 'Password must be at least 6 characters.' };
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          phone: input.phone?.trim(),
          address: input.address?.trim(),
          city: input.city?.trim(),
          pincode: input.pincode?.trim(),
        },
      },
    });

    if (error) return { ok: false, message: error.message };

    if (data.user) {
      const { error: profileError } = await saveProfile(data.user.id, { ...input, email, name });
      if (profileError) {
        return { ok: false, message: `Account created, but profile save failed: ${profileError.message}` };
      }
      setUser(profileFromSupabaseUser(data.user));
    }

    return { ok: true };
  }, []);

  const login = useCallback(async (input: LoginInput): Promise<AuthResult> => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: input.email.trim().toLowerCase(),
      password: input.password.trim(),
    });

    if (error) return { ok: false, message: error.message };
    if (data.user) setUser(profileFromSupabaseUser(data.user));

    return { ok: true };
  }, []);

  const logout = useCallback(async () => {
    await supabase.auth.signOut();
    setUser(null);
  }, []);

  const value = useMemo<AuthContextType>(() => ({
    authMode: 'supabase',
    loading,
    user,
    login,
    signup,
    logout,
  }), [loading, login, logout, signup, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
