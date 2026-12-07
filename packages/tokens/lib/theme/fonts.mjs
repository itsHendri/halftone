/**
 * The curated font list for theme recipes. Every family is on Google Fonts (for the docs preview and
 * next/font) and has an @expo-google-fonts package (for native), with 400–700 available: the kits' live
 * preview asks Google Fonts for exactly those weights, and a family without one fails the whole request.
 *
 * APPEND-ONLY: a theme code stores a font's index in this list. Never reorder or remove an entry;
 * retire one by marking it `hidden: true` (old codes still resolve, the picker stops offering it).
 *
 *   id          stable id, also the @expo-google-fonts package suffix
 *   family      the Google Fonts family name
 *   category    sans | serif | display | mono — for grouping in the picker; mono fonts are the mono role's
 *               choices (code, figures), and can be a heading or body font too
 *   system      the platform's own font for its role: nothing to load
 *   weights     the static weights we load (400–700); a class asking for another snaps to the nearest
 *   expoPrefix  the export prefix of the @expo-google-fonts package (Inter_600SemiBold → 'Inter')
 *   fontsource  'static' when only @fontsource/<id> exists; every other family has @fontsource-variable/<id>
 *               (for a shadcn project: lib/theme/shadcn.mjs shadcnFont)
 */
import { GOOGLE_WEIGHTS } from './google-weights.mjs';

export const FONTS = [
  { id: 'system', family: 'System', category: 'sans', weights: [400, 500, 600, 700, 800], system: true },
  { id: 'inter', family: 'Inter', category: 'sans', weights: [400, 500, 600, 700], expoPrefix: 'Inter' },
  { id: 'geist', family: 'Geist', category: 'sans', weights: [400, 500, 600, 700], expoPrefix: 'Geist' },
  { id: 'dm-sans', family: 'DM Sans', category: 'sans', weights: [400, 500, 600, 700], expoPrefix: 'DMSans' },
  { id: 'manrope', family: 'Manrope', category: 'sans', weights: [400, 500, 600, 700], expoPrefix: 'Manrope' },
  { id: 'plus-jakarta-sans', family: 'Plus Jakarta Sans', category: 'sans', weights: [400, 500, 600, 700], expoPrefix: 'PlusJakartaSans' },
  { id: 'outfit', family: 'Outfit', category: 'sans', weights: [400, 500, 600, 700], expoPrefix: 'Outfit' },
  { id: 'space-grotesk', family: 'Space Grotesk', category: 'sans', weights: [400, 500, 600, 700], expoPrefix: 'SpaceGrotesk' },
  { id: 'ibm-plex-sans', family: 'IBM Plex Sans', category: 'sans', weights: [400, 500, 600, 700], expoPrefix: 'IBMPlexSans' },
  { id: 'nunito', family: 'Nunito', category: 'sans', weights: [400, 500, 600, 700], expoPrefix: 'Nunito' },
  { id: 'bricolage-grotesque', family: 'Bricolage Grotesque', category: 'display', weights: [400, 500, 600, 700], expoPrefix: 'BricolageGrotesque' },
  { id: 'fraunces', family: 'Fraunces', category: 'serif', weights: [400, 500, 600, 700], expoPrefix: 'Fraunces' },
  { id: 'playfair-display', family: 'Playfair Display', category: 'serif', weights: [400, 500, 600, 700], expoPrefix: 'PlayfairDisplay' },
  { id: 'lora', family: 'Lora', category: 'serif', weights: [400, 500, 600, 700], expoPrefix: 'Lora' },
  { id: 'source-serif-4', family: 'Source Serif 4', category: 'serif', weights: [400, 500, 600, 700], expoPrefix: 'SourceSerif4' },
  // Mono (the typeset's mono role). system-mono is the platform's monospace font; Menlo is what tokens.json
  // has always said for it.
  { id: 'system-mono', family: 'Menlo', category: 'mono', weights: [400, 500, 600, 700], system: true },
  { id: 'jetbrains-mono', family: 'JetBrains Mono', category: 'mono', weights: [400, 500, 600, 700], expoPrefix: 'JetBrainsMono' },
  { id: 'geist-mono', family: 'Geist Mono', category: 'mono', weights: [400, 500, 600, 700], expoPrefix: 'GeistMono' },
  { id: 'ibm-plex-mono', family: 'IBM Plex Mono', category: 'mono', weights: [400, 500, 600, 700], expoPrefix: 'IBMPlexMono', fontsource: 'static' },
  { id: 'roboto-mono', family: 'Roboto Mono', category: 'mono', weights: [400, 500, 600, 700], expoPrefix: 'RobotoMono' },
  { id: 'fira-code', family: 'Fira Code', category: 'mono', weights: [400, 500, 600, 700], expoPrefix: 'FiraCode' },
  { id: 'source-code-pro', family: 'Source Code Pro', category: 'mono', weights: [400, 500, 600, 700], expoPrefix: 'SourceCodePro' },
];

export const fontById = (id) => FONTS.find((f) => f.id === id);

const KIT_WEIGHTS = [400, 500, 600, 700];
let googleWeights;

/**
 * The weights to load for a Google Fonts family: the ones it has from 400–700 (Lato: 400 and 700; Fragment Mono: 400),
 * or, with none there, its one nearest to that range. A family the table doesn't know loads 400–700.
 */
export function familyWeights(family) {
  googleWeights ??= new Map(Object.entries(GOOGLE_WEIGHTS).map(([name, digits]) => [name.toLowerCase(), [...digits].map((d) => Number(d) * 100)]));
  const has = googleWeights.get(String(family).trim().toLowerCase());
  if (!has) return [...KIT_WEIGHTS];
  const inRange = has.filter((w) => KIT_WEIGHTS.includes(w));
  if (inRange.length) return inRange;
  const distance = (w) => (w < 400 ? 400 - w : w - 700);
  return [has.reduce((best, w) => (distance(w) < distance(best) ? w : best))];
}

/**
 * A font for any Google Fonts family (a system's fonts can be any): its curated entry, or one made from the
 * name the way @expo-google-fonts and next/font name it ('Inter Tight' → inter-tight, InterTight_600SemiBold,
 * Inter_Tight), loading the weights it has from 400–700 (familyWeights). next/font and @expo-google-fonts both
 * fail on a weight a family doesn't have; a class asking for a missing one gets the nearest (nearestWeight).
 */
export function fontByFamily(family) {
  const name = String(family).trim();
  const curated = FONTS.find((f) => f.family.toLowerCase() === name.toLowerCase());
  if (curated) return curated;
  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return { id, family: name, category: 'sans', weights: familyWeights(name), expoPrefix: name.replace(/[^A-Za-z0-9]/g, '') };
}

/** The nearest loaded weight of a font to the one a class asks for. */
export function nearestWeight(font, weight) {
  return font.weights.reduce((best, w) => (Math.abs(w - weight) < Math.abs(best - weight) ? w : best), font.weights[0]);
}

/** Google Fonts CSS for a set of families (docs preview and embeds; the kits bundle their fonts). */
export function googleFontsHref(ids) {
  const families = [...new Set(ids)]
    .map(fontById)
    .filter((f) => f && !f.system)
    .map((f) => `family=${f.family.replace(/ /g, '+')}:wght@${f.weights.join(';')}`);
  return families.length ? `https://fonts.googleapis.com/css2?${families.join('&')}&display=swap` : null;
}
