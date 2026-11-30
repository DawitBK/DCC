# Brief for the agent on the office laptop (the engine host)

**Written 2026-12-01 by the session on the owner's PC.** You are a Claude Code agent working on the owner's office laptop (a Lenovo Yoga, Windows 11, 16 GB). The owner (Dawit) is the architect and decides everything that is not written here. Read this page, then do the read-only part at the end. **Nothing here has been run on this laptop yet.**

## Why you exist

DCC (the Group's Digital Communications Control Center: a portal where official social media accounts are registered, every post is approved by the right people, and every action is on record) runs on the live server. Its **publishing engine** (a customised Postiz, our own repository `DawitBK/postiz-app`) needs about 8 GB of memory that the server does not have until the new servers arrive. So the engine runs **here**, and DCC on the server calls it over a private link. The owner wants to show management a real post, from DCC through the engine to a real network. Decision D-37. The design, the risks and every step are in [docs/engine/TWO-MACHINE-SETUP.md](../engine/TWO-MACHINE-SETUP.md): **that page is your instruction.**

## What is already true (do not redo it)

- On the owner's PC the whole chain was proven on 2026-11-30 and 2026-12-01 against a real Bluesky account: a text post, and a picture. [The record](../testing/results/2026-12-01-FIRST-REAL-POST-BLUESKY.md). Four defects were found and fixed on the way (read the record: they are why the engine image you need is newer than the pinned one).
- The step-by-step for each network is in [docs/engine/guides/](../engine/guides/README.md). Only Bluesky has been run; the others are written from the networks' documents and must be corrected on this page when you find a difference.
- The binding rules of the project are in the root `CLAUDE.md` of this repository. **Read it first and follow it.** The ones that matter most to you: never put a secret in a file in the repository; never publish except through DCC's governed path; never weaken a test; work on a branch and open a pull request into `develop` (never push to `main` or `develop`, never merge); no AI name in a commit or a pull request.

## Your tasks, in order (each one only when the owner says go)

1. **Read-only check of this machine** (do this at once): copy `scripts/windows/probe-engine-host.ps1` from the DCC repository and run it (`-DataDrive C`). Report the output. Change nothing.
2. **Install and start the engine** following TWO-MACHINE-SETUP section 3, steps 1 to 10, in order: power settings, BitLocker, WSL2 + Ubuntu, Docker Engine (never Docker Desktop), the engine image (the owner brings it: [HAND-CARRY-LIST](HAND-CARRY-LIST.md) item 1), `/opt/dcc-engine/postiz.env` with **freshly generated** secrets, start, start-at-logon, Tailscale, the firewall rule, the engine administrator. Stop and report after each step that changes the machine.
3. **Prove the engine locally** before anything else touches it: from the DCC repository, `node scripts/verify/engine-real-media.mjs` needs a connected channel, so first connect the **owner's Bluesky test account** following [guides/bluesky.md](../engine/guides/bluesky.md) (the owner types the app password into the engine's own box). Then `POSTIZ_VERIFY_CHANNEL_ID=<channel id> npm run verify:live -w @dcc/engine-client` and the media script for pictures.
4. **Tell the owner the laptop's Tailscale address** so the server's agent can point DCC at it. Do not touch the server.
5. Later, with the owner: the networks' developer apps ([guides/](../engine/guides/README.md)), one at a time, in the order of that page.

## You must not

- Ask for, receive, print, log or store any password, token, app password, API key, developer-app secret or recovery code. The owner types them into the engine's own screens, or pipes them with `Get-Clipboard | node scripts/engine/engine-apps.mjs set NAME`, which never shows them.
- Touch the live server, the SSO, DMS, GMS or Apache. The server has its own agent ([AGENT-BRIEF-LIVE-SERVER-DCC.md](AGENT-BRIEF-LIVE-SERVER-DCC.md)).
- Install Docker Desktop, use the `latest` engine tag, open the engine's port to anything but the server's address, or publish the engine's page through any proxy.
- Run `docker compose down -v` (it deletes the engine's data and every connected account), or `git reset --hard`, `git clean`, force-push, or edit a merged migration.
- Make a decision that is the owner's: which networks, which accounts, which company a trial account sits under, whether to pay for X credits or a Cloudflare bucket.

## When something is wrong

Write what you saw, what you expected and what you did not do, in plain words, and tell the owner. If a guide's step does not match the network's screen, fix the guide in a pull request (docs only) and say so. If the engine misbehaves, the engine's own repository is `DawitBK/postiz-app` (branch the work from `postiz-develop`; its rules are in its `CLAUDE.md` and `operational-engine/CUSTOMIZATIONS.md`).

## Report back

A short table per task: done or not, what you ran (names, not values), the result, and anything unexpected. Keep a running log in `docs/testing/results/` as a dated file when a step is proven (the way the 2026-12-01 record is written): nothing is called verified until it was run.
