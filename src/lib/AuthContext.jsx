import React, { createContext, useContext, useEffect, useState } from 'react';
import { disableServerSync, enableServerSync, flushServerSync } from '@/lib/progress/sync';
import { clearNativeToken, initNativeShell, isNative, nativeSignIn } from '@/lib/native';

// Session-cookie auth (C3). Sign-in is OAuth-only and optional: an anonymous visitor is a normal
// state, never an error, and is never redirected. The server session lives in an HttpOnly cookie,
// so there is no token in JavaScript. When signed in, progress syncs to the server.
// The iOS/Android apps can't use that cookie, so they sign in through the system browser and hold
// a session token instead (src/lib/native.js); everything below works the same either way.
const AuthContext = createContext(null);

// Hosted backend target (e.g. https://api.road2cissp.com/api in production).
// Falls back to same-origin /api for local dev (Vite proxy) and the Vercel rewrite.
const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

export const AuthProvider = ({ children, initialAuth }) => {
  // initialAuth is a prerender-only override: the server entry passes
  // { user: null, isLoadingAuth: false, authChecked: true } so public
  // pages render their content instead of the loading spinner. The
  // client never passes it, so browser behaviour is unchanged.
  const [user, setUser] = useState(initialAuth?.user ?? null);
  const [isLoadingAuth, setIsLoadingAuth] = useState(
    initialAuth?.isLoadingAuth ?? true);
  const [authChecked, setAuthChecked] = useState(
    initialAuth?.authChecked ?? false);

  const loadUser = async () => {
    try {
      // credentials:include: the session cookie lives on the API origin, which
      // differs from the app origin in production (api.road2cissp.com).
      const res = await fetch(`${API_BASE}/auth/me`, {
        headers: { Accept: 'application/json' },
        credentials: 'include',
      });
      const me = res.ok ? await res.json() : null;
      setUser(me);
      try {
        const loc = localStorage.getItem('r2c_marketing_consent');
        if (me && loc) {
          localStorage.removeItem('r2c_marketing_consent');
          fetch(`${API_BASE}/welcome/consent`, { method: 'POST', credentials: 'include',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ consent: true, locale: loc }) }).catch(() => {});
        }
      } catch {}
    } catch {
      setUser(null); // network error: treat as anonymous, don't block the app
    } finally {
      setIsLoadingAuth(false);
      setAuthChecked(true);
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  // Native apps: deep-link sign-in, back button, status bar, splash.
  useEffect(() => {
    let cleanup = () => {};
    initNativeShell({
      onAuth: (result) => {
        if (result === 'signed-in') loadUser();
        else window.location.assign('/signin?error=oauth');
      },
    }).then((c) => { cleanup = c; });
    return () => cleanup();
  }, []);

  const isAuthenticated = !!user;

  const userId = user?.id;
  useEffect(() => {
    if (!authChecked || !userId) return;
    enableServerSync(userId);
    return disableServerSync;
  }, [userId, authChecked]);

  // Flush a pending progress write when the tab is hidden or closing.
  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === 'hidden') flushServerSync();
    };
    document.addEventListener('visibilitychange', onHide);
    return () => document.removeEventListener('visibilitychange', onHide);
  }, []);

  const signInWith = (provider, next) => {
    if (isNative()) {
      nativeSignIn(provider);
      return;
    }
    window.location.href = `${API_BASE}/auth/${provider}/login${next ? `?next=${encodeURIComponent(next)}` : ''}`;
  };

  const signOut = async () => {
    disableServerSync();
    try {
      await fetch(`${API_BASE}/auth/logout`, { method: 'POST', credentials: 'include' });
    } catch {
      // ignore; clear locally regardless
    }
    clearNativeToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isLoadingAuth,
        isLoadingPublicSettings: false,
        authError: null,
        authChecked,
        signInWith,
        loginWithProvider: signInWith, // legacy alias
        signOut,
        logout: signOut, // legacy alias
        navigateToLogin: () => {
          window.location.href = '/signin';
        },
        loadUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

/**
 * Like useAuth, but returns null outside AuthProvider instead of throwing —
 * for components that also render in isolation (tests, previews) and treat
 * "no auth context" as "sign-in state unknown".
 */
export const useOptionalAuth = () => useContext(AuthContext);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
