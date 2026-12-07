# Brief: the local brand MCP (phase 2 of "Halftone as the home for brands")

2026-12-07. A brief for a new session, not a plan: the session plans first (ROADMAP: plan before building), and
Hendri agrees the plan before any code. The strategy behind it is `apps/docs/design/brand-home.md`.

## The goal

Any agent, in any repo, can ask "what does this brand look and sound like, and what do I build it with?" and get
the same answer, from the brand folders Hendri already keeps. One command, run locally, no account:

```bash
npx halftone-tokens mcp ~/Studio/brands     # or a separate package; see the open questions
```

Hendri adds it to Claude Code once. Codex, Cursor or any MCP client can use it the same way. The point is portable
brand context: Claude's own design systems stay in Claude, and this one doesn't.

## What's already true

- **Studio's brand folders are the package.** Each one holds `brands/<slug>/brand.md` (front matter: name, slug,
  relation, colour, timezone) and an `identity/` folder:
  - `voice.md`, `visual.md`;
  - `tokens.json`, the brand's own DTCG;
  - `system.halftone.json` for Lisbon Tag, SwissBorg and Hendri so far, made by `halftone-tokens import`;
  - `guide.pdf` in some brands.

  Assets sit in `assets/{logo,icon,font,image,video}/`, named `<slug>-<thing>-<variant>.<ext>`. The rules are in
  Studio's `AGENTS.md` (repo `itsHendri/studio`).
- **`@halftone-ds/tokens` 1.6.1 has what the tools need:**
  - `systemFromTokens` (import), `generateSystem` and `applySystem`;
  - the build targets (CSS, Tailwind 4, NativeWind, TS, DESIGN.md, Figma);
  - `familyWeights` for fonts;
  - the components registry in each kit (`apps/mobile/registry/components.ts`, the web kit's `registry.json`).
- **The other 8 Studio brands have only `tokens.json`.** The tools should import one on the fly when
  `system.halftone.json` is missing, and say so.

## Decided

- **Read-only first.** No writes to voice, tokens or assets. Writes need a propose-then-accept flow, as the Studio
  dashboard's suggestions do, and that's its own piece of work.
- **Local, over stdio, reading folders.** No hosting, no accounts, no cloud copy. Hosting is phase 4, after two or
  three other people have used this.
- **It answers with Halftone's own outputs,** so an agent builds from tokens and the components the kits ship, not
  from a description of them.

## Tools to start from (the plan can change them)

- `list_brands` and `get_brand(slug)`: `brand.md`, and which identity files exist.
- `get_voice(slug)` and `get_visual(slug)`: the markdown, whole.
- `get_system(slug)`: the `.halftone.json`, plus the import notes if it was made on the fly.
- `get_tokens(slug, target)`: a built output (`css`, `tailwind4`, `nativewind`, `ts`, `design-md`) from the system,
  via the same targets the kits use.
- `list_assets(slug, kind?)` and `get_asset(slug, path)`: a path and its type. Images can go back as resources.
- `get_components(kit)`: what the kit ships (names, props, the rules in its DESIGN_SYSTEM.md), so an agent builds only
  from those.

## Open questions for the plan

1. **Where it lives:** a `halftone-tokens mcp` subcommand, or its own package (`packages/mcp`, `@halftone-ds/mcp`)?
   A separate package keeps the MCP SDK out of the tokens package, which has one dependency (style-dictionary).
   That's the leaning.
2. **How `get_components` reaches the kits' registries** without the package reaching into `apps/` (root `AGENTS.md`:
   apps never import from each other; shared code goes through a package). Options: generate a registry file into
   the package at build time, or fetch the published registries.
3. **Custom brand fonts** (Lisbon Tag, Alpha Lyrae, Satoshi) are files in `assets/font/`. Return their paths, so an
   agent can wire them up by hand until the system can carry uploaded fonts (Phase 7)?
4. **The test that decides whether it was worth it:** the same asks ("a Lisbon Tag slide", "a SwissBorg settings
   screen") from a project outside Studio, with and without the MCP, in Claude Code and one other agent. Judge them
   on whether the right brand colours, fonts, voice and components show up.

## Known loose ends (not this work)

- The Foundations summary shows the recipe's "zinc" and "System" for systems with their own neutral and fonts
  (roadmap #76).
- `packages/tokens` tests failed once, unexplained, then passed five runs in a row (2026-11-27).
- A cloud session can't reach `fonts.google.com`, so `npm run fonts:refresh -w packages/tokens` needs a local machine,
  or `--from apps/docs/lib/studio/google-fonts.json`.
