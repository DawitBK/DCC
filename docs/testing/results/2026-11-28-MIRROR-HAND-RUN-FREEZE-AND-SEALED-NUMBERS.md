# Record: hand run of the freeze and the sealed alert numbers on the mirror (2026-11-28)

Test environment = the mirror (decision D-28). A real Chromium drove the screens through Apache (`http://localhost:8090/dcc`) with test sign-ins (inserted sessions) as the sample people. This closes the gap named in [the rebuild record](2026-11-28-MIRROR-REBUILD-AND-PASS.md): until now these two behaviours were proved only by automatic tests on the development copy.

## 1. A freeze holds scheduled posts

| Step                                                                                                                             | Result                                                                                                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kerchanshe Coffee: a post written, approved and scheduled on Facebook and another on Instagram (through the API, as four people) | both `scheduled`                                                                                                                                                                      |
| Executive, Publishing screen, **Freeze publishing**, Instagram account only                                                      | answer `201`; message on screen "1 scheduled post was cancelled and will not go out. Schedule it again after the freeze is lifted."; the Instagram post `cancelled`, the reason on it |
| Same, LinkedIn account only                                                                                                      | the LinkedIn post `cancelled`; the Facebook post of the same company untouched                                                                                                        |
| Same, Facebook account                                                                                                           | 2 posts cancelled (the new one and an older sample one)                                                                                                                               |
| Audit trail                                                                                                                      | 4 `publication.cancelled` events, one per cancelled post                                                                                                                              |
| Lifting the three test freezes                                                                                                   | `204` each; the older sample freeze left alone                                                                                                                                        |

### A gap this found, and its fix

The API already said how many scheduled posts a freeze cancelled and how many the engine refused to cancel, but **no screen showed it**: all three freeze dialogs only said "Publishing frozen" and their text still described the old behaviour. A person freezing in an emergency could not tell whether a scheduled post was still going to go out. Fixed: the freeze dialogs now say how many scheduled posts were cancelled, and when the engine refused any they stay open with a warning ("N scheduled posts could not be cancelled ... check them with the engine now") until the person presses Close, because a toast would disappear. The help text says the same. Shared code: `portal/frontend/src/components/work/freeze-outcome.tsx`.

## 2. Alert phone numbers are stored sealed

Security administrator, Incidents, Alerts tab, "My mobile number": `+251911234567` saved ("Your mobile number was saved.").

- In the database the value is **61 characters starting `v1.`** and is not the number.
- After a reload the field shows `+251911234567` again, and the contact grid shows it to the person who manages alerts.
- `0911234567` (no plus sign, no country code) is refused in plain words; no failed request.
- The test contact was removed afterwards (the table is empty again).

## Limits

- The engine on the mirror is the **practice engine in memory**. It accepted every cancellation, so the "engine refused" warning could not occur for real. That dialog was shown by altering the answer of one real freeze in the browser (the freeze itself was real); the refusal path itself is proved by the automatic test `freeze-holds-scheduled.e2e.test.ts`. It still needs the real engine to prove.
- The practice engine restarts its post counter at 1, so its new post numbers (`fake-post-1`, `fake-post-2`) now equal the numbers of older sample posts. This only affects sample data on the mirror.
- The mirror's older sample posts were scheduled in the past (16 and 20 November); the freezes also cancelled three of them, so the mirror now shows 4 cancelled posts instead of none.
- Test sign-ins, not the mirror's own SSO; plain http; desktop width only for this run.
