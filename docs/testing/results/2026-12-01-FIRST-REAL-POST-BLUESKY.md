# Record: the first real posts through DCC and the engine (Bluesky), 2026-11-30 to 2026-12-01

Run on the owner's PC (the mirror: DCC behind Apache at `/dcc`, the engine on Docker). A real Bluesky account owned by the owner (`dawitbk.bsky.social`) connected through the engine's own screen. This is the first proof of a post on a real network that the ledger and `OPEN-DECISIONS` asked for.

## What ran, and the result

| #   | What                                         | How it was run                                                                                                                                                          | Result                                                                                                                                                                                                                            |
| --- | -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | A text post, end to end through DCC          | Written by the platform owner, approved by a second person (CTO and marketing roles), published from the Publishing screen, the engine took about 1 min 50 s to send it | **Published on Bluesky** (`https://bsky.app/profile/did:plc:yogetfonpppkyc5zku35qnb7/post/3n3kobsaev32q`). DCC showed "pending" while the engine was sending and **settled it by itself** (the sweep) to published with that link |
| 2   | A picture post, through DCC's engine adapter | `node scripts/verify/engine-real-media.mjs --yes-post-for-real --kinds image` against the real channel, engine image `dcc-postiz:media-1`                               | **Published in 30 s**; Bluesky's public API returns the post with an `app.bsky.embed.images#view` (`.../post/3n3kr5jjmal2n`)                                                                                                      |
| 3   | A video post                                 | the same script, `--kinds video`                                                                                                                                        | **Refused by Bluesky's video service: `unconfirmed_email`** (the account's e-mail is not verified). The engine now reports Bluesky's own reason. To retry: verify the e-mail in Bluesky                                           |
| 4   | Documents and audio on Bluesky               | the same script                                                                                                                                                         | Skipped by design: Bluesky does not take them (the registry says so, and DCC says so before sending)                                                                                                                              |

## Round 2 (2026-12-01, later): every format, on the pinned engine

Engine image `dcc-postiz:fd560ea3` (the pin after engine pull request 5), the real Bluesky channel, `node scripts/verify/engine-real-media.mjs` (`scripts/verify/`).

**Landed on Bluesky (real posts, each checked on the network):** PNG (`.../post/3n3ktvykb3j2o`, `.../post/3n3kuoisgcv2n`), JPEG (`.../post/3n3kttbmyc22q`), GIF (`.../post/3n3ktu6amil27`), WebP (`.../post/3n3ktv3egvm2f`), each in about 30 seconds, all under `https://bsky.app/profile/did:plc:yogetfonpppkyc5zku35qnb7/post/`.

**Not on Bluesky, and why:** the MP4 video was refused three times by Bluesky's own video service with `unconfirmed_email` (the account's e-mail address is not verified; only the account's owner can do that in bsky.app, Settings, Account, Email). Audio files and documents cannot be posted to Bluesky at all (it has no such attachment); DCC refuses them for Bluesky before sending. MOV and WebM: Bluesky is MP4 only here.

**Every format, accepted by the engine and attached to a post (nothing sent to any network): 16 of 16** (`--attach-only`: upload the file, attach it to a draft post for the channel, delete the draft): PNG, JPEG, GIF, WebP, MP4, MOV, WebM, MP3, M4A, WAV, OGG, FLAC, PDF, DOCX, XLSX, PPTX. Before the fix the same test failed for 11 of them with `400` (the first run on `media-2`: MOV, WebM, all audio and all documents refused). The cause was **four separate lists of allowed file types in the engine** (the upload validation, the local storage, the Cloudflare storage, and the extension check when a post is created); they had drifted. All four now agree, and a spec in the engine (`upload.allowlists.spec.ts`, `valid.url.path.spec.ts`) fails if they differ again.

**What this still does not show:** a video, an audio file or a document **landing on a real network**. Those need a network that takes them and is connected: Bluesky video needs the verified e-mail; audio, PDF and Office files need Telegram or Discord (a bot token typed by the owner, [guides/telegram.md](../../engine/guides/telegram.md)) or LinkedIn (PDF, after LinkedIn's review).

**Video types per network (a decision this round):** the engine's providers recognise a video by its `.mp4` ending (read from their code), so DCC now says per network which video types it takes: MP4 for every network, and MOV and WebM only for Telegram, Discord and Mastodon (`videoTypes` in the registry; tests in `networks.test.ts`). A refusal from the engine now carries the engine's own words (`rejected with 400: File must have a valid extension ...`).

## Merges (2026-12-01, by the owner's order)

| What                                                                  | Result                                                                                                                                                                   |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| DCC #157 (docs and the host probe)                                    | merged into `develop`, checks verify, security, engine-pin green                                                                                                         |
| DCC #158 (the engine's own answer, the sweep)                         | merged                                                                                                                                                                   |
| Engine `DawitBK/postiz-app#5` (own uploads, the four file-type lists) | merged into `postiz-develop` as `fd560ea3`; its CI (verify, security) green on the branch and on the merge commit                                                        |
| DCC #159 (file types, video types, wording)                           | merged; its first CI run failed on formatting of the new script (my mistake: not run through the formatter), fixed, then green                                           |
| DCC #160 (docs, guides, briefs)                                       | merged                                                                                                                                                                   |
| DCC #161 (pin the engine at `fd560ea3`)                               | merged after its engine-pin check was re-run (the engine's CI had not finished on the merge commit when it first ran)                                                    |
| The CodeQL job "analyze"                                              | fails on every pull request since the repository became private (code scanning is not available on a private repository under the Free plan); it is not a required check |

## Defects the real test found (all fixed, each with a test that fails without the fix)

1. **DCC said "published" when the engine had only accepted the post.** The engine sends later and can fail (picture post: "Blocked IP"). Now `publish` asks the engine for the post's own state; pending until it settles; failed with the engine's reason; settled automatically every minute by the in-process sweep. DCC pull requests #158 (this) and #159 (the wording and live updating). Tests: `portal/backend/test/publish-confirm.e2e.test.ts` (4).
2. **The engine could not read its own uploads on a loopback host** (the safety check blocks local addresses; nothing listens there from inside the container). Every picture, video and audio failed. Now an own upload is read from the engine's upload folder, only inside it. Engine pull request `DawitBK/postiz-app#5`; specs `own.upload.spec.ts` (4); the 58 engine specs pass; the image build type-checks (a type error the specs cannot see was caught by the build and fixed).
3. **Only pictures and videos could be chosen.** DCC now takes four kinds (pictures, video, audio, documents) in the contracts, the server's sniffing and limits, the database check (migration `202612010100`), the composer, the gallery and the previews, and each network says what it takes. Proven in a real browser on the development stack: a PDF, an MP3 and a Word file selected, uploaded and shown with their labels; an `.exe` refused. Tests: 22 registry, 18 sniffing, 6 upload.
4. **Bluesky's refusal was hidden behind "missing jobId".** The engine now says Bluesky's own reason.

## The numbers

Full gate on DCC after the changes: lint, types, format, secrets scan, 842 backend tests, 48 engine-client tests, 45 contracts tests: all green. Engine: 58 specs.

## What this does not show

- Any network other than Bluesky. Every other network needs its developer app first ([../../engine/guides/README.md](../../engine/guides/README.md)).
- A video on a real network (blocked by the account's e-mail verification), audio or documents on a real network (Telegram, Discord, LinkedIn not connected).
- Comments, hiding, deleting and take-down on a real network (Bluesky has no inbox in the engine).
- The live server: nothing here was deployed there. The engine on another machine is [../../engine/TWO-MACHINE-SETUP.md](../../engine/TWO-MACHINE-SETUP.md).
- The earlier test post with a certificate picture, recorded as "published" before the fix, still says so on the mirror's Publishing page although it never reached Bluesky. It was left as it is (the audit history is not edited).
