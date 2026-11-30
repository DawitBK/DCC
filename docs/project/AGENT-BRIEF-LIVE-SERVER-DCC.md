# Brief for the agent on the live server (DCC and the engine on the laptop)

**Written 2026-12-01 by the session on the owner's PC.** You are the Claude Code agent on the live server (`B:\KERCHANSHE_SYSTEMS_PRODUCTION_V_1`). You already know the platform; this page is only what changed for **DCC**. It **replaces** the earlier brief `history/reports/SERVER-ENGINE-HOST-2026-11-30.md` of the company repository, which asked you to install the engine on the server: **that plan is cancelled** (decision D-37). The engine does not run on the server. It runs on the owner's office laptop, and DCC on the server calls it. Read [docs/engine/TWO-MACHINE-SETUP.md](../engine/TWO-MACHINE-SETUP.md) first. **Nothing here starts until the owner says go in plain words.**

## What changed since DCC was deployed (2026-11-30, `main` `a76aa2e`)

- DCC now waits for the engine's own answer before it records a post as published, settles pending posts by itself every minute, and takes audio files and documents. Three pull requests (`#158`, `#159`, and docs `#157` and later) are in the DCC repository; **they are not on `main` until the owner merges them**, and **you deploy nothing from a branch**. When they are merged and the owner asks for a release, the runbook is `docs/devops/DEPLOYMENT-AND-ROLLBACK.md`, and **one database migration** is part of it (`202612010100__media_audio_and_documents.sql`, it replaces a check constraint; run `npm run db:migrate:prod` through the existing deploy script).
- The repository `DawitBK/DCC` becomes **private** (owner's decision, 2026-12-01). Your `git pull` in `DCC\` needs a GitHub login that may read it (HAND-CARRY-LIST item 9: the owner creates and types it).
- The live DCC still runs the **fake engine** (`ENGINE_PROVIDER=fake`): nothing is sent to any network. It stays like that until step 3 below.

## Your tasks, in order (each one only when the owner says go)

1. **Read-only now:** `git -C DCC fetch origin`, `git -C DCC status -sb`, `git -C DCC log --oneline HEAD..origin/main`; report what is incoming and classify it (docs only, or `portal/`, `scripts/` or a migration). Do not pull a release the owner has not named.
2. **Tailscale on the server** (software on the live server: the owner or IT approves it first). Install it, sign in with the account the owner types, and report the server's Tailscale address (that is the only address the laptop's firewall will allow).
3. **Point DCC at the laptop** (only after the laptop's agent reports the engine is running and gives its Tailscale address, and the owner says go): follow [TWO-MACHINE-SETUP section 4](../engine/TWO-MACHINE-SETUP.md). Keep a dated copy of `B:\KERCHANSHE-CONFIG\dcc\.env.production` first (as on 2026-11-30). The owner pastes the engine's API key into the file himself. Then `Test-NetConnection <laptop address> -Port 4007`, restart `DCC-Backend`, run the preflight with `--connect --allow-mirror`: the engine line must PASS. Report; do not publish anything yourself.
4. **Rollback is one line:** `ENGINE_PROVIDER=fake` and restart `DCC-Backend`. Keep that ready.
5. Later: the owner asks you to deploy a merged release; follow the deployment runbook and record it in `history/reports/` of the company repository.

## You must not

- Install the engine, WSL, Docker or Postiz on the server.
- Print, copy or store the engine's API key or any network's token; ask the owner to type or paste them.
- Change the SSO, DMS or GMS, or the DCC owner decisions already recorded (two-factor sign-in is off for DCC by the owner's choice of 2026-11-30; the 13 companies are loaded; the `dcc` SSO client is deliberate).
- Pull `main` of DCC to deploy it, restart `DCC-Backend`, or run any `--execute` before the owner says go.
- Put an AI name in a commit, push, force-push or delete the checkout.

## Report back

For each task: done or not, the command names you ran, the result, and anything unexpected, in a short table. Add the result to `history/reports/` of the company repository (a dated file, no secret in it) and commit it only if the owner tells you to.
