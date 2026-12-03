import { afterEach, expect, it, vi } from 'vitest';
import { completeLesson } from '@/lib/academy';
import { progressApi } from '@/api/progress';
import { disableServerSync, enableServerSync, importLegacyProgress } from './sync';

afterEach(() => {
  disableServerSync();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

it('keeps each account, guest, and legacy progress separate across account changes', async () => {
  vi.useFakeTimers();
  const data = new Map([['itfund-academy-v1', JSON.stringify({ xp: 900 })]]);
  vi.stubGlobal('localStorage', {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
  });
  vi.stubGlobal('window', new EventTarget());
  const get = vi.spyOn(progressApi, 'get').mockResolvedValue({ state: {}, version: 0 });
  const put = vi.spyOn(progressApi, 'put').mockResolvedValue({ version: 1 });

  disableServerSync();
  completeLesson('guest-lesson', 100);
  await enableServerSync('alice');
  completeLesson('alice-lesson', 100);

  await enableServerSync('bob');
  await vi.advanceTimersByTimeAsync(3000);
  expect(put).not.toHaveBeenCalled();
  expect(get.mock.calls).toEqual([['alice'], ['bob']]);
  expect(JSON.parse(data.get('itfund-academy-v2:user:bob'))).toEqual({});

  expect(importLegacyProgress('alice')).toBe(false);
  expect(importLegacyProgress('bob')).toBe(true);
  await vi.advanceTimersByTimeAsync(3000);
  expect(put).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ xp: 900 }), 0, 'bob');

  expect(JSON.parse(data.get('itfund-academy-v2:user:alice')).lessons).toHaveProperty('alice-lesson');
  expect(JSON.parse(data.get('itfund-academy-v2:guest')).lessons).toHaveProperty('guest-lesson');
  expect(JSON.parse(data.get('itfund-academy-v1'))).toEqual({ xp: 900 });
});
