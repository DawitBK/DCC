# Handoff for any agent on any machine, 2026-11-29 (read this first)

This page replaces [2026-11-27](NEXT-AGENT-HANDOFF-2026-11-27.md) as the single starting point; that page keeps the long history and the way the owner works (section 1 there still holds, read it). Everything here was checked on 2026-11-29. The resume point for the completion work is [COMPLETION-LEDGER](COMPLETION-LEDGER.md).

## 1. The owner's order of 2026-11-29 (what "done" means now)

Finish DCC so that **only the developer apps remain**, and work as if every developer app already exists: the system must be plug and play when they arrive. It must be platform-agnostic (any network the engine can post to, not six), the front end must show and let people navigate everything the back end allows, the engine and the platform must be clearly connected and visible, the code base clean, every document current, and the whole thing production- and deployment-ready. Guesses are made and recorded (D-29), not asked about. **The engine is our own code**, treated exactly like GMS and DMS: its own repository with its own CI, cloned inside this workspace, synced both ways, never called "a fork" or treated as someone else's.

## 2. What exists and is proven (new since 2026-11-27)

- **Twelve networks, one registry** (`portal/contracts/src/networks.ts`): Facebook, Instagram, LinkedIn, YouTube, TikTok, X, Threads, Bluesky, Mastodon, Telegram, Pinterest, Discord. Limits, media rules, settings and what each can do. The back end checks a post against it at submit and at publish; the composer and the previews use the same functions. The database keeps the same list (test B13 fails if the three layers differ); a new network is a registry entry, a value, a mapping, a label and a migration: [DEVELOPER-APPS-PLUG-IN](../engine/DEVELOPER-APPS-PLUG-IN.md).
- **Per-network settings and a text of its own per account** (YouTube title, TikTok privacy and flags, Instagram post type, X reply setting, LinkedIn carousel, Pinterest board, Discord channel): stored with the version, sent to the engine, asked for in the composer, shown to approvers ([NETWORK-SETTINGS](../engine/NETWORK-SETTINGS.md)).
- **Moderation and take-down through the engine** (hide, delete, block a comment; take a published post down). A network that offers no way answers with its own reason and DCC records `not_supported`; for a post the person can confirm they took it down in the network's own app (`removedByHand`). Proven against the practice network, **21 of 21** checks ([record](../testing/results/2026-11-29-NETWORK-ACTIONS-ENGINE-PROOF.md)). **Not proven on a real network.**
- **The engine page** lists every network: whether its developer app is set up in the engine (names of what is missing, never a value), channels connected, accounts linked, what DCC can do and what the engine reports the network allows.
- **Production tooling** (`scripts/deploy`, `scripts/windows`, `infra/apache`, `.env.production.example`, [DEPLOYMENT-AND-ROLLBACK](../devops/DEPLOYMENT-AND-ROLLBACK.md)): preflight, supervised start (crash test proven), tasks at boot and a backup every four hours that includes the media, the release as one command with a dry run and rollback, the Apache route.
- **The engine as our own repository** (`DawitBK/postiz-app` cloned at `operational-engine/postiz-app`): `node scripts/engine/engine-repo.mjs status|clone|sync|push|pin|image`, the pin `operational-engine/ENGINE-PIN`, `scripts/engine/verify-pin.mjs`; rules in [CUSTOMIZATIONS](../../operational-engine/CUSTOMIZATIONS.md). Its own CI, code owners, templates and dependency fixes were merged in its pull request 3 (commit b1ea2e4b is the current pin; 3a603245 was pull request 3); `postiz-develop` is protected like DCC's `develop` and is the repository's default branch.

## 3. What is NOT done, in order of value

1. **Real networks.** The developer apps (GitHub issues 37, 38, 39, 41, 42 for the first six). When they exist: [DEVELOPER-APPS-PLUG-IN](../engine/DEVELOPER-APPS-PLUG-IN.md), then one real post per network and write the result. **Never say it works on a real network before that.**
2. **Engine pins.** The engine is pinned (`operational-engine/ENGINE-PIN`, commit b1ea2e4b, CI-verified by the DCC job `engine-pin`). Pull request 3's last advisory (zod 3.x, GHSA-mrhx-c7xc-m3w5) was fixed by moving to zod 4.6.7 (`zod/v3` imports keep the old behaviour for the AI-agent and chat tools DCC does not use). Those tools were tried: 20 listed and called through the engine's tool endpoint, an agent with a scripted model, and a check in the engine's CI ([record](../testing/results/2026-11-29-ENGINE-AI-TOOLS-ON-ZOD-4.md)). Not tried: a real language model. The delete tool stalled once because the development Temporal search store (Elasticsearch) froze after the PC was suspended; on a healthy stack it passes (10 of 10). If a development engine's delete ever hangs, look at that container first. To take a newer engine: `engine-repo.mjs sync`, run its tests, `pin`, commit the new pin.
3. **The mirror is on the new code** (released with the new release script on 2026-11-29; 462 page loads, 0 findings: [record](../testing/results/2026-11-29-MIRROR-RELEASE-REHEARSAL-AND-PASS.md)). It runs under the supervisor now (`node scripts/deploy/start.mjs status --env .env.mirror`); `start-mirror-all.ps1` skips a port that is taken. The engine inbox is switched on in `.env.mirror` (`DCC_ENGINE_POSTIZ_INBOX=true`), so the mirror offers moderation and take-down; they were proven on the development copy, not run again by hand on the mirror.
4. **The live server**, the Apache route and the scheduled tasks (they need the host; the scripts are syntax-checked, the supervised start and the backup are proven), log shipping, the production SSO client registration.
5. The readers of Instagram, LinkedIn, YouTube, TikTok and X inbox have specs only for Facebook (the actions have specs for all). The networks beyond the first six have no inbox reader or moderation yet: the engine says so and DCC says so.
6. **The guide videos were re-recorded on 2026-11-30** with the features of this page: the long guide (`guides/dcc`, 125 min 4 s, 13 parts, chapter files in `VIDEOS/DCC`) and the screens guide (`guides/dcc-rebuilt`, 33 min 12 s, 10 parts), besides the 7 min 36 s update video (`guides/dcc-new`). All owner-only and local; each folder's README says how to rebuild it. The screens of the parts the 29 November changes did not touch are the older photographs (2026-11-20 and 2026-11-28); the new material uses fresh photographs. The narration was never listened to by its builder. The usability test with real people (L-19), the marketing lead's signature on the approval matrix, IT's alert values.
7. Names: a person the viewer may not list shows as "Person 4b5e7da0" (Rahel and Hirko).

## 4. Run it (development)

Everything in section 5 of the 2026-11-27 handoff still holds, plus:

- Engine and its clone: `node scripts/engine/engine-repo.mjs status`. Image from the clone: `docker build -f Dockerfile.dev --build-arg NEXT_PUBLIC_VERSION=v2.25.3 -t dcc-postiz:<tag> .` (15 minutes, the build is the type-check), then `POSTIZ_VERSION=<tag>` in `operational-engine/postiz.env` and `docker compose -f compose.postiz.yml --env-file postiz.env --profile practice up -d`.
- Developer-app values: `npm run engine:apps -- status`; `Get-Clipboard | npm run engine:apps -- set X_API_KEY` in PowerShell after copying the value (from standard input, never printed).
- Proof against the real engine: `COMPANY_SLUG=kerchanshe-coffee PRACTICE_URL=http://localhost:4250 API=http://localhost:7916 WEB_ORIGIN=http://localhost:7917 POSTIZ_VERIFY_CHANNEL_ID=<practice channel id> node scripts/verify/practice-network-e2e.mjs` (21 checks).
- Before a release: `npm run preflight -- --env <file> --connect`, then `npm run deploy:release -- --env <file> --backup-dir <folder> --dry-run`.
- Look at screens: `scripts/verify/screenshots.mjs` (header says how) and read the pictures; `screens-pass.mjs` for errors and accessibility.

## 5. Things that cost time (new ones)

- **Windows reserves port ranges** that change after a restart (on the owner's PC 4024 to 4123 hid 4100): use `PRACTICE_NETWORK_HOST_PORT` (4250 now); `netsh interface ipv4 show excludedportrange protocol=tcp`.
- **Never append to `postiz.env` with `>>` or `printf`**: the file has no final newline and the value glues onto the last line (this corrupted a setting once). Use `scripts/engine/engine-apps.mjs`, which keeps every other line as it was.
- **A pull request that conflicts with `develop` gets no CI at all** (the checks simply never appear). Merge `develop` into the branch (no rebase, no force-push).
- **`gh pr checks --watch` started before the checks register ends at once** as "passed": wait until the list shows the CI jobs, or check the commit sha.
- Code scanning (CodeQL) flagged logging of environment-derived values: log constants, not values (`backup-all.mjs`; the supervisor copy has one documented local change).
- The shell tool breaks on big heredocs with mixed quotes: write the file with the editor tool and run it. The permission check refuses edits that weaken a security check (an audit exception): ask the owner.
- The shared engine image's specs run in the image: `docker run --rm -v <jest.config.js>:/app/jest.config.js:ro <image> sh -c "cd /app && npx jest"` if you cannot install the packages.
- The practice network host port, the corrupted-line repair and the `x` one-letter network (the first database rule rejected it; found by migrating the development database) are in the 2026-11-29 proof record.

## 6. Local-only things that are never in Git

As in the 2026-11-27 handoff (section 7). Added: `operational-engine/postiz.env` now holds the practice port setting and the engine's sign-in client values; the owner's private messages for the team are in `DCC/private/`.

## 7. Where everything else is

[HANDOVER](HANDOVER.md) · [BACKLOG](BACKLOG.md) · [OPEN-DECISIONS](OPEN-DECISIONS.md) · [COMPLETION-LEDGER](COMPLETION-LEDGER.md) · [DEVELOPER-APPS-PLUG-IN](../engine/DEVELOPER-APPS-PLUG-IN.md) · [ENGINE-API](../engine/ENGINE-API.md) · [DEPLOYMENT-AND-ROLLBACK](../devops/DEPLOYMENT-AND-ROLLBACK.md) · [CUSTOMIZATIONS](../../operational-engine/CUSTOMIZATIONS.md) · test records in `docs/testing/results/` · the root `CLAUDE.md` (binding rules).
