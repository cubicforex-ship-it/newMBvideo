export type DisclaimerVariant = 'astrology' | 'mythology';

export const MEDIA_BOTTOM_NOTE_TEXT =
  'Note: For informational & entertainment purposes only. Not professional advice.';

export const FULL_DESCRIPTION_DISCLAIMER_TEXT =
  'Disclaimer: All astrology, numerology, palmistry, horoscope and spiritual content is based on traditional beliefs and interpretations. It is provided for informational and entertainment purposes only and should not be considered medical, financial, legal or professional advice. Individual interpretations and outcomes may vary. No results are guaranteed. Please use your own judgment when making decisions.';

export const MYTHOLOGY_MEDIA_BOTTOM_NOTE_TEXT =
  'Note: Based on Valmiki Ramayana, Vyasa Mahabharata & Puranic folklore. Educational storytelling.';

export const MYTHOLOGY_FULL_DESCRIPTION_DISCLAIMER_TEXT =
  'Disclaimer: Based on Valmiki Ramayana, Vyasa Mahabharata, Puranic texts and traditional Indian folklore. Presented for educational, historical and cultural storytelling purposes.';

const FULL_DISCLAIMER_PATTERN =
  /Disclaimer:\s*All astrology,\s*numerology,\s*palmistry,\s*horoscope and spiritual content is based on traditional beliefs/i;

const MYTHOLOGY_FULL_DISCLAIMER_PATTERN =
  /Disclaimer:\s*Based on Valmiki Ramayana,\s*Vyasa Mahabharata/i;

const SHORT_NOTE_PATTERN =
  /Note:\s*For informational\s*&\s*entertainment purposes only\.\s*Not professional advice\.?/i;

const MYTHOLOGY_SHORT_NOTE_PATTERN =
  /Note:\s*Based on Valmiki Ramayana,\s*Vyasa Mahabharata\s*&\s*Puranic folklore\.?/i;

export function hasFullDisclaimer(text: string, variant: DisclaimerVariant = 'astrology'): boolean {
  return variant === 'mythology'
    ? MYTHOLOGY_FULL_DISCLAIMER_PATTERN.test(text)
    : FULL_DISCLAIMER_PATTERN.test(text);
}

export function hasMediaBottomNote(text: string, variant: DisclaimerVariant = 'astrology'): boolean {
  return variant === 'mythology'
    ? MYTHOLOGY_SHORT_NOTE_PATTERN.test(text)
    : SHORT_NOTE_PATTERN.test(text);
}

export function stripFullDisclaimer(text: string, variant: DisclaimerVariant = 'astrology'): string {
  const clean = (text || '').trim();
  const fullText =
    variant === 'mythology' ? MYTHOLOGY_FULL_DESCRIPTION_DISCLAIMER_TEXT : FULL_DESCRIPTION_DISCLAIMER_TEXT;
  const pattern = variant === 'mythology' ? MYTHOLOGY_FULL_DISCLAIMER_PATTERN : FULL_DISCLAIMER_PATTERN;
  const match = clean.match(pattern);
  if (!match || match.index === undefined) {
    return clean;
  }
  const before = clean.slice(0, match.index).trim();
  const after = clean.slice(match.index).replace(fullText, '').trim();
  return [before, after].filter(Boolean).join('\n\n').trim();
}

export function stripAnyDisclaimer(text: string): string {
  let clean = stripFullDisclaimer(text, 'astrology');
  clean = stripFullDisclaimer(clean, 'mythology');
  return clean
    .replace(SHORT_NOTE_PATTERN, '')
    .replace(MYTHOLOGY_SHORT_NOTE_PATTERN, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * Ensures any description/caption carries the required Disclaimer cleanly once.
 * Preserves the full Disclaimer whenever maxLength permits; for ultra-tight
 * caps such as X/Twitter (270–280 chars), trims body safely and appends the compact Note.
 */
export function appendFullDisclaimer(
  text: string,
  options?: { maxLength?: number; variant?: DisclaimerVariant }
): string {
  const variant: DisclaimerVariant = options?.variant === 'mythology' ? 'mythology' : 'astrology';
  const fullText =
    variant === 'mythology' ? MYTHOLOGY_FULL_DESCRIPTION_DISCLAIMER_TEXT : FULL_DESCRIPTION_DISCLAIMER_TEXT;
  const shortText =
    variant === 'mythology' ? MYTHOLOGY_MEDIA_BOTTOM_NOTE_TEXT : MEDIA_BOTTOM_NOTE_TEXT;

  // When using mythology variant, remove any stale astrology disclaimer first
  let clean = variant === 'mythology' ? stripFullDisclaimer(text || '', 'astrology') : (text || '').trim();
  const maxLength = options?.maxLength;

  if (hasFullDisclaimer(clean, variant)) {
    if (!maxLength || clean.length <= maxLength) {
      return clean;
    }
    if (maxLength >= fullText.length + 40) {
      const before = stripFullDisclaimer(clean, variant);
      const budget = Math.max(24, maxLength - fullText.length - 6);
      const clipped = before.length > budget ? `${before.slice(0, budget).trimEnd()}...` : before;
      return clipped ? `${clipped}\n\n${fullText}` : fullText;
    }
    // Micro-limit cap (e.g. X/Twitter 270–280 chars): strip full disclaimer and fall back cleanly to compact Note
    clean = stripFullDisclaimer(clean, variant);
  }

  const withFull = clean ? `${clean}\n\n${fullText}` : fullText;

  if (!maxLength || withFull.length <= maxLength) {
    return withFull;
  }

  // Platform cap is large enough for the full disclaimer plus body summary
  if (maxLength >= fullText.length + 40) {
    const budget = Math.max(24, maxLength - fullText.length - 6);
    const clippedBody =
      clean.length > budget ? `${clean.slice(0, budget).trimEnd()}...` : clean;
    return clippedBody ? `${clippedBody}\n\n${fullText}` : fullText;
  }

  // Micro-limit platforms (e.g. X/Twitter 270–280 chars)
  if (hasMediaBottomNote(clean, variant)) {
    return clean.length <= maxLength ? clean : `${clean.slice(0, Math.max(0, maxLength - 1)).trimEnd()}…`;
  }
  const withShort = clean ? `${clean}\n\n${shortText}` : shortText;
  if (withShort.length <= maxLength) {
    return withShort;
  }
  if (maxLength >= shortText.length + 24) {
    const budget = maxLength - shortText.length - 5;
    const clippedBody = `${clean.slice(0, Math.max(10, budget)).trimEnd()}…`;
    return `${clippedBody}\n\n${shortText}`;
  }
  return `${clean.slice(0, Math.max(1, maxLength - 1)).trimEnd()}…`;
}

