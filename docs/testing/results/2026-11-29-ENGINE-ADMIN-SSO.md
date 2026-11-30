# Record: engine administrator sign-in through the Group SSO (W-07), 2026-11-29

Test instance: the engine on the owner's computer, run from an image built from the fork (`dcc-postiz:sso-2`, fork branch `feat/dawit/engine-admin-sso`), with `DISABLE_REGISTRATION=true`, against the **development** SSO (back end 7300, web 7301) and its client `dcc-engine`. The settings are in the git-ignored `operational-engine/postiz.env` (see `postiz.env.example`). Not the mirror's SSO, not a live server.

## What was built (fork, branch `feat/dawit/engine-admin-sso`)

- **The registration hole closed.** Upstream exempts the generic OAuth sign-in from `DISABLE_REGISTRATION`: anybody the identity provider knows could create an organisation and an account. With registration closed the fork now signs in only a person who **already has an engine account** with the same e-mail, and only if the SSO says the e-mail is verified (`sso-admission.ts`, optional allow list `POSTIZ_OAUTH_ALLOWED_EMAILS`). Anybody else gets one message, "This account has no access to the engine. Ask an engine administrator to create your account first.", the same for every reason; no token goes to the registration screen and no account is created.
- **PKCE.** The Group SSO answers a request without a code challenge with "Authorization Server policy requires PKCE". The stock provider sends none. The fork sends S256; the verifier is derived from the login's random `state` under the server's secret (`pkce.ts`), so nothing is stored per login and it cannot be computed from what passes through the browser. `POSTIZ_OAUTH_PKCE=false` switches it off for another identity provider.
- A refusal page on the sign-in screen instead of an endless spinner; the scopes are a setting (`POSTIZ_OAUTH_SCOPES`).
- Settings pass through `compose.postiz.yml`; every difference from upstream is in `operational-engine/CUSTOMIZATIONS.md`.

## Proof: `scripts/verify/engine-sso-signin.mjs` (a real Chromium), 9 of 9

| Check                                                                                           | Result                                                            |
| ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| The engine has an account for the provisioned person; none for the stranger                     | pass                                                              |
| Provisioned person: presses "Sign in with Kerchanshe SSO", answers the SSO, lands in the engine | signed in; the engine's own `user/self` answers with their e-mail |
| Stranger (an SSO person with no engine account)                                                 | not signed in; sees the plain refusal; **no account created**     |
| Nobody else got an account                                                                      | 3 users before, 3 after                                           |
| Plain registration                                                                              | still closed (HTTP 400)                                           |

Defects the proof found and the fixes: (1) the SSO refused the request for lack of PKCE (fixed above); (2) the engine's calls to the SSO must reach the SSO **back end** (`host.docker.internal:7300`): the development web page answers `/me` with a redirect loop, so the token and user-info addresses are the back end's; (3) a type error that only the fork's non-strict build showed (a union that does not narrow without strict null checks), caught by the image build. Unit tests of the two rules: 11 pass (`sso-admission.spec.ts`, `pkce.spec.ts`); they are written for the fork's Jest and were also run in a plain vitest with globals.

## Limits (what this does not show)

- The **development** SSO and a test instance only. The production SSO client, the redirect address on a real host and HTTPS are not set up.
- The mirror's own SSO was not used (its web address is path-based behind Apache; the redirect address registered must be exactly `FRONTEND_URL/settings`).
- The rule checks that the person has an engine account and a verified e-mail. A person removed from the SSO keeps an engine account until an engine administrator removes it. Removing leavers belongs in the leaver checklist.
- The change lives on the fork branch; its pull request into the fork's base branch `postiz-develop` is for Woluman's review.
- The dev SSO's web page (Next dev server) stops by itself from time to time: `guides/_tools/start-dev-frontends.ps1` keeps it up.
