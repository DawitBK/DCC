# Two machines: DCC on the live server, the publishing engine on the office laptop

**Written 2026-12-01 (decision D-37, owner).** The live server does not have the memory to run the engine (nine containers, about 2.4 GB at rest and more under load). The new servers are on their way. Until they arrive, the engine runs on the owner's office laptop (a Lenovo Yoga, 16 GB of memory) and DCC stays on the server. This page says whether that is sound, what it can and cannot prove, and exactly how to set it up. The step-by-step for each network is in [guides/](guides/README.md).

## 1. Is it a good idea? (the architect's view)

**Yes, as a stopgap, and it is honest to show management.** The design always kept the engine as a separate service (ADR-0006, decision D-03: "separate machine or at least a separate environment"). DCC is the product: sign-in through the SSO, approvals, the audit trail, the database. The engine only executes what DCC allowed. Putting the engine on another machine changes nothing in DCC's rules: the approval gate, the audit chain and the company isolation all stay on the server.

What it **proves** to management: a post written in DCC, approved by a second person, goes out to a real network, and DCC records what really happened (it asks the engine for the post's own answer; it no longer takes "accepted" for "published"). It also proves the comments inbox and moderation for the networks that allow them, once those networks' developer apps exist.

What it **does not** prove, and you should say so before they ask:

| Limit                                                                                                 | Why it matters                                                                                                                                                                                                               | What to do                                                                                                                                                                                                              |
| ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The laptop is not a server: it sleeps, travels, loses Wi-Fi, gets switched off                        | While it is off, DCC cannot publish. DCC never loses an approved post: it shows "failed" or "pending", and the person publishes again when the engine is back                                                                | Never sleep on power, lid-close does nothing, start at logon, a fixed address (section 3). A note on the first page of the demo: "temporary host"                                                                       |
| The networks' tokens live in the engine's database on that laptop                                     | A stolen laptop is a stolen set of logins to the Group's accounts                                                                                                                                                            | BitLocker on the drive, a Windows password, no sharing of the laptop, the engine database in the daily backup (section 6)                                                                                               |
| Facebook, Instagram, Threads and TikTok download the picture or video **from a public web address**   | A laptop on the office network has no public address, so those four cannot fetch a file from it                                                                                                                              | Bluesky, X, LinkedIn, YouTube, Mastodon, Telegram, Discord and Pinterest receive the file bytes from the engine and work as they are. For the other four, store the files in a public bucket (Cloudflare R2, section 7) |
| TikTok will not take `http://localhost` as a redirect and wants a public https address for the engine | Same reason                                                                                                                                                                                                                  | TikTok is last and needs a public https name for the engine (a Cloudflare Tunnel is the usual way); not needed for the first demo                                                                                       |
| A network's own rules still apply                                                                     | See the table in [guides/README.md](guides/README.md): X now charges per post; YouTube keeps uploads private until its audit; TikTok keeps posts private until its audit; LinkedIn Company Pages need a reviewed API product | Say them up front. None of them is a DCC limit                                                                                                                                                                          |

**The demo that is realistic this week:** Bluesky (done, on the mirror), a Facebook Page (a Meta app in Development mode works for the people who have a role on the app, with no review), LinkedIn (a personal profile is self-serve; a Company Page needs LinkedIn's review), YouTube (private uploads until the audit) and X (a small paid credit). Instagram follows the Facebook Page. Everything the first three of those show on screen is real.

## 2. What runs where

```
 Office laptop (Lenovo Yoga, Windows 11)                  Live server (B:\KERCHANSHE_SYSTEMS_PRODUCTION_V_1)
 ----------------------------------------                  -------------------------------------------------
 WSL2 + Ubuntu + Docker Engine                              SSO, DMS, GMS, DCC (portal.kerchanshe.co/dcc)
   the engine (Postiz, our build, image dcc-postiz:<pin>)   DCC reads POSTIZ_BASE_URL and POSTIZ_API_KEY from
   its PostgreSQL, Redis, Temporal                           B:\KERCHANSHE-CONFIG\dcc\.env.production
 the engine's web page: only on the laptop, at              DCC calls  http://<laptop private address>:4007/api/public/v1
   http://localhost:4007 (the engine administrator)         (never from a browser: only the DCC backend calls it)
 the networks' tokens (engine database)                    the people, roles, approvals, the audit trail (dccprod)
```

The two machines talk over a private link: **Tailscale** (recommended: it gives the laptop a stable address wherever it is and encrypts the traffic; it is already used on the owner's PC) or the office network with a **reserved address** for the laptop. Never the public internet, never an open port on the router.

## 3. Set up the laptop (the engine host)

Do this sitting at the laptop, as its Windows administrator. Time: about 90 minutes plus the first image download.

1. **Ask the machine (changes nothing).** Copy `scripts/windows/probe-engine-host.ps1` from the DCC repository and run it: `powershell -NoProfile -ExecutionPolicy Bypass -File .\probe-engine-host.ps1 -DataDrive C`. A FAIL stops here. 16 GB of memory is enough if the laptop is not also doing other heavy work (give WSL 8 GB). The 8 GB of graphics memory is not used.
2. **Power: it must never sleep while it is the host.** Settings, System, Power: "Screen and sleep" all set to Never when plugged in; "Lid close action: Do nothing" when plugged in (Control Panel, Power Options, "Choose what closing the lid does"). Keep it plugged in. Turn off "Fast startup" so a restart really restarts. Windows Update: set Active hours, and expect it to restart sometimes (the engine starts again at logon, step 8).
3. **Disk encryption.** Turn on BitLocker (or "Device encryption") for the drive: the engine will hold the Group's social-network logins.
4. **WSL2 and Ubuntu.** In an Administrator PowerShell: `wsl --install -d Ubuntu-24.04`, restart if asked, create the Linux user. In `C:\Users\<you>\.wslconfig`: `[wsl2]` then `memory=8GB`, `processors=4`, `swap=2GB`. In Ubuntu, `/etc/wsl.conf`: `[boot]` then `systemd=true`. `wsl --shutdown`, open Ubuntu again.
5. **Docker Engine inside Ubuntu** (not Docker Desktop, which needs a paid licence for a company of this size): follow Docker's "Install using the apt repository" page for Ubuntu, then `sudo systemctl enable --now docker` and `sudo docker run --rm hello-world`.
6. **The engine image.** Either copy the saved image from the owner's PC (hand-carry list, [HAND-CARRY-LIST.md](../project/HAND-CARRY-LIST.md)) and run `gunzip -c dcc-postiz-<tag>.tar.gz | docker load`, or build it in Ubuntu from the engine repository at the commit named in `operational-engine/ENGINE-PIN` (about 20 minutes; see [PRODUCTION-ENGINE-HOST.md](PRODUCTION-ENGINE-HOST.md) step 2). `docker image ls dcc-postiz` must show the tag.
7. **The engine's settings** (`/opt/dcc-engine/postiz.env`, mode 600, names only here): copy `compose.postiz.yml` and `dynamicconfig/` from `operational-engine/` and make `postiz.env` from `postiz.env.example`:
   `POSTIZ_IMAGE=dcc-postiz`, `POSTIZ_VERSION=<the tag>`, `MAIN_URL` and `FRONTEND_URL=http://localhost:4007`, `NEXT_PUBLIC_BACKEND_URL=http://localhost:4007/api`, `NOT_SECURED=true`, three different long random values for `JWT_SECRET`, `POSTIZ_DB_PASSWORD` and `TEMPORAL_DB_PASSWORD` (`openssl rand -hex 32`), `POSTIZ_PRACTICE_NETWORK=false`, `DISABLE_REGISTRATION=false` only until the first account exists, and **`ENGINE_BIND=<the laptop's private address>`** (step 9).
8. **Start it, and make it start by itself.** `docker compose -f compose.postiz.yml --env-file postiz.env up -d` (the containers restart on their own). Register one Windows scheduled task, "At log on" for your account, that runs `wsl.exe -d Ubuntu-24.04 -- true`, so the distribution (and Docker) starts at every logon.
9. **The private link.** Install Tailscale on the laptop and sign in to the Group's Tailscale network (the owner's account); `tailscale ip -4` is the laptop's private address (100.x.x.x). Set it as `ENGINE_BIND` and run `up -d` again. In Windows Defender Firewall create one inbound rule: TCP port 4007, **Remote address = the server's Tailscale address only**. (Without Tailscale: reserve the laptop's office address in the router and use that, with the same firewall rule for the server's address.)
10. **The engine administrator and the API key.** Open `http://localhost:4007` on the laptop, create the one engine administrator (a strong password kept in the owner's vault), then set `DISABLE_REGISTRATION=true` and `up -d` again. In the engine: Settings, Public API: copy the API key. This key is what lets DCC publish: treat it like a password.

## 4. Point DCC (on the server) at the laptop

Only the server's agent or the owner does this, and only when the owner says go. In `B:\KERCHANSHE-CONFIG\dcc\.env.production` (keep a dated copy of the file first; never print a value):

- `ENGINE_PROVIDER=postiz`
- `POSTIZ_BASE_URL=http://<the laptop's Tailscale address>:4007/api/public/v1`
- `POSTIZ_API_KEY=` the key from step 10
- `DCC_ENGINE_POSTIZ_INBOX=true`, `DCC_ENGINE_ALLOW_UNVERIFIED=true` (until the owner decides otherwise), `DCC_ENGINE_PRACTICE_CHANNELS=false`

Restart `DCC-Backend`. Check from the server: `Test-NetConnection <the laptop's address> -Port 4007` must say `TcpTestSucceeded : True`; then `node scripts\deploy\preflight.mjs --env B:\KERCHANSHE-CONFIG\dcc\.env.production --connect --allow-mirror`: the engine line must PASS. The server needs Tailscale installed and signed in to the same network (the owner or IT approves this: it is software on the live server).

## 5. Connect the first account, link it, post

Always at the laptop's own browser at `http://localhost:4007` (so the networks' "allow" pages return to `localhost`, which they accept for apps in development mode).

1. Pick the network from [guides/README.md](guides/README.md) and follow its page: create the developer app, put its two values into `postiz.env` (copy the value, then `Get-Clipboard | npm run engine:apps -- set NAME` in PowerShell from the DCC repository: the value never appears on screen; clear the clipboard afterwards), `up -d`, then Add Channel in the engine and press allow. Bluesky needs no developer app.
2. Make sure the engine's organisation selector (top bar) shows the organisation that owns DCC's API key. **DCC only sees channels of that organisation.** If the engine administrator is a member of two organisations, pick the right one before adding a channel.
3. In DCC: Social accounts, register the company's account, open it, Link to the engine, choose the channel.
4. Write a post, send it for review, approve it with a second person, publish. DCC now says "The engine has the post and is sending it" and settles it by itself within a minute or two; the post's link appears on the publication page.

## 6. Daily care

- **Backup** (the laptop is the only copy of the tokens): `docker exec dcc-engine-postiz-postgres-1 pg_dump -U postiz postiz | gzip > <a folder on another disk>\postiz-<date>.sql.gz`, the same for the Temporal database, and a copy of `postiz.env`. Keep it somewhere that is not this laptop (the server's backup folder, with the weekly copy the owner already takes). Without it, a lost laptop means pressing "allow" again for every account.
- **If the laptop is off:** DCC shows the engine as unreachable (Publishing engine screen) and a publish ends "failed" with the reason. Nothing is lost. Switch the laptop on, wait a few minutes, publish again.
- **Rollback to the fake engine:** `ENGINE_PROVIDER=fake` in DCC's settings and restart `DCC-Backend`. Nothing is sent anywhere.
- **Updating the engine** is a reviewed change: a new pin in `operational-engine/ENGINE-PIN`, a new image tag, `up -d`. Never `latest`.

## 7. Public media storage (for Facebook, Instagram, Threads and TikTok)

These four networks fetch the picture or video themselves, from a public address. In the engine's settings the files can live in a Cloudflare R2 bucket instead of the laptop's disk: `STORAGE_PROVIDER=cloudflare` plus `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_ACCESS_KEY`, `CLOUDFLARE_SECRET_ACCESS_KEY`, `CLOUDFLARE_BUCKETNAME`, `CLOUDFLARE_BUCKET_URL`, `CLOUDFLARE_REGION` (the names are already in the compose file). The bucket needs a public address for reading. It costs very little, but it needs a Cloudflare account and a card: the owner's decision. Not needed for the first demo (use Bluesky, X, LinkedIn and YouTube, which take the bytes directly).

## 8. When the new servers arrive

Move the engine to a server with 16 GB or more: install WSL2 + Docker Engine there (the same steps 4 to 10), restore the engine database from the backup (section 6), change `POSTIZ_BASE_URL` in DCC's settings, restart `DCC-Backend`. DCC itself does not change.
