> **Superseded in part, 2026-12-01 (decision D-37):** the engine will **not** be installed on the live server for now (not enough memory). It runs on the owner's office laptop: follow [TWO-MACHINE-SETUP.md](TWO-MACHINE-SETUP.md). This page stays as the install procedure for a Windows host with WSL2 and Docker Engine (the laptop, and the new servers later); wherever it says "the live server" or a `B:` path, read "the engine host", and for the DCC settings in step 6 use the server's file as in TWO-MACHINE-SETUP section 4. The engine's address for DCC is then the host's private address, not `127.0.0.1`.

# The publishing engine on the live server: install, first real account, first real post

**Written 2026-11-30.** Status: **a procedure, not yet run on the server.** The probe script and the engine image build were run on the owner's PC; everything on the server
is recorded in `docs/testing/results/` when it has been done (nothing here is marked verified before that). Decision D-03: the engine (Postiz, our build `DawitBK/postiz-app`)
runs in **WSL2 (Ubuntu) with Docker Engine**, separate from the DCC processes. Companion pages: `DEVELOPER-APPS-PLUG-IN.md` (every network's developer app),
`POSTIZ-SSO-AND-HOST-SIZING.md` (sizing), `operational-engine/CUSTOMIZATIONS.md` (what differs from upstream).

## What this gives, and what it does not

- DCC on the server switches from the fake engine to the real one. A post approved in DCC is then handed to the engine and the engine publishes it to the connected account.
- **First account without any developer app:** Bluesky (the person types a handle and an _app password_ into the engine) or Telegram (a bot made with @BotFather).
  They publish text and pictures; DCC cannot read or moderate their replies (the engine has no inbox for them yet).
- **Everything DCC can do** (read and answer comments, hide, delete, block, take a post down, analytics) needs a network with an inbox: Facebook page, Instagram, LinkedIn company page,
  YouTube, X. Each needs its developer app (`DEVELOPER-APPS-PLUG-IN.md`). In _development mode_ a developer app works for its own administrator on pages that person manages, with no
  review by the network; going to the whole Group needs the network's review (Meta and LinkedIn: days to weeks).
- The engine's web page is for the **engine administrator only** and is reached on the server itself, at `http://localhost:4007` (loopback). It is never published through Apache.
  An account is connected there by pressing "allow" (OAuth networks) or by typing a token (Bluesky, Telegram). **A password, token or secret is typed by its owner into that page, never into a chat or a file the repository can see.**

## Step 0. Ask the machine (read-only, nothing changes)

```
powershell -NoProfile -ExecutionPolicy Bypass -File B:\KERCHANSHE_SYSTEMS_PRODUCTION_V_1\DCC\scripts\windows\probe-engine-host.ps1 -DataDrive B
```

It prints Windows build, memory, processors, virtualisation, free disk, whether WSL and Docker exist, and whether ports 4007 and 5000 are free. A FAIL means do not go on: say what it printed.
Needs, for the engine alone: about 8 GB of free memory, 60 GB of disk, virtualisation on, Windows 10 build 19041 or later (Windows Server 2022 or later).

## Step 1. WSL2, Ubuntu and Docker Engine

Docker **Desktop** needs a paid licence for a company of this size and is not supported on Windows Server: use Docker Engine inside Ubuntu (free).
In an Administrator PowerShell:

1. `wsl --install -d Ubuntu-24.04 --no-launch` then restart the server if it asks. After the restart, `wsl -d Ubuntu-24.04` once, create the Linux user, exit.
2. Give WSL a ceiling so it cannot take the whole machine. Create `C:\Users\<the account that runs WSL>\.wslconfig` with:
   ```
   [wsl2]
   memory=8GB
   processors=4
   swap=2GB
   ```
3. Inside Ubuntu make systemd the init: `/etc/wsl.conf` must contain `[boot]` and `systemd=true`. Then `wsl --shutdown` and start Ubuntu again.
4. Install Docker Engine from Docker's own apt repository (follow docs.docker.com/engine/install/ubuntu, "Install using the apt repository": add the key and the repository, then
   `sudo apt-get install docker-ce docker-ce-cli containerd.io docker-compose-plugin`), then `sudo systemctl enable --now docker` and `sudo docker run --rm hello-world`.
5. Keep everything the engine stores on the Linux filesystem (`/opt/dcc-engine`, `/var/lib/docker`), never under `/mnt/b`: it is faster and keeps file permissions right.

## Step 2. The engine image, at the pinned commit

The image must be the one DCC is tested against: `operational-engine/ENGINE-PIN` (commit `b1ea2e4b`). Two ways; use the first when the server can reach GitHub.

**A. Build it on the server (about 15 minutes, about 7 GB):**

```
sudo mkdir -p /opt/dcc-engine && sudo chown $USER /opt/dcc-engine && cd /opt/dcc-engine
git clone https://github.com/DawitBK/postiz-app.git engine-src && cd engine-src
git checkout b1ea2e4b880c8584e10760cc012a238fb3c266eb
docker build -f Dockerfile.dev --build-arg NEXT_PUBLIC_VERSION=v2.25.3 -t dcc-postiz:b1ea2e4b .
```

(`git clone` needs the account that can read the private repository; the server's DCC checkout already has one.)

**B. Load the image built on the owner's PC:** there, `docker save dcc-postiz:b1ea2e4b | gzip > dcc-postiz-b1ea2e4b.tar.gz`; copy the file to the server; there `gunzip -c dcc-postiz-b1ea2e4b.tar.gz | docker load`.
The other images (Temporal, Elasticsearch, PostgreSQL, Redis) are pulled by the compose file from their registries at the versions it names.

Check: `docker image ls dcc-postiz` shows `b1ea2e4b` (image id `4737d72e8abb` when built on the owner's PC on 2026-11-30; a rebuild may give another id).
On the owner's PC that image was built from the pin, started against the existing engine data, and answered the API; the engine's own developer-app report listed Bluesky as READY with no developer app and every other network as needing its names (2026-11-30). A saved copy of that image is in the owner-only folder `PLATFORM-FILES\engine-image` on the owner's PC (about 1.6 GB).

## Step 3. The engine's settings (outside Git, names only here)

Copy `DCC\operational-engine\compose.postiz.yml` and the folder `dynamicconfig` to `/opt/dcc-engine/` (from `/mnt/b/KERCHANSHE_SYSTEMS_PRODUCTION_V_1/DCC/operational-engine/`).
Create `/opt/dcc-engine/postiz.env` (mode 600) with these names; generate the three secrets yourself (`openssl rand -hex 32`) and never paste them anywhere:

| Name                                                       | Value on the live server                                                                      |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `POSTIZ_IMAGE`, `POSTIZ_VERSION`                           | `dcc-postiz`, `b1ea2e4b`                                                                      |
| `MAIN_URL`, `FRONTEND_URL`                                 | `http://localhost:4007`                                                                       |
| `NEXT_PUBLIC_BACKEND_URL`                                  | `http://localhost:4007/api`                                                                   |
| `NOT_SECURED`                                              | `true` (the page is on the server's loopback only; the sign-in cookie needs it without https) |
| `JWT_SECRET`, `POSTIZ_DB_PASSWORD`, `TEMPORAL_DB_PASSWORD` | three different long random values                                                            |
| `DISABLE_REGISTRATION`                                     | `false` only for step 4's first account, then `true`                                          |
| `POSTIZ_PRACTICE_NETWORK`                                  | `false` (the pretend network is for development only and never on a real host)                |
| each network's app names                                   | empty until that network's developer app exists (`DEVELOPER-APPS-PLUG-IN.md`)                 |

The compose file binds port 4007 to `127.0.0.1` only. **Do not change that and do not add an Apache route for it.**

## Step 4. Start it and create the engine administrator

1. `cd /opt/dcc-engine && docker compose -f compose.postiz.yml --env-file postiz.env up -d` (first start: a few minutes). `docker compose ... ps` shows the containers up; memory about 2.4 GiB at rest.
2. On the server, open `http://localhost:4007` in a browser. Create the one engine administrator account (use the Group's engine-administrator address, a strong password kept in the owner's vault).
3. Set `DISABLE_REGISTRATION=true` in `postiz.env` and run the `up -d` again. Check that the sign-up page now refuses.
4. In the engine: Settings, Public API: copy the API key. Put it into DCC's settings **without printing it** (step 6).

## Step 5. Connect the first real account (the owner does this on the server)

**Bluesky (no developer app, fastest):** create or use a Bluesky account for the Group; in Bluesky, Settings, Privacy and security, **App passwords**, make one named "DCC". In the engine, "Add channel", Bluesky:
type the handle (for example `kerchanshe.bsky.social`) and the app password. The account appears as a channel.
**Telegram:** in Telegram talk to @BotFather, `/newbot`, keep the token; put it in `postiz.env` as `TELEGRAM_TOKEN`, run the `up -d` again, add the bot as an administrator of a channel,
then add the channel in the engine.
**Facebook page** (all features): `DEVELOPER-APPS-PLUG-IN.md`, Facebook row: create the Meta app, put `FACEBOOK_APP_ID` and `FACEBOOK_APP_SECRET` in `postiz.env`, `up -d`, then "Add channel", Facebook, press allow as the page's administrator.

## Step 6. Switch DCC to the real engine

In `B:\KERCHANSHE-CONFIG\dcc\.env.production` (names only here; the values are never printed or committed; keep a dated copy of the file first, like the 2026-11-30 one):

- `ENGINE_PROVIDER=postiz`
- `POSTIZ_BASE_URL=http://127.0.0.1:4007/api/public/v1`
- `POSTIZ_API_KEY=` the key from step 4
- `DCC_ENGINE_POSTIZ_INBOX=true`, `DCC_ENGINE_ALLOW_UNVERIFIED=true` (until step 8 is written down), `DCC_ENGINE_PRACTICE_CHANNELS=false`

Then restart `DCC-Backend` (Stop-ScheduledTask, Start-ScheduledTask) and check:
`node scripts\deploy\preflight.mjs --env B:\KERCHANSHE-CONFIG\dcc\.env.production --connect --allow-mirror` (the engine line must PASS; the "adapter not yet proven" WARN stays until step 8).
In DCC, **Publishing engine** shows the engine as reachable and lists the channel.

## Step 7. Link the account and publish one small real post

1. In DCC, Social accounts: register the company's account (or open the existing one) and choose the new channel under "Engine channel".
2. Write a short, harmless post, submit it, approve it with the approver, publish. Then look at the network: the post must be there.
3. Optional proof of the adapter: `POSTIZ_BASE_URL=... POSTIZ_API_KEY=... POSTIZ_VERIFY_CHANNEL_ID=<channel id> npm run verify:live -w @dcc/engine-client` (it schedules one post a year ahead and deletes it).

## Step 8. Write it down

Add the date, the network, the post's address and the result to `operational-engine/CUSTOMIZATIONS.md` and a dated file in `docs/testing/results/`. Only then set
`DCC_ENGINE_ALLOW_UNVERIFIED=false` and restart. Update `COMPLETION-LEDGER.md` package 8 and the live record in the company repository.

## Start at boot, backups, rollback

- **Start:** with `systemd=true` Docker starts when the distro starts; the containers have `restart: unless-stopped`. The distro starts when something runs `wsl`: register a task for the account
  that owns the distro, at logon, that runs `wsl.exe -d Ubuntu-24.04 -- true`. (Like the platform's own systems today, nothing starts until that account is logged in: a power cut leaves the engine down
  and DCC then says the engine is unreachable; it never loses an approved post, it keeps it queued.)
- **Backup:** the engine's databases are inside Docker volumes. Add to the daily backup: `docker exec dcc-engine-postiz-postgres-1 pg_dump -U postiz postiz | gzip > /mnt/b/KERCHANSHE-BACKUP/dcc-engine/postiz-<date>.sql.gz`,
  the same for the Temporal database, and a copy of `/opt/dcc-engine/postiz.env` (it holds the secrets: it goes only where the other `.env.production` copies go). The uploads folder is a volume: copy it too.
  The connected accounts' tokens live in that database: a restore without it means pressing "allow" again.
- **Rollback to the fake engine:** set `ENGINE_PROVIDER=fake` in DCC's env file and restart `DCC-Backend`. Nothing is sent to any network; queued posts wait. The engine can stay running or be stopped with `docker compose ... down` (no `-v`).
- **Updating the engine** is a reviewed change: a new pin in `ENGINE-PIN`, a new image tag, `up -d`. Never `latest`.

## What can go wrong (found while preparing; the first server run may add to this)

- Port 4007 or 5000 already in use or inside a Windows reserved range: the probe says so before anything is installed.
- WSL stops when its VM is shut down: the engine is then unreachable until the distro starts again.
- A network refusing the redirect address: open the network in the engine and read the `redirect_uri` in the browser's address bar; give the network exactly that.
- TikTok refuses `http://localhost`: it needs the engine behind a public https address, so it comes last and is a separate piece of work.
- Bluesky is limited to 300 characters, counted as Bluesky counts them; DCC checks this before it submits.
