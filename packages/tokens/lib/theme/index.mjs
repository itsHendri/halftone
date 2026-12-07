/**
 * @halftone-ds/tokens/theme — theme recipes, the generator, codes, presets and CSS output. Pure ESM
 * with no Node APIs: the docs site runs it in the browser for the live picker, and the CLI runs it to
 * commit a theme into tokens.json (`halftone-tokens theme apply`).
 */
export { generateTheme } from './generate.mjs';
export { encodeRecipe, decodeRecipe, isThemeCode } from './codec.mjs';
export { bezierCss, DURATION_NAMES, EASING_NAMES, MOTION_DEFAULTS, MOTION_USE, motionFor, scaleSpring, SPEED, SPRING_NAMES, springCss } from './motion.mjs';
export { DEFAULT_RECIPE, defaultMotion, defaultStyles, defaultTypeset, MOTION_KEYS, FLOW, LEADING, OPTIONS, normalizeRecipe, sameRecipe, RECIPE_VERSION, resolveTextStyles, STYLE_KEYS, TEXT_DEFAULTS, TEXT_STYLES, textEdits, TYPESET_KEYS } from './recipe.mjs';
export { FONTS, familyWeights, fontByFamily, fontById, googleFontsHref } from './fonts.mjs';
export { PRESETS, presetById } from './presets.mjs';
export { motionVars, styleVars, textStyleVars, themeTextStyles, themeVars, themeCss, themeHex, typeVars } from './vars.mjs';
export { applyRecipe, themeStatus, THEME_EXTENSION } from './apply.mjs';
// Systems (lib/system): also @halftone-ds/tokens/system.
export * from '../system/index.mjs';
export { BRAND_RAMPS } from './palettes.mjs';
export {
  decodeShadcnPreset,
  encodeShadcnPreset,
  isShadcnPresetCode,
  recipeFromShadcn,
  SHADCN_FONTS_URL,
  shadcnFont,
  shadcnFontPath,
  shadcnTheme,
} from './shadcn.mjs';
export { CVD_TYPES, cvdWarnings, describeCvdWarnings, DISTINCT_PAIRS, MIN_DELTA_E, pairDistances, simulateCvd } from '../cvd.mjs';

export { AA, AA_NON_TEXT, componentContrast, contrastPairs, contrastReport } from '../contrast.mjs';
export {
  CASES,
  COMPONENT_NAMES,
  COMPONENTS,
  componentColors,
  componentPairs,
  componentVarNames,
  componentVars,
  CORNERS,
  defaultCorner,
  defaultShadow,
  defaultStyle,
  fittedLeading,
  ICON_DEFAULT,
  RING_WIDTH,
  SHADOWS,
  SLOT_VAR,
  SLOTS,
  TOUCH_TARGET,
  WEIGHTS,
} from './components.mjs';
export { apcaContrast } from '../apca.mjs';
