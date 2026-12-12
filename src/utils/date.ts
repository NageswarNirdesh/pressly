/** Format an ISO date string (YYYY-MM-DD) for display */
export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/** Format an ISO date string with full month name for article pages */
export function formatDateLong(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/** Returns true if dateA is more recent than dateB */
export function isNewerThan(dateA: string, dateB: string): boolean {
  return new Date(dateA).getTime() > new Date(dateB).getTime();
}
