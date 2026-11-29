# DCC: Digital Communications Control Center

The Kerchanshe Group platform for governing, publishing to, monitoring and reporting on the Group's
official social media accounts. One secure place where every account is registered, every post is
approved by the right person, and every action is on record.

> **Status (2026-11-29): everything is built except the developer apps.** Sign-in with the existing
> Kerchanshe SSO, company-isolated data, roles and permissions, an audit trail, content with
> approvals, publishing through a governed engine, incidents, the inbox with moderation, twelve
> social networks in one registry, and the production tooling are built and tested. **Nothing is
> deployed to a server, and no post has ever gone to a real network:** that needs each network's
> developer app ([the plug-in page](docs/engine/DEVELOPER-APPS-PLUG-IN.md)).
> [Start here](docs/project/NEXT-AGENT-HANDOFF-2026-11-29.md) ·
> [What is built and what is not](docs/project/FOUNDATION-STATUS.md) ·
> [Completion ledger](docs/project/COMPLETION-LEDGER.md).

## How it fits together

```
 Browser ──▶ portal/frontend (Next.js) ──▶ portal/backend (NestJS) ──▶ PostgreSQL (company isolation by RLS)
                                        │  │
              existing Kerchanshe SSO ◀─┘  └─▶ operational-engine (Postiz) ──▶ Facebook, Instagram,
              (OIDC sign-in, no DCC passwords)       customised, separate host   LinkedIn, YouTube, TikTok, X
```

- **DCC** owns governance: who may do what, approvals, audit, security, reporting.
- **Postiz** only executes publishing that DCC has authorised. It is a separate deployment and is never the source of truth.
- **SSO** proves who someone is. DCC decides what they may do.

Details: [architecture](docs/architecture/ARCHITECTURE.md) · [diagrams](docs/architecture/DIAGRAMS.md) · [decisions (ADRs)](docs/architecture/decisions/README.md)

## Repository layout

| Path                          | What                                                              | Owner                                              |
| ----------------------------- | ----------------------------------------------------------------- | -------------------------------------------------- |
| `portal/frontend`             | The web app people use (Next.js)                                  | Rahel                                              |
| `portal/backend/src/modules`  | Business modules                                                  | Hirko                                              |
| `portal/backend/src/platform` | Identity, tenancy, audit, config, health                          | Dawit                                              |
| `portal/backend/migrations`   | SQL migrations                                                    | Dawit + Hirko                                      |
| `portal/contracts`            | Shared roles, permissions, API types                              | Shared (Dawit reviews)                             |
| `portal/engine-client`        | How the portal talks to the engine: interface, gate, adapter      | Woluman                                            |
| `operational-engine`          | The customised Postiz that publishes (own folder, see its README) | Woluman                                            |
| `infra`, `scripts`, `.github` | Local database, scripts, CI                                       | Dawit                                              |
| `docs`                        | All documentation                                                 | by folder, see [ownership](docs/team/OWNERSHIP.md) |

## Quick start (about 10 minutes)

You need Node 22+, Docker Desktop, and Git.

```bash
git clone https://github.com/DawitBK/DCC.git && cd DCC
cp .env.example .env            # works as it is, no editing needed for local development
npm run setup                   # install, build packages, start PostgreSQL, create roles, migrate, seed
npm run dev:backend             # backend on http://localhost:7716  (Swagger: /api/docs)
npm run dev:frontend            # frontend on http://localhost:7717
npm test                        # the whole suite (268 tests on 2026-11-21), including tenant-isolation attacks against real PostgreSQL
```

Signing in needs the dev SSO and a registered `dcc` client: [DEV-CLIENT-REGISTRATION](docs/identity-and-sso/DEV-CLIENT-REGISTRATION.md).
If `listen EACCES` appears on Windows: [WINDOWS-PORTS](docs/devops/WINDOWS-PORTS.md).

## Working on DCC

1. Read [your onboarding page](docs/team/) and [OWNERSHIP](docs/team/OWNERSHIP.md).
2. Branch from `develop`, open a pull request, get one review: [GIT-WORKFLOW](docs/team/GIT-WORKFLOW.md).
3. Tests and documentation are part of the work: [Definition of Done](docs/project/DEFINITION-OF-READY-AND-DONE.md).

**This repository is public.** Never commit secrets, real personal data, real account inventories or the
confidential proposal documents. See [SECURITY.md](SECURITY.md).
