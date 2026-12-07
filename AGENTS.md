# Repository instructions

This file is the shared operating guide for every AI agent working in this repository. `CLAUDE.md` imports it so Claude Code and Codex follow the same workflow.

## Project goal

Create a mobile-first, conversion-focused appointment landing page for Follicare Dermatology. The page will primarily receive traffic from Instagram and Facebook ads and must turn visits into valid appointment enquiries.

## Source of truth

Read these files before starting work:

1. `AGENTS.md` — working rules and handoff protocol.
2. `plan.md` — scope, extracted requirements, phases, and acceptance criteria.
3. `updates.md` — chronological work log and current handoff state.
4. `decisions.md` — durable technical, design, content, and product decisions.
5. `Landing Page Spec.pdf` — client requirements for form placement and behavior.

Use the supplied official website and social profiles for brand and clinic reference. Do not treat claims, testimonials, prices, credentials, contact details, or opening hours as approved merely because they appear online. Record conflicts and obtain confirmation before publishing.

If sources disagree, use this priority:

1. A newer explicit instruction from the user.
2. `Landing Page Spec.pdf` for conversion and lead-form behavior.
3. Approved entries in `decisions.md`.
4. The official Follicare website and supplied social profiles for reference content.
5. Agent inference, clearly marked as a proposal rather than a fact.

## Required session workflow

### At the start

1. Read `plan.md`, the latest entries in `updates.md`, and all open items in `decisions.md`.
2. Follow the shared Trail workflow before exploring or editing project code:
   - Use `trail ask --source "<focused question>" <repository-root>` first.
   - Use `trail grep "<literal>" <repository-root>` for every occurrence.
   - Use `trail callers <symbol> <repository-root>` before changing dependencies.
   - Re-query after edits or when changing topics.
3. Inspect the current files and preserve user work. This directory may not yet be a Git repository, so do not assume Git history is available.
4. Add a short `STARTED` entry to `updates.md` before material work. State the task, agent, intended files, and assumptions. Re-read the file immediately before appending so concurrent work is not overwritten.

### While working

- Work from the current phase and acceptance criteria in `plan.md`.
- Prefer one focused task at a time. Do not edit a file another agent has marked as actively being changed unless the user coordinates that work.
- Keep all four form placements backed by one shared form component, one validation definition, and one submission endpoint.
- Never invent medical outcomes, guarantees, awards, testimonials, prices, contact details, or availability.
- Do not publish patient imagery or testimonials without documented consent.
- Treat credentials, business details, tracking IDs, Google Sheet destinations, API credentials, and deployment secrets as configuration. Never commit secrets.
- Record a durable choice in `decisions.md` as soon as it affects implementation, design, content, analytics, privacy, or deployment.
- Append meaningful progress to `updates.md`; do not rewrite history. Small edits from one work session may be grouped into one clear entry.
- If scope changes, update `plan.md` and log why in both `updates.md` and `decisions.md`.

### Before handing off

1. Re-run relevant checks and verify the changed behavior at mobile and desktop sizes.
2. Re-query Trail so its map reflects current source changes.
3. Update phase/task status in `plan.md`.
4. Append a `COMPLETED`, `PAUSED`, or `BLOCKED` entry to `updates.md` containing:
   - what changed;
   - files changed;
   - checks performed and their results;
   - decisions made or decision IDs referenced;
   - exact next action and any blocker.
5. Do not mark work complete while required checks or unresolved launch blockers remain.

## Documentation conventions

- Dates use `YYYY-MM-DD` in Asia/Calcutta time.
- Update log headings use `YYYY-MM-DD HH:mm IST — STATUS — Agent — Summary`.
- Decision IDs use `DEC-NNN` and are never reused.
- Decision status is `Proposed`, `Accepted`, `Superseded`, or `Deferred`.
- Keep `updates.md` append-only except for correcting an immediately introduced factual error.
- Keep requirements testable. Use checkboxes in `plan.md` only for work that can be verified.

## Definition of done

The landing page is done only when the approved page is responsive and accessible; all four form entry points behave consistently; validation, deduplication, Google Sheets capture, UTM/page/time attribution, WhatsApp handoff, and Meta Pixel Lead tracking are verified; clinic facts and medical content are approved; real-device QA passes; and the launch and rollback details are recorded.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- trail:start -->
## Trail — repo context graph

This repo is indexed in `.trail/cache/`: small linked markdown nodes that explain each
system and carry exact file:line spans, kept in sync with the code through git.

For ANY task here — understanding how something works, finding where code lives,
or scoping a change — get context from the graph before grepping or opening
source files. Re-ask freely (it's cheap) and reuse literal identifiers you
already have (symbol, error string, file name) as the query. New to this repo?
Run `trail map` first — a token-budgeted orientation (dir clusters, hubs,
hotspots), no LLM, no key.

- Run `trail ask "<your question>" --source` → ranked nodes with the relevant
  code spans inlined (each hit's ≤8-line crux by default; `--full` for whole
  definitions when the crux isn't enough). Match the tool to the task shape:
  for understanding or editing, the top node IS the answer — cite its
  `covers:` file:line spans and edit straight from `--source`. For
  exhaustive tasks ("every occurrence / every caller of this pattern"), ranked
  results are top-N, not complete — run `trail grep "<literal>"` instead
  (exhaustive over indexed files, grouped by enclosing symbol), falling back
  to raw `grep -rn` only for unindexed files.
- `trail skeleton <file>` → every definition's signature + span, ~10× cheaper
  than reading the file; use it to skim an API surface.
- `trail callers <symbol>` gives precomputed, exact edges — who calls this.
  Add `--direction out` for what it calls, or `--depth N` to walk
  transitively for the full blast radius. For structural questions, skip
  ranking and use this directly.
- Or browse: `.trail/cache/INDEX.md` lists every node; follow the links.
- Monorepos and folders of multiple repos rank fairly across sub-projects —
  hits carry `[scope/]` labels naming which one they're from. Narrow with
  `trail ask "<task>" --in <scope>/` once you know where you're working.

If a returned span is truncated ("+N more lines"), open the file at that exact
range before finalizing. Only open source files when a node genuinely lacks a
needed detail, and then at the exact file:line the node points to — never
re-read whole files.

After big code changes, refresh the graph with `trail build` (deterministic,
no API key, $0).
<!-- trail:end -->
