import { afterEach, describe, expect, it, vi } from 'vitest';
import { formatRelative } from '@/utils/format';

describe('formatRelative', () => {
  afterEach(() => vi.useRealTimers());

  it('não arredonda para cima os intervalos de tempo', () => {
    const now = new Date('2026-01-10T12:00:00Z');
    vi.useFakeTimers();
    vi.setSystemTime(now);
    const ago = (ms: number) => new Date(now.getTime() - ms).toISOString();
    expect(formatRelative(ago(50_000))).toBe('agora');
    expect(formatRelative(ago(59.6 * 60_000))).toBe('há 59 min');
    expect(formatRelative(ago(23.6 * 3_600_000))).toBe('há 23 h');
  });
});
