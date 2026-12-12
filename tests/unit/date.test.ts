import { describe, it, expect } from 'vitest';
import { formatDate, formatDateLong, isNewerThan } from '../../src/utils/date.ts';

describe('formatDate', () => {
  it('formats a valid ISO date to short format', () => {
    expect(formatDate('2026-12-01')).toBe('Dec 1, 2026');
  });

  it('formats January correctly', () => {
    expect(formatDate('2026-01-15')).toBe('Jan 15, 2026');
  });

  it('handles single-digit day', () => {
    expect(formatDate('2026-03-05')).toBe('Mar 5, 2026');
  });
});

describe('formatDateLong', () => {
  it('formats a valid ISO date to long format', () => {
    expect(formatDateLong('2026-12-01')).toBe('December 1, 2026');
  });

  it('formats month name in full', () => {
    expect(formatDateLong('2026-07-04')).toBe('July 4, 2026');
  });
});

describe('isNewerThan', () => {
  it('returns true when dateA is more recent', () => {
    expect(isNewerThan('2026-12-01', '2026-11-01')).toBe(true);
  });

  it('returns false when dateA is older', () => {
    expect(isNewerThan('2026-01-01', '2026-12-01')).toBe(false);
  });

  it('returns false for same dates', () => {
    expect(isNewerThan('2026-06-15', '2026-06-15')).toBe(false);
  });
});
