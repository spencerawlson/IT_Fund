// Connects the Academy store to the server when signed in. AuthContext calls enable/disable as the
// session changes, and flush on tab-hide. localStorage remains the working copy either way, so the
// app never blocks on the network.
import { setProgressAdapter } from '@/lib/academy';
import { GUEST_PROGRESS_KEY, localStorageAdapter } from './storage';
import { serverAdapter } from './serverAdapter';
import { progressApi } from '@/api/progress';
import { mergeProgress } from './merge';

const legacy = localStorageAdapter('itfund-academy-v1');
let current = null;
let currentUserId = null;

function readLegacyProgress() {
  const state = legacy.load();
  return state && typeof state === 'object' && !Array.isArray(state) && Object.keys(state).length
    ? state
    : null;
}

export function hasLegacyProgress() {
  return !!readLegacyProgress();
}

export function importLegacyProgress(userId) {
  const state = readLegacyProgress();
  if (!current || userId !== currentUserId || !state) return false;
  current.save(mergeProgress(current.load() || {}, state));
  setProgressAdapter(current);
  return true;
}

/** Switch to the server-backed adapter and merge server progress into local (once, on sign-in). */
export async function enableServerSync(userId) {
  current?.dispose();
  currentUserId = userId;
  current = serverAdapter({
    key: `itfund-academy-v2:user:${userId}`,
    client: {
      get: () => progressApi.get(userId),
      put: (state, version) => progressApi.put(state, version, userId),
    },
  });
  setProgressAdapter(current);
  try {
    await current.sync();
  } catch {
    // Offline or server error: keep working from the local copy; a later save() retries.
  }
}

/** Revert to the plain local adapter (on sign-out). */
export function disableServerSync() {
  current?.dispose();
  current = null;
  currentUserId = null;
  setProgressAdapter(localStorageAdapter(GUEST_PROGRESS_KEY));
}

/** Push any pending debounced write immediately (tab hidden / closing). */
export function flushServerSync() {
  return current?.flush?.();
}
