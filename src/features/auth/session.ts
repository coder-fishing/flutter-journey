'use client';

import { useEffect, useSyncExternalStore } from 'react';
import type { Session } from '@supabase/supabase-js';

interface SessionState {
  status: 'loading' | 'disabled' | 'ready' | 'error';
  account: { id: string; email: string | undefined; lastSignIn: string | undefined } | null;
  recovering: boolean;
  redirectError: boolean;
}

const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
const initial: SessionState = { status: configured ? 'loading' : 'disabled', account: null, recovering: false, redirectError: false };

let state = initial;
let started = false;
const listeners = new Set<() => void>();

function publish(next: SessionState) {
  state = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

function accountFrom(session: Session | null) {
  const user = session?.user;
  return user ? { id: user.id, email: user.email, lastSignIn: user.last_sign_in_at } : null;
}

function start() {
  if (started || !configured) return;
  started = true;
  const redirect = new URL(window.location.href);
  const redirectError = redirect.searchParams.has('error_code')
    || new URLSearchParams(redirect.hash.slice(1)).has('error_code');

  void import('@/lib/supabase/browser').then(({ getSupabaseBrowserClient }) => {
    // The SDK owns storage, refresh, and cross-tab updates. Keep just display data here.
    getSupabaseBrowserClient().auth.onAuthStateChange((event, session) => {
      const account = accountFrom(session);
      publish({
        status: 'ready',
        account,
        recovering: Boolean(account && (event === 'PASSWORD_RECOVERY'
          || (state.recovering && state.account?.id === account.id))),
        redirectError: event === 'INITIAL_SESSION' && !account && redirectError,
      });
    });
  }).catch(() => publish({ ...initial, status: 'error' }));
}

export function useAccountSession() {
  const snapshot = useSyncExternalStore(subscribe, () => state, () => initial);
  useEffect(start, []);
  return snapshot;
}

export function currentAccountId() {
  return state.account?.id ?? null;
}

export function finishRecovery() {
  publish({ ...state, recovering: false });
}
