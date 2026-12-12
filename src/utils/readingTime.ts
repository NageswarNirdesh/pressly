/**
 * Reading time utility — strips markup and estimates read time at 200 wpm.
 */

const WORDS_PER_MINUTE = 200;

/**
 * Returns the estimated reading time in whole minutes (minimum 1).
 *
 * @param body - Raw HTML, MDX, or plain text content of an article.
 */
export function calculateReadingTime(body: string): number {
  // Remove HTML / MDX tags (angle-bracket blocks, including self-closing)
  const stripped = body
    .replace(/<[^>]*>/g, ' ')   // remove tags
    .replace(/\{[^}]*\}/g, ' ') // remove MDX expression blocks  {/* … */} / {var}
    .replace(/\s+/g, ' ')       // collapse whitespace
    .trim();

  if (stripped.length === 0) return 1;

  const wordCount = stripped.split(' ').filter((w) => w.length > 0).length;
  const minutes = Math.ceil(wordCount / WORDS_PER_MINUTE);

  return Math.max(1, minutes);
}
