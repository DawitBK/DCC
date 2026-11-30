# Record: the first real posts through DCC and the engine (Bluesky), 2026-11-30 to 2026-12-01

Run on the owner's PC (the mirror: DCC behind Apache at `/dcc`, the engine on Docker). A real Bluesky account owned by the owner (`dawitbk.bsky.social`) connected through the engine's own screen. This is the first proof of a post on a real network that the ledger and `OPEN-DECISIONS` asked for.

## What ran, and the result

| #   | What                                         | How it was run                                                                                                                                                          | Result                                                                                                                                                                                                                            |
| --- | -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | A text post, end to end through DCC          | Written by the platform owner, approved by a second person (CTO and marketing roles), published from the Publishing screen, the engine took about 1 min 50 s to send it | **Published on Bluesky** (`https://bsky.app/profile/did:plc:yogetfonpppkyc5zku35qnb7/post/3n3kobsaev32q`). DCC showed "pending" while the engine was sending and **settled it by itself** (the sweep) to published with that link |
| 2   | A picture post, through DCC's engine adapter | `node scripts/verify/engine-real-media.mjs --yes-post-for-real --kinds image` against the real channel, engine image `dcc-postiz:media-1`                               | **Published in 30 s**; Bluesky's public API returns the post with an `app.bsky.embed.images#view` (`.../post/3n3kr5jjmal2n`)                                                                                                      |
| 3   | A video post                                 | the same script, `--kinds video`                                                                                                                                        | **Refused by Bluesky's video service: `unconfirmed_email`** (the account's e-mail is not verified). The engine now reports Bluesky's own reason. To retry: verify the e-mail in Bluesky                                           |
| 4   | Documents and audio on Bluesky               | the same script                                                                                                                                                         | Skipped by design: Bluesky does not take them (the registry says so, and DCC says so before sending)                                                                                                                              |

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
