# Next-agent handoff, 2026-12-01: DCC with a real network, the engine on a laptop

**Read this first, on any machine.** It is the current state on one page, written by the session on the owner's PC. It sits above [NEXT-AGENT-HANDOFF-2026-11-29](NEXT-AGENT-HANDOFF-2026-11-29.md) (still true for how the owner works and how to run everything). The binding rules are the root [CLAUDE.md](../../CLAUDE.md).

## 1. Where DCC stands

- **The system is built and has now posted for real.** On the owner's PC a post written in DCC, approved by a second person and published went out to a real Bluesky account through the engine; a picture did too. [The record](../testing/results/2026-12-01-FIRST-REAL-POST-BLUESKY.md). That proof found and fixed four defects (DCC called an accepted post "published"; the engine could not read its own uploads; only pictures and videos could be chosen; Bluesky's refusals were hidden). Each fix has a test that fails without it.
- **Live on the server since 2026-11-30:** DCC `main` `a76aa2e`, at `portal.kerchanshe.co/dcc`, with the **fake engine** (nothing is sent to any network). The 13 companies are loaded. Two-factor sign-in is off for DCC by the owner's choice. **The fixes of 2026-12-01 are merged into `develop` (2026-12-01, by the owner's order, each with its required checks green: verify, security, engine-pin): DCC pull requests #157, #158, #159, #160, #161 (develop at `88176c6`) and the engine's pull request `DawitBK/postiz-app#5` (postiz-develop at `fd560ea3`, which is now DCC's pin).** They reach `main` by the `develop` to `main` pull request recorded in [the results file](../testing/results/2026-12-01-FIRST-REAL-POST-BLUESKY.md); one database migration (`202612010100`) goes with the release. Nothing is deployed to the live server by any of this.
- **The CodeQL job ("analyze") fails on every pull request since the repository became private**: code scanning is not available on a private repository under the Free plan. It is not one of the required checks (verify, security, engine-pin are).
- **The engine will not run on the server** (it has not the memory): decision **D-37**, it runs on the owner's office Lenovo laptop until the new servers arrive. [TWO-MACHINE-SETUP](../engine/TWO-MACHINE-SETUP.md) has the design, the risks, the set-up and the realistic demo.

## 2. What the owner wants next (his words, 2026-12-01)

Show management that DCC is fully done: a real post on at least one real network through the engine, and the other networks' steps ready, so the blocker is clearly the server and not DCC. Then he can rest. Concretely: the engine on the laptop, DCC on the server, the step-by-step for every network ([docs/engine/guides](../engine/guides/README.md): Facebook, Instagram, LinkedIn, YouTube, TikTok, X, plus Bluesky and Telegram), the Group's accounts ready to connect ([ACCOUNT-SETUP-BY-COMPANY](../rollout/ACCOUNT-SETUP-BY-COMPANY.md)), and the agents on the other machines able to pick it up from git. The repository was made **private on 2026-12-01** so nothing relevant has to be left out (GitHub Free does not enforce branch protection on a private repository: see the rules file, section 4).

## 3. Which brief is yours

| You are                        | Read                                                                |
| ------------------------------ | ------------------------------------------------------------------- |
| The agent on the office laptop | [AGENT-BRIEF-LENOVO-ENGINE-HOST](AGENT-BRIEF-LENOVO-ENGINE-HOST.md) |
| The agent on the live server   | [AGENT-BRIEF-LIVE-SERVER-DCC](AGENT-BRIEF-LIVE-SERVER-DCC.md)       |
| An agent on the owner's PC     | this page, then [COMPLETION-LEDGER](COMPLETION-LEDGER.md)           |

What git cannot carry (the engine image, the videos, the questionnaire workbooks, every secret): [HAND-CARRY-LIST](HAND-CARRY-LIST.md).

## 4. What is open, in the order to do it

1. ~~The pull requests~~ are merged into `develop` (see section 1); the release to `main` and any deployment are the owner's call.
2. **Bluesky video:** the account's e-mail must be verified in Bluesky, then `node scripts/verify/engine-real-media.mjs --yes-post-for-real --kinds video` (needs `POSTIZ_BASE_URL`, `POSTIZ_API_KEY`, `POSTIZ_VERIFY_CHANNEL_ID`).
3. **Set up the laptop** and connect the owner's Bluesky test account there (the laptop's brief).
4. **The first real developer app,** the cheapest first: a Meta app for a Facebook test Page ([facebook.md](../engine/guides/facebook.md)), then LinkedIn and YouTube, then X (needs credit). Each guide is written from the network's documentation and **not yet run**: correct it when you find a difference.
5. **Point the live DCC at the laptop** (the server's brief, task 3), when the owner says go.
6. **Public media storage** for Facebook, Instagram, Threads and TikTok pictures and videos (TWO-MACHINE-SETUP section 7): the owner's decision (a Cloudflare account).
7. **The Group's real accounts:** the owner brings the questionnaire workbooks and the account list ([HAND-CARRY-LIST](HAND-CARRY-LIST.md) item 4); an agent turns them into `docs/rollout/data/accounts.csv` (public links only) and fills ACCOUNT-SETUP-BY-COMPANY. Every account needs a named owner and backup administrator who are real people.
8. **The DCC guide videos:** chapter 14, `14 - The first real post (1 December 2026).mp4` (7 min 50 s), is made and covers 2026-11-30 and 2026-12-01 (see [HAND-CARRY-LIST](HAND-CARRY-LIST.md) item 2). Chapters 00 to 13 still show the fake-engine world; re-recording "Publishing", "Accounts and setup" and "The engine" with real screens is a long job to do after a second real network (Facebook, LinkedIn, YouTube or X) is connected.
9. The audit leftovers of `DCC-FIRST-DEPLOYMENT-2026-11-30.md` in `history/reports/` of the company repository (`DawitBK/SSO`): release tag, alerts and metrics, restore rehearsal, start at boot.

## 5. Things that bit this session (so they do not bite you)

- **A type error in the engine only shows in the image build** (the specs run with diagnostics off). Before building: `npx tsc -p apps/backend/tsconfig.json --noEmit` in the engine clone and look for your files. An image build takes 15 to 25 minutes and the owner's internet drops: retry, do not assume.
- **Backend tests import `@dcc/engine-client` and `@dcc/contracts` from `dist`:** run `npm run build -w @dcc/contracts` and `-w @dcc/engine-client` after changing them, or the tests run the old code.
- **PowerShell 5.1 `Start-Process -ArgumentList` does not quote paths with spaces:** quote each argument yourself. After `taskkill /F` on a supervisor, remove its stale lock `var/logs/supervisor-<name>.lock` before starting it again.
- **The platform owner is in no people list** (by design), so he cannot be the Owner of a social account: use another person, and approve with a third. Channels belong to an **engine organisation**: DCC only sees the organisation that owns its API key.
- **Never tell the owner to test something before the fix is running on his machine and you have run the real flow yourself.** He was angry twice about exactly this. The proof is the real post, not a green test.
