// npm test -w packages/tokens: the weights a Google Fonts family loads (fontByFamily, lib/theme/google-weights.mjs),
// and the code the fonts target writes for them. next/font and @expo-google-fonts both fail on a weight a family lacks.
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { loadTokens } from '../lib/resolve.mjs';
import { applySystem, familyWeights, fontByFamily } from '../lib/theme/index.mjs';
import fontsTarget from '../targets/fonts.mjs';

const pkg = join(dirname(fileURLToPath(import.meta.url)), '..');
const base = JSON.parse(readFileSync(join(pkg, 'test/fixtures/halftone-tokens.json'), 'utf8'));

test('a family loads the weights it has from 400 to 700, else its nearest one', () => {
  assert.deepEqual(fontByFamily('Lato').weights, [400, 700], 'Lato has 100, 300, 400, 700, 900');
  assert.deepEqual(fontByFamily('Fragment Mono').weights, [400]);
  assert.deepEqual(fontByFamily('Amatic SC').weights, [400, 700]);
  assert.deepEqual(fontByFamily('lato').weights, [400, 700], 'names match in any case');
  assert.deepEqual(fontByFamily('Inter').weights, [400, 500, 600, 700], 'a curated font keeps its own list');
  assert.deepEqual(fontByFamily('A Face Google Has Never Heard Of').weights, [400, 500, 600, 700], 'unknown: 400 to 700, as before');
  assert.deepEqual(familyWeights('Nunito'), [400, 500, 600, 700]);
});

test('the fonts target names only weights a family has, for next/font and Expo', async () => {
  const { tokens } = applySystem(base, { name: 'Weights', fonts: { body: 'Lato', mono: 'Fragment Mono' } });
  const dir = mkdtempSync(join(tmpdir(), 'halftone-fonts-'));
  try {
    const file = join(dir, 'tokens.json');
    writeFileSync(file, JSON.stringify(tokens));
    const ctx = { ...(await loadTokens(file)), header: 'test' };
    const [nextOut] = fontsTarget(ctx, { platform: 'next', out: 'app/fonts.ts' });
    assert.match(nextOut.contents, /Lato\(\{ subsets: \['latin'\], weight: \['400', '700'\]/);
    assert.match(nextOut.contents, /Fragment_Mono\(\{ subsets: \['latin'\], weight: \['400'\]/);
    const [expoOut] = fontsTarget(ctx, { platform: 'expo', out: 'lib/fonts.ts' });
    assert.match(expoOut.contents, /Lato_400Regular/);
    assert.match(expoOut.contents, /Lato_700Bold/);
    assert.doesNotMatch(expoOut.contents, /Lato_500Medium|Lato_600SemiBold|FragmentMono_700Bold/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
