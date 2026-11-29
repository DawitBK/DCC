# Record: the mirror released with the new release script, and passed again (2026-11-29)

Test environment = the mirror (decision D-28). `develop` with pull requests 144 and 145 (twelve networks, settings, moderation, the engine page, the production tooling) was put on the mirror **with `scripts/deploy/deploy.mjs` itself**, the release script built for the server, run with `--allow-mirror`.

## What was done

`node scripts/deploy/deploy.mjs --env .env.mirror --backup-dir <folder> --allow-mirror --skip-install --audit-copy-dir <the mirror's second place> --audit-key-file <the sealing key>`:

| Step                      | Result                                                                                                                                                                         |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1 preflight (`--connect`) | 15 passed, 7 warnings, 0 failed: the warnings are the mirror's own (no media folder set, no alert channels, the engine not yet proven with a real post)                        |
| 2 backup before           | dump and manifest (audit head event 241), media folder copied                                                                                                                  |
| 3 audit chain verify      | the checkpoint wrapper: 8 checkpoints, all agree                                                                                                                               |
| 4 build                   | `build:mirror`                                                                                                                                                                 |
| 5 migrations              | `202611291000`, `202611291100`, `202611291200` applied, 32 already up to date. The old mirror code ran on the new schema until the restart (the additive-migration rule holds) |
| 6 restart                 | the two DCC processes of the mirror were ended by port, and the Group's supervisor started the API and the web under supervision                                               |
| 7 verify                  | the API ready with the database up, the sign-in page by its title, the API through the web process                                                                             |
| 8 audit checkpoint        | 243 events, chain ok, 9 checkpoints all agree                                                                                                                                  |
| 9 backup after            | done; `Release deployed and verified`                                                                                                                                          |

**One stop, not explained.** The first attempt stopped at step 3 with "AUDIT CHECKPOINT MISMATCH" and changed nothing (as designed: this is treated as a security incident). It was the first access to the second place after Windows Subsystem for Linux had been started cold. Read-only checks a minute later (the checkpoint tool directly: 6 of 6 agree; the same wrapper the scheduled task runs: 7 of 7 agree) and the whole release again (8 and 9 agree) all passed, so the cause is not proven; the likeliest is a half-ready network share. If it ever happens on the server, treat it as the runbook says and look before retrying.

## The browser pass

A session was written for one sample person of each of the **eleven roles** and a real Chromium opened every one of the **21 screens** through Apache (`http://localhost:8090/dcc`) at 1280 and 360 px wide (`scripts/verify/screens-pass.mjs` with `SESSION_DB_URL` and `PERSONAS`, light theme): **462 page loads, 0 findings** (no console error or warning, no failed request, no content security policy violation, no horizontal scroll, no accessibility violation of WCAG 2.2 A and AA by axe, never sent to sign-in). On the development copy the same tool had found one defect (a duplicate React key on the engine page when the real and the practice engine both listed a provider); it was fixed before this pass.

## What it does not show

Same limits as the earlier mirror passes: the practice engine only, plain http, test sign-ins (inserted sessions), not the mirror's own SSO; no keyboard walk; Firefox, Safari, screen readers and real devices never tried. The scheduled tasks (`register-dcc-tasks.ps1`), the Apache route for production ports and log shipping were not tried: they need the server. After the pass the engine inbox was switched on in the mirror's settings (`DCC_ENGINE_POSTIZ_INBOX=true`, a git-ignored file) and the two processes restarted with the release tool: through Apache the engine status answers `inbox: true` and the Networks list has all 12 networks with the engine's report. Hide, delete, block and take-down were **proven on the development copy** (21 of 21, [record](2026-11-29-NETWORK-ACTIONS-ENGINE-PROOF.md)); they were not run again by hand on the mirror.
