// node --test scripts/ci-changes.test.mjs: which CI jobs a pull request needs (scripts/ci-changes.mjs).
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { classify } from './ci-changes.mjs';

const none = { mobile: false, web: false, vite: false, docs: false, full: false };

test('notes need no jobs', () => {
  assert.deepEqual(
    classify([
      'ROADMAP.md',
      'AGENTS.md',
      'apps/mobile/AGENTS.md',
      'apps/web/README.md',
      'feedback/2026-11-27-brand-import-plan.md',
      'apps/docs/design/brand-home.md',
      '.changeset/brand-import.md',
      'apps/web/.claude/skills/apply-theme/SKILL.md',
      '.claude/rules/workspace.md',
    ]),
    none
  );
});

test('each app runs its own jobs; the web kit also runs the starter', () => {
  assert.deepEqual(classify(['apps/mobile/components/kit/sheet.tsx']), { ...none, mobile: true });
  assert.deepEqual(classify(['apps/web/components/ui/button.tsx']), { ...none, web: true, vite: true });
  assert.deepEqual(classify(['apps/vite/src/main.tsx']), { ...none, vite: true });
  assert.deepEqual(classify(['apps/docs/content/docs/themes.mdx']), { ...none, docs: true });
});

test('generated app files are app files, not notes', () => {
  assert.deepEqual(classify(['apps/mobile/DESIGN.md', 'apps/web/llms.txt']), { ...none, mobile: true, web: true, vite: true });
});

test('shared files run everything', () => {
  for (const file of ['packages/tokens/lib/system/import.mjs', 'package-lock.json', 'package.json', '.github/workflows/ci.yml', 'scripts/vite-sync.mjs', 'tests/react-app/src/main.tsx', 'kit.json', '.nvmrc']) {
    assert.equal(classify([file]).full, true, file);
  }
});

test('notes beside code run only what the code needs', () => {
  assert.deepEqual(classify(['ROADMAP.md', 'apps/docs/app/page.tsx', '']), { ...none, docs: true });
});

test('the CLI prints one key=value line per job', () => {
  const script = join(dirname(fileURLToPath(import.meta.url)), 'ci-changes.mjs');
  const run = spawnSync(process.execPath, [script], { input: 'apps/web/app/page.tsx\nROADMAP.md\n', encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
  assert.equal(run.stdout, 'mobile=false\nweb=true\nvite=true\ndocs=false\nfull=false\n');
});
