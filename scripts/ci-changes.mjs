#!/usr/bin/env node
/**
 * Which CI jobs a pull request needs, from the files it changes. CI's `changes` job pipes
 * `git diff --name-only base...head` in and writes the result to $GITHUB_OUTPUT:
 *
 *   git diff --name-only "$BASE...$HEAD" | node scripts/ci-changes.mjs >> "$GITHUB_OUTPUT"
 *
 * Prints mobile, web, vite, docs and full, each `true` or `false`. The rules:
 *   - notes (feedback/, apps/docs/design/, READMEs, agent guides, the roadmap, changeset text, skills, root .claude/)
 *     need nothing
 *   - apps/mobile → mobile; apps/web → web and vite (the starter must match the web registry); apps/vite → vite;
 *     apps/docs → docs
 *   - anything else (packages/, root package files, scripts/, tests/, .github/, kit.json …) → full: every job
 * A push to main, the nightly run, a `full-ci` label and the Version Packages PR run everything regardless (ci.yml).
 */
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const NOTE_NAMES = new Set(['README.md', 'AGENTS.md', 'CLAUDE.md', 'BACKLOG.md', 'ROADMAP.md', 'LICENSE']);

/** True for a file that no job reads: prose for people and agents. */
export function isNote(file) {
  const name = file.split('/').at(-1);
  return (
    NOTE_NAMES.has(name) ||
    file.startsWith('feedback/') ||
    file.startsWith('apps/docs/design/') ||
    /^\.changeset\/[^/]+\.md$/.test(file) ||
    /(^|\/)\.claude\/skills\/.+\.md$/.test(file) ||
    file.startsWith('.claude/') ||
    file === '.gitignore'
  );
}

const APPS = { 'apps/mobile/': ['mobile'], 'apps/web/': ['web', 'vite'], 'apps/vite/': ['vite'], 'apps/docs/': ['docs'] };

/** { mobile, web, vite, docs, full } for a list of changed paths. */
export function classify(files) {
  const out = { mobile: false, web: false, vite: false, docs: false, full: false };
  for (const file of files.map((f) => f.trim()).filter(Boolean)) {
    if (isNote(file)) continue;
    const app = Object.keys(APPS).find((prefix) => file.startsWith(prefix));
    if (app) for (const job of APPS[app]) out[job] = true;
    else out.full = true;
  }
  return out;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const result = classify(readFileSync(0, 'utf8').split('\n'));
  for (const [key, value] of Object.entries(result)) console.log(`${key}=${value}`);
}
