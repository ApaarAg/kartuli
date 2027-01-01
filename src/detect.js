// Guess whether Latin text is really Georgian, by looking for common Georgian words.
import { normalize } from './normalize.js';
import { assertText } from './validate.js';

// Words that are also everyday English words, such as "me", "is", "sad" and "an", are left out.
const COMMON_WORDS = new Set(
  [
    'ar', 'ara', 'aris', 'arian', 'var', 'xar', 'vart', 'xart', 'iyo', 'ikneba',
    'ra', 'ras', 'rogor', 'ratom', 'rodis', 'ramdeni', 'romeli', 'girs',
    'da', 'tu', 'magram', 'ki', 'aseve', 'kidev', 'ukve', 'axla',
    'es', 'shen', 'chven', 'tqven', 'isini', 'chemi', 'sheni', 'chveni', 'tqveni',
    'minda', 'ginda', 'unda', 'makvs', 'gaqvs', 'aqvs', 'shemidzlia', 'vici',
    'gamarjoba', 'madloba', 'gmadlobt', 'kargi', 'kargad', 'gtxovt', 'bodishi',
    'dges', 'xval', 'gushin', 'didi', 'patara', 'dzalian', 'cota', 'bevri',
  ].map(normalize),
);

/** True if at least half of the Latin words in `text` are common Georgian words. */
export const looksLikeGeorgian = (text) => {
  assertText('looksLikeGeorgian', 'text', text);

  const words = (text.match(/[a-z'’ʼ`]+/gi) ?? []).map(normalize).filter(Boolean);
  const known = words.filter((word) => COMMON_WORDS.has(word)).length;
  return known > 0 && known * 2 >= words.length;
};
