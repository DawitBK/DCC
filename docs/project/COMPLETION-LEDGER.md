# Completion ledger (owner's order of 2026-11-29)

The owner's order: finish DCC so that **only the developer apps for the six networks remain**; every other part complete for all six networks and platform-agnostic; UI and UX beautiful, intuitive and complete, with no gap between what the back end allows and what the front end shows and navigates; the engine and the platform clearly connected and visible; the code base and folder structure clean; all documents, training, handoffs, team messages, tasks and videos current; production- and deployment-ready. Guesses are made and recorded as assumptions (decision D-29), not asked about.

This page is the resume point for any agent on any machine. Status words: **done** (built, tested, merged), **partly**, **open**. Update it in the same pull request as the work.

## Work packages

| #   | Package                                                                                                                                                                                                                                 | Status |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| 1   | One registry of the six networks in `@dcc/contracts` (limits, required media, what each network can do), used by the back end, the front end and the engine page; the back end checks what the preview only warned about                | open   |
| 2   | Per-network post settings (YouTube title and visibility, TikTok privacy and flags, Instagram post type, X reply setting, LinkedIn carousel): stored with the post, checked, sent to the engine, asked for in the composer               | open   |
| 3   | Fork (Postiz): moderation (hide, delete, block) and removal of a published post per network, a capabilities endpoint, specs for every reader and action with the network mocked                                                         | open   |
| 4   | Engine client and DCC wiring for 3: moderation and removal outcomes (done, not supported with the network's reason, failed), the engine page shows the matrix of what each network can do                                               | open   |
| 5   | Front end shows and navigates everything the back end allows (route, field and permission parity, audited by a script and by hand); the engine and each network visible from the top bar, dashboard, accounts and the engine page       | open   |
| 6   | UI and UX pass: consistent layout, density and hierarchy, empty states, guidance, charts on the dashboard and analytics, forms, phone width, dark theme                                                                                 | open   |
| 7   | Code base clean-up: dead files, duplicate helpers, over-long comments, folder structure, root files                                                                                                                                     | open   |
| 8   | Production and deployment readiness: release build, production configuration and its preflight, Apache and process set-up, database roles and migrations, backups and restore, health and monitoring, runbooks, rehearsal on the mirror | open   |
| 9   | Documents: handoff, training material, team messages and tasks, API and screen documents, the two guide videos, the weekly report; the remote GitHub in step                                                                            | open   |
| 10  | Final loop: full gate (lint, types, format, secrets, parity, tests), browser passes on dev and mirror, this ledger re-read line by line, nothing open but the developer apps                                                            | open   |

## Already done in this session (28 to 29 November)

Hand run of the freeze and the sealed numbers on the mirror and the missing freeze message (pull request 142); engine administrator sign-in through the Group SSO with PKCE and the closed registration hole (fork pull request 1, DCC pull request 143, proof 9 of 9); weekly report in the exact accepted format; the short DCC guide video updated (29 minutes) and the long one rewritten (116 minutes); the US list prices of the cost basis re-checked.

## The only thing allowed to stay open

The developer app for each of the six networks (GitHub issues 37, 38, 39, 41, 42): it needs company details only the owner can give. When the client ids and secrets exist they are pasted into `operational-engine/postiz.env`; nothing else is to be built.
