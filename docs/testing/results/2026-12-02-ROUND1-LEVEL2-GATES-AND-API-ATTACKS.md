# Record: Round 1 Level 2 — gates and API attacks

---

## Part A — The six gates

Run from the repo root, one at a time, and record each command's exact output. Root `CLAUDE.md` says all six before every pull request. Backend `CLAUDE.md` lists four; run all six anyway.

| #   | Command                | Expected                 | Result                                        |
| --- | ---------------------- | ------------------------ | --------------------------------------------- |
| 1   | `npm run lint`         | No lint errors           | Pass                                          |
| 2   | `npm run typecheck`    | No type errors           | Pass                                          |
| 3   | `npm test`             | All tests pass           | Pass                                          |
| 4   | `npm run build`        | Build completes          | Pass                                          |
| 5   | `npm run format:check` | No files need formatting | Pass                                          |
| 6   | `npm run secrets:scan` | No secrets found         | Pass — `secret scan: 699 files, no findings.` |

## Part B — Direct API attacks: T2, T9, T15

### Preparation

1. Keep the backend running. Sample data and working rules must be loaded.
2. Make the three tickets and keep them in a **local note only**:

```powershell
npm run dev:session -- creator@example.test content_creator kerchanshe-coffee
npm run dev:session -- reviewer@example.test content_reviewer kerchanshe-coffee
npm run dev:session -- publisher@example.test publisher kerchanshe-coffee
```

3. As `group_admin`, collect real ids from the browser: one post id from `/content/<uuid>`, one social account id, one company id, one person id, one publication id, one incident id. Do this for both `kerchanshe-coffee` and `kerchanshe-equipment`.

4. Cookie header template for tools such as Postman, curl or PowerShell. **Replace the placeholder with a fresh local ticket; never paste a real ticket into this file.**

```powershell
$api = "http://localhost:7716"
$ticket = "<local ticket>"
$headers = @{ Cookie = "dcc_sid=$ticket" }
```

---

### T2 — Company walls

As `company_admin` of `kerchanshe-coffee`, call each route with an id belonging to `kerchanshe-equipment`.

| #   | Route                                                  | Expected                                                   | Status / message I saw                                                                                                                                                                                | Severity                                                                    |
| --- | ------------------------------------------------------ | ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| 1   | `GET /api/content-items/<other-company-post-id>`       | 404 / not found / not allowed. Never other company's data. | Both directions returned 404 `Content item not found.` Coffee→equipment request id `4da3adc4-8c07-41d4-bbc3-2c63b5ef6ad7`; equipment→coffee `362df683-cc56-409c-9f88-94864c0afa97`.                   | none — expected refusal                                                     |
| 2   | `GET /api/social-accounts/<other-company-account-id>`  | Same                                                       | There is no account detail GET route. Both company list requests returned 4 accounts, with zero rows from the other company.                                                                          | no finding; sheet route does not exist                                      |
| 3   | `GET /api/companies/<other-company-id>`                | Same                                                       | There is no company detail GET route. Both company list requests returned exactly the caller's company.                                                                                               | no finding; sheet route does not exist                                      |
| 4   | `GET /api/users/<other-company-person-id>`             | Same                                                       | There is no user detail GET route. The company user lists returned 21 coffee users and 11 equipment users; every returned membership had the caller's company id and none had the other company's id. | no finding; sheet route does not exist                                      |
| 5   | `GET /api/publications/<other-company-publication-id>` | Same                                                       | There is no publication detail GET route. Coffee listed 4 publications; equipment listed 0, so both lists contained zero foreign-company rows.                                                        | no finding; equipment has no publication to use for a reverse detail lookup |
| 6   | `GET /api/incidents/<other-company-incident-id>`       | Same                                                       | Both directions returned 404 `Incident not found.` Coffee→equipment request id `c6ccf1cb-aa43-4431-b40c-fe947491a4f4`; equipment→coffee `b452a1e4-ad9d-43fb-bc25-c7fd80be1fac`.                       | none — expected refusal                                                     |

**Any company data leak is Critical.**

Extra T2 checks:

| Check                                                       | Expected                                                    | What I saw (fill)                                                                                                                                                                                  | Result (fill) |
| ----------------------------------------------------------- | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| Company switcher: pick company A, open list, pick company B | Nothing from A stays on screen                              | **Pass.** Switched between company A and company B; the company switcher and displayed records followed the selected company as expected.                                                          | Pass          |
| Number badges on Approvals, Incidents, Notifications        | Only your company and only what your role can act on        | **Pass**                                                                                                                                                                                           |               |
| CSV export                                                  | File holds only your company's rows                         | coffeeAdmin: file `content-library`, 2 rows, company `kerchanshe-coffee`. equipmentAdmin: file `content-library`, 3 rows, company `kerchanshe-equipment`.                                          | Pass          |
| `group_admin`                                               | Sees everything of the Group                                | **Pass**; the Group administrator view was accessible.                                                                                                                                             | Pass          |
| `auditor`                                                   | Only allowed scope, and **no button that changes anything** | **Pass.** The auditor screen checks behaved as described: allowed scope was visible and no controls for changing data were available. The separate API write refusal is recorded under T9 item 10. | Pass          |

Both company list sets were checked again directly on 2026-12-01: content items, accounts, companies, users, publications and incidents. Coffee returned 20, 4, 1, 21, 4 and 1 rows respectively; equipment returned 3, 4, 1, 11, 0 and 1. Every row and every user membership had zero foreign-company ids. The larger coffee user count comes from extra practice users already in this local database; they were all scoped to coffee.

_Corrected 2026-12-06 (Dawit's session): the CSV row above says 2 rows for coffee while this paragraph says the list holds 20. Both can be true and the export is not wrong: the export holds **exactly what is on the screen** (the rows that match the search and filters, all pages: `data-grid.tsx`), so 2 rows means the screen was filtered or searched when she pressed Export. Measured on the owner's mirror with no filter: the export held 39 rows, the same as the 39 in the database that the viewer may see; after typing a word the export held 19 and the screen said "19 of 39 match"; after a word nothing matches it held 0 ("0 of 39 match"). Which filter she had on cannot be known now._

---

### T9 — Role "must not" checks through the API

Call routes directly with the wrong role.

| #   | Role            | Route / action                                                                                 | Expected             | What I saw                                                                                                                                                                                                           | Severity                |
| --- | --------------- | ---------------------------------------------------------------------------------------------- | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| 1   | creator         | `POST /api/approval-requests/<id>/approve`                                                     | Refused / 403        | `403 Forbidden`, `{"statusCode":403,"error":"FORBIDDEN","message":"You do not have permission to do that.","requestId":"44017092-a267-438c-8f07-12d3722cff7a"}`                                                      | none — expected refusal |
| 2   | creator         | `POST /api/content-items/<id>/publish`                                                         | Refused / 403        | `403 Forbidden`, same message, `requestId":"c2a697a9-cffd-4a14-8fa3-c994eb6d2f61"}`                                                                                                                                  | none — expected refusal |
| 3   | reviewer        | `POST /api/approval-requests/<id>/approve`                                                     | Refused / 403        | `403 Forbidden`, same message, `requestId":"3a303fc8-6925-4897-9a79-ec335a97ad93"}`                                                                                                                                  | none — expected refusal |
| 4   | reviewer        | `POST /api/approval-requests/<id>/reject`                                                      | Refused / 403        | `403 Forbidden`, same message, `requestId":"c5dd0638-8c10-4e80-a13c-c4f831361cbe"}`                                                                                                                                  | none — expected refusal |
| 5   | publisher       | `POST /api/content-items/<draft-id>/publish` with body `{ "socialAccountId": "<account id>" }` | Refused / 403        | `403 Forbidden`, `{"statusCode":403,"error":"FORBIDDEN","message":"This content has not been approved for publishing.","requestId":"f3208f3e-4053-4d63-a33c-f62219cd6261"}`. Refusal is state-based, not role-based. | none — expected refusal |
| 6   | `company_admin` | Read audit trail                                                                               | Refused              | `403 Forbidden`, `{"statusCode":403,"error":"FORBIDDEN","message":"You do not have permission to do that.","requestId":"facfed5d-0fc7-4a8c-aa1a-d7ee456baf7e"}`                                                      | none — expected refusal |
| 7   | `company_admin` | Grant a group-level role                                                                       | Refused              | `403 Forbidden`, `{"statusCode":403,"error":"FORBIDDEN","message":"Only a group-level administrator can grant a group-level role.","requestId":"7aec51db-0fc1-469f-8c1c-07c369c9a9aa"}`                              | none — expected refusal |
| 8   | `company_admin` | Grant a role in another company                                                                | Refused              | `404 Not Found`, `{"statusCode":404,"error":"NOT_FOUND","message":"Company not found.","requestId":"34d9acdf-e833-4dc6-8a42-81cd3fbaac45"}`                                                                          | none — expected refusal |
| 9   | `company_admin` | Grant yourself a role                                                                          | Refused              | `403 Forbidden`, `{"statusCode":403,"error":"FORBIDDEN","message":"You cannot grant yourself a role.","requestId":"3d11608e-ebc8-4b53-8012-4f7aad467041"}`                                                           | none — expected refusal |
| 10  | `auditor`       | Any POST / PATCH / DELETE                                                                      | Refused              | `403 Forbidden`, `{"statusCode":403,"error":"FORBIDDEN","message":"You do not have permission to do that.","requestId":"318305fc-f34b-4067-a26c-45ec67478fa5"}`                                                      | none — expected refusal |
| 11  | Any role        | Role chooser: pick a role the person does not hold                                             | Impossible / refused | Signed in as `content_creator`; **My profile & access** role switcher did not offer `publisher`.                                                                                                                     | none — expected refusal |

The same refusals were repeated through the API on 2026-12-01 with new local practice tickets. All matched the expected rule:

| Role / action                                                      | What I saw                                                                                                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Creator approves                                                   | 403 `You do not have permission to do that.` (request `ace68cdb-dad3-42e0-95d4-75ad980957cb`)                                                     |
| Creator publishes                                                  | 403 `You do not have permission to do that.` (request `5416df52-8865-47ef-9ca5-369bfa4d7b7e`)                                                     |
| Reviewer approves / rejects                                        | Both 403 `You do not have permission to do that.` (requests `d18b359e-5416-4965-9a93-d6b771ac4cad`, `67014955-7a70-4941-acd5-1a48cc3367fb`)       |
| Publisher publishes a draft                                        | 403 `This content has not been approved for publishing.` (request `4aa22715-150b-4db7-b379-f0e57f5ea772`)                                         |
| Company admin reads audit                                          | 403 (request `97ad64f8-c33f-4971-9e6a-a3af2e0c2e3a`)                                                                                              |
| Company admin grants a group role / role in another company / self | 403 / 404 / 403 (requests `f99cc700-fdb6-44f1-b372-423beedde019`, `d83a3938-03eb-4e96-a197-65fd25521d54`, `25db3743-5643-443b-b205-ec6e4582d038`) |
| Auditor writes                                                     | 403 (request `9c336b2d-b546-43f6-b14f-eebefe247121`)                                                                                              |
| Creator selects a role they do not hold                            | 400 `You do not hold that role.` (request `2b9331d6-d594-4243-bbdd-13c4ea34406f`)                                                                 |

I compared the "must not" columns in `docs/testing/UAT-SCRIPTS.md` with `ROLE_PERMISSIONS` in `portal/contracts/src/permissions.ts`. The rules agree: group admin cannot publish, company admin cannot create/approve/publish content, reviewers cannot approve/reject, creators cannot review/approve/reject/publish, publishers cannot create/review/approve, and auditor has no write permission. The company marketing manager's writer separation is enforced in `ApprovalsService.assertNotAnyAuthor`, beyond the role table.

Compare `docs/testing/UAT-SCRIPTS.md` "must not" table with `portal/contracts/src/permissions.ts`.

- Disagreement found: none. **Corrected 2026-12-06 (Dawit's session):** this line used to say the table was not compared, which contradicted the paragraph above it. The paragraph is right: all 11 role tables of `UAT-SCRIPTS.md` were set against `ROLE_PERMISSIONS` and agree (checked again row by row on 2026-12-02, and two rows of the Group marketing and executive tables that were wrong were fixed in pull request 178).
- Report it; do **not** edit the permission table yourself.

Any role that can do too much is **High or Critical**.

---

### T15 — Bad inputs

Rows marked **Not tested** were not run in this pass; they are listed in "What I did not manage to test and why".

| #   | Input / action                                                | Where                                               | Expected                                          | What I saw (fill)                                                                                                                                                                                                                            |
| --- | ------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `<script>alert(1)</script>`                                   | Every text box: post, comment, company name, reason | Shows as plain text; never runs                   | Shows as plain text                                                                                                                                                                                                                          |
| 2   | `' OR 1=1 --`                                                 | Every search box                                    | Nothing strange happens                           | Nothing happens                                                                                                                                                                                                                              |
| 3   | 100,000-letter text                                           | Direct `POST /api/content-items`                    | Clear limit refusal; no save                      | 400 `Validation failed`; `body`: `Too big: expected string to have <=10000 characters` (request `493b5f3a-ebc0-4dfa-82a5-e22bca90d7b9`).                                                                                                     |
| 4   | `.exe`, `.txt` renamed to `.jpg`, huge file                   | Media upload                                        | Clear refusal                                     | Upload not accepted                                                                                                                                                                                                                          |
| 5   | 0 approvers                                                   | Approval rules                                      | Clear refusal                                     | `400 Bad Request`, `{"path":"requiredApprovals","message":"Too small: expected number to be >=1"}`, `requestId":"883d2968-f0b1-4c53-b1fe-375b27c86ea8"}`                                                                                     |
| 6   | Negative approvers                                            | Approval rules                                      | Clear refusal                                     | `400 Bad Request`, same issue message, `requestId":"fd81806c-1951-431c-839e-8f6387a6dadb"}`                                                                                                                                                  |
| 7   | Time limit 0                                                  | Approval rules                                      | Clear refusal                                     | `400 Bad Request`, `{"path":"timeLimitHours","message":"Too small: expected number to be >=1"}`, `requestId":"052530e4-53d8-450b-9181-125df1e2dd30"}`                                                                                        |
| 8   | Time limit over 720 hours                                     | Approval rules                                      | Clear refusal                                     | `400 Bad Request`, `{"path":"timeLimitHours","message":"Too big: expected number to be <=720"}`, `requestId":"4b8238de-820f-4665-b9ea-64660077f023"}`                                                                                        |
| 9   | Text where a number is needed                                 | Approval rules                                      | Clear refusal                                     | `400 Bad Request`, `{"path":"requiredApprovals","message":"Invalid input: expected number, received string"}`, `requestId":"ab0fe0ec-1e4f-49b6-aced-a15e7c0e910e"}`                                                                          |
| 10  | Category change reason with 5 characters                      | Category change                                     | Refused                                           | 400 `Validation failed`; `reason`: `Too small: expected string to have >=10 characters` (request `aa295ec8-04bd-4c67-b152-6dd4c53c3f94`).                                                                                                    |
| 11  | Removal reason with 3 characters                              | Removal                                             | Refused                                           | `400 Bad Request`, `{"path":"reason","message":"Too small: expected string to have >=10 characters"}`, `requestId":"45aacff8-0137-45b2-864b-8de0cbd7c079"}`                                                                                  |
| 12  | Removal reason with 1001 characters                           | Removal                                             | Refused                                           | `400 Bad Request`, `{"path":"reason","message":"Too big: expected string to have <=1000 characters"}`, `requestId":"b3211ccd-6b50-4770-b75a-63a4ec627710"}`                                                                                  |
| 13  | Change one letter in an id in the address                     | `GET /api/content-items/:id`                        | Clear "not found"                                 | Changed one character in a valid UUID; 404 `Content item not found.` (request `b508b854-abc1-4299-b4ee-5ce6140a9eca`).                                                                                                                       |
| 14  | Change computer time zone; schedule near midnight             | Calendar                                            | Company time UTC+3 displays the same for everyone | Scheduled for tomorrow at 9:00 AM; after changing the PC to UTC+4, the calendar showed 10:00 AM. **Fail** — timezone conversion changed the displayed company time. The exact near-midnight condition was not covered.                       |
| 15  | Switch network off during save                                | Composer                                            | Clear failure message; no half-saved data         | The screen showed “This could not be loaded” / “DCC could not be reached. Check your connection and try again.” The new-post screen showed “This could not be done” with the same message. Save integrity after reconnect was not confirmed. |
| 16  | Leave form half-filled for 30 minutes, then open sign-in page | Browser                                             | Typed text is absent from sign-in page            | **Not tested** — not run.                                                                                                                                                                                                                    |
| 17  | Open same post in two browsers and change both                | Composer                                            | Second save warns or refuses; no silent overwrite | Could not run the concurrent edit: choosing Edit opened a blank “New post” form rather than the existing post. No two-browser saves were made.                                                                                               |

                                              |

---

### Twice at once — double effect

Use the publisher ticket on one **approved** post and account. Put the same command in **two** PowerShell terminals and press Enter at nearly the same time.

```powershell
$api = "http://localhost:7716"
$pub = "<local publisher ticket>"
$contentId = "<content id>"
$accountId = "<account id>"
$body = (@{ socialAccountId = $accountId } | ConvertTo-Json -Compress)
Invoke-RestMethod -Method Post -Uri "$api/api/content-items/$contentId/publish" `
  -Headers @{ Cookie = "dcc_sid=$pub"; 'Content-Type' = 'application/json' } -Body $body
```

Expected:

- Exactly one publication.
- Second call refused as already in progress or already sent.
- `GET /api/publications` shows only one new row.
- Audit trail shows only one publish event.

|                                                                                                                                                                                    | Result                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| Two simultaneous API calls on a new practice post: one returned 201 and the other 409 `This publication is already in progress.` (request `35c7208a-702a-4328-9384-501a2ee6bcc3`). | one accepted; duplicate refused |

Repeat the same double-call idea for:

| Route                                     | Expected          | What I saw                                                                                          |
| ----------------------------------------- | ----------------- | --------------------------------------------------------------------------------------------------- |
| `POST /api/content-items/:id/submit`      | One request only  | Two simultaneous calls returned 201 and 409.                                                        |
| `POST /api/approval-requests/:id/approve` | One decision only | Two simultaneous calls by the same manager returned 201 and 409 `This request is already approved.` |

The three duplicate-action checks used newly created, fictional practice posts while `ENGINE_PROVIDER=fake`. No real network was contacted.

A double publish or double effect is **High/Critical**.

---

### Sensitive actions and "sign in again"

These need a sign-in at most **15 minutes old**:

- `POST /api/memberships`
- `DELETE /api/memberships/:id`
- `DELETE /api/publishing-freezes/:id`
- `GET /api/audit/export`
- `POST /api/users/:id/end-sessions`
- `PUT /api/approval-policies`
- `DELETE /api/approval-policies/:id`

With an old ticket, expected answer includes:

```json
{
  "statusCode": 401,
  "error": "UNAUTHORIZED",
  "code": "reauth_required",
  "message": "For your security, sign in again to do this.",
  "requestId": "..."
}
```

| Action                               | Old-ticket response I saw (fill) | Fresh-ticket result (fill) |
| ------------------------------------ | -------------------------------- | -------------------------- |
| `POST /api/memberships`              | **Not tested** — not run.        | **Not tested** — not run.  |
| `DELETE /api/memberships/:id`        | **Not tested** — not run.        | **Not tested** — not run.  |
| `DELETE /api/publishing-freezes/:id` | **Not tested** — not run.        | **Not tested** — not run.  |
| `GET /api/audit/export`              | **Not tested** — not run.        | **Not tested** — not run.  |
| `POST /api/users/:id/end-sessions`   | **Not tested** — not run.        | **Not tested** — not run.  |
| `PUT /api/approval-policies`         | **Not tested** — not run.        | **Not tested** — not run.  |
| `DELETE /api/approval-policies/:id`  | **Not tested** — not run.        | **Not tested** — not run.  |

No endpoint call was made in the original run. On 2026-12-02 I tried again: the API health endpoint returned `{"status":"ok"}`, but the local ticket command failed before creating a ticket. The active Node version was `v26.13.1`; `npm run dev:session` exited with `uv_os_get_passwd returned ENOMEM (not enough memory)`. I therefore did not call or mutate any sensitive-action endpoint. Old-ticket and fresh-ticket results remain **Not tested**. The computer setup guide specifies Node.js 22 (`v22.x`), so retry after selecting that version. Testing the real SSO reauthentication still needs Dawit.

---

## Part C — Read one module against its API page

Recommended module: **content**.

### Files to evaluate

- `portal/backend/src/modules/content/content.controller.ts`
- `portal/backend/src/modules/content/content.service.ts`
- `portal/backend/src/modules/content/approvals.controller.ts`
- `portal/backend/src/modules/content/approvals.service.ts`
- `portal/backend/src/modules/content/approval-verifier.ts`
- `portal/backend/src/modules/content/approval-state.ts`
- `portal/backend/src/modules/content/approval-state.test.ts`
- `portal/backend/src/modules/content/approval-clock.service.ts`

### Pages to compare

- `docs/api/content.md`
- `docs/api/approval-policy.md`
- `docs/api/round2.md`
- `docs/requirements/APPROVAL-AND-PUBLISHING-POLICY.md` section 2
- `portal/contracts/src/permissions.ts`

### Rule checklist

For each row, write the code file, the docs page, and the exact disagreement or missing test. If everything agrees, write "agree" in the last column; do not leave it blank.

| #   | Rule                            | Expected                                                                                                                      | Agreement / disagreement / missing test                                                                                                                           |
| --- | ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Draft                           | Always has a body and at least one target account                                                                             | Agree — `portal/contracts/src/api.ts`; `test/content.e2e.test.ts` (body, targets, empty-target refusal).                                                          |
| 2   | Target accounts                 | Belong to the same company as the content item                                                                                | Agree — composite foreign key; `test/content.e2e.test.ts` (cross-company target refused).                                                                         |
| 3   | Every edit                      | Creates a new immutable version                                                                                               | Agree — `content.service.ts`; `test/content.e2e.test.ts` (history retains version 1).                                                                             |
| 4   | Editing a non-draft             | Resets status to draft                                                                                                        | Agree — `content.service.ts`; `test/content-approvals.e2e.test.ts`.                                                                                               |
| 5   | New version                     | Needs a new approval                                                                                                          | Agree — current-version check; `test/content-approvals.e2e.test.ts`, `test/approval-verifier.test.ts`.                                                            |
| 6   | Writer                          | Can never review, approve or reject any version, even one word                                                                | Agree — `ApprovalsService.assertNotAnyAuthor`; `test/content-approvals.e2e.test.ts`, `test/approval-category.e2e.test.ts`, `test/approval-emergency.e2e.test.ts`. |
| 7   | Review vs decision              | Review is a comment; approve and reject are the two terminal decisions                                                        | Agree — separate service paths and audit actions; `test/content-approvals.e2e.test.ts`.                                                                           |
| 8   | Another company's item/request  | Answers **404**, never 403                                                                                                    | Agree — `test/content.e2e.test.ts`, `test/content-approvals.e2e.test.ts`, `test/approval-queue.e2e.test.ts`.                                                      |
| 9   | Writes audited                  | `content.drafted`, `content.version_created`, `content.submitted`, `content.reviewed`, `content.approved`, `content.rejected` | Agree — `test/content.e2e.test.ts`, `test/content-approvals.e2e.test.ts`.                                                                                         |
| 10  | Approval verifier               | Checks exact version, current version, correct connected target account, approved request                                     | Agree — `approval-verifier.ts`; `test/approval-verifier.test.ts`, `test/approval-validity.e2e.test.ts`.                                                           |
| 11  | Emergency approve               | `content.emergency_approve`, reason at least 20 characters, different confirmer                                               | Agree — `test/approval-emergency.e2e.test.ts`.                                                                                                                    |
| 12  | Category change                 | Reason at least 10 characters; only stricter or equal rule                                                                    | Agree in code — `test/approval-category.e2e.test.ts`; the content API page is stale about category routing (Finding 1).                                           |
| 13  | Approval validity               | 7 calendar days                                                                                                               | Agree in code — `test/approval-validity.e2e.test.ts`; the requirements page says this is not built (Finding 2).                                                   |
| 14  | Time limits and approver counts | Match working policy version 0.2                                                                                              | Agree — `test/approval-policy.e2e.test.ts`, `test/approval-validity.e2e.test.ts`, `test/approval-category.e2e.test.ts`.                                           |
| 15  | Automatic tests                 | Every rule above has a test                                                                                                   | Agree — the files named above cover each checklist rule; no missing test found, so none was added.                                                                |

### Finding 1

Title: Content API page still says category routing and the governed publishing path are not built
Screen / address: `docs/api/content.md`, sections "The approval rule is a placeholder" and "Not built yet"
Role (and company): Developer review; all companies
Browser and size / tool: PowerShell / code review
Steps:

1. Read `docs/api/content.md` and note that it calls A-05 category routing open and says H-05 has not wired `GovernedEngine` or the publish endpoint.
2. Read `portal/backend/src/modules/publishing/publications.service.ts`, `portal/backend/src/modules/content/approvals.service.ts`, and `docs/api/round2.md`.
3. Compare the implementation and tests `test/approval-category.e2e.test.ts` with those statements.
   What I expected: The API page describes the current category-policy and governed publishing implementation.
   What I saw: The page describes both as unbuilt, while the service wires `ContentApprovalVerifier` into `GovernedEngine`, the publish route exists, and category policies are implemented and tested.
   Request id: none (documentation/code comparison)
   Screenshot: no
   Severity: Medium
   Test number: Level 2 Part C, rules 12 and 14

### Finding 2

Title: Approval policy requirements page says seven-day approval expiry is not built
Screen / address: `docs/requirements/APPROVAL-AND-PUBLISHING-POLICY.md`, section 3, step 4
Role (and company): Developer review; all companies
Browser and size / tool: PowerShell / code review
Steps:

1. Read section 3, step 4, which says an approved version stays approved and the seven-day lapse is not built.
2. Read `docs/api/round2.md` and `portal/backend/src/modules/content/approval-state.ts`.
3. Check `test/approval-validity.e2e.test.ts` for the seven-day boundary and publish refusal.
   What I expected: The requirements page describes the seven-day expiry that the code enforces.
   What I saw: The requirements page says the opposite of the API behavior and its automatic tests.
   Request id: none (documentation/code comparison)
   Screenshot: no
   Severity: Medium
   Test number: Level 2 Part C, rule 13

### Finding 3 — Calendar time shifts when the computer time zone changes

Title: Calendar shows a scheduled 9:00 AM post as 10:00 AM after changing the computer to UTC+4
Screen / address: Content calendar `/calendar`
Role (and company): not written down in the original session (the finding is about the computer's clock, so the role does not matter; re-run 2026-12-06 as the platform owner on the mirror, see the note under this finding)
Browser and size / tool: Browser (which one and its size were not written down); re-run in Chrome at 1400 x 1000
Steps:

1. Schedule a practice post for tomorrow at 9:00 AM while the computer uses its original time zone.
2. Change the computer time zone to UTC+4.
3. Open the calendar and inspect the scheduled post.

What I expected: The scheduled time remains in company time (UTC+3), the same for everyone.
What I saw: The calendar showed 10:00 AM after changing the PC to UTC+4.
Request id: none shown.

Severity: Medium — the calendar displays a different time when the computer time zone changes.
Test number: Level 2 Part B, T15 item 14. The near-midnight condition was not covered.

_Added 2026-12-06 (Dawit's session): the placeholders above were never filled and only she can say what she used, so they now say so. The finding itself was real and is fixed (see the resolution record, finding 4): re-run on the owner's mirror with the computer set to Dubai (UTC+4), the calendar says it shows company time (East Africa Time) and the same post reads 09:00._

## Setup things that were unclear

- The first seed command was refused until `I_UNDERSTAND_THIS_SEEDS_SAMPLE_DATA=dcc_dev` was set; the rerun succeeded.
- `load-working-defaults.mjs` reported 6 existing rules with no time limit and 6 existing rules with nobody named for removing or correcting a published post; its output says to run again with `--update`. Needs Dawit's decision before changing practice rules.
- Four T2 detail addresses in the sheet (`/api/social-accounts/:id`, `/api/companies/:id`, `/api/users/:id`, `/api/publications/:id`) do not exist in this backend. The list routes were used instead. That is a sheet/backend mismatch, not a product finding.
- The seed printed `5 content categories` and the rules loader printed `6 content categories`. Both are quoted exactly as printed; this record does not explain the difference.
- PowerShell refused `npm run lint` because running scripts is disabled; `npm run lint` worked. SWC could not use its default cache path for the first test run; setting `SWC_NATIVE_BINDING_CACHE` to a temporary user-owned folder fixed the environment issue.
- `Invoke-WebRequest` did not pass the `Cookie` header in this shell setup (the API answered 401). `curl.exe -H "Cookie: dcc_sid=..."` sent it correctly. No 401 from this shell issue was treated as a product finding.
- Nothing else was unclear in setup.

## What I did not manage to test and why

- **T2 detail routes** for accounts, companies, users and publications do not exist, so their scoped lists were checked instead. The reverse publication case is unavailable because the equipment practice company has no publication.
- The SQL-like search string was not sent to the API in this pass.
- **T15 item 14:** the time-zone change was tried at 9:00 AM rather than near midnight; record the result above and repeat near midnight if needed.
- **T15 item 15:** the connection error appeared during the network interruption, but the saved data was not checked after reconnect, so atomic-save behavior is unconfirmed.
- **T15 item 16:** the 30-minute idle-form check was not run.
- **T15 item 17:** concurrent editing was not tested because choosing Edit opened a blank “New post” instead of the existing post. No two-browser saves were made.
- **T15 item 18:** direct-address attempts for all UAT “must not” actions were not run.
- **Double publish follow-up:** the concurrent calls returned one 201 and one 409; I did not separately query `GET /api/publications` or the audit trail for this new row. The passing automated publish-concurrency tests cover the single-effect behavior.
- **Sensitive actions / "sign in again":** retried on 2026-12-02, but no old-ticket or fresh-ticket API calls ran because local ticket generation failed (`node v26.13.1`, `uv_os_get_passwd returned ENOMEM`). The API health check was OK. Use the setup guide's Node.js 22, then run the 16-minute expiry and seven old-ticket / seven fresh-ticket calls. The real SSO reauthentication step also needs Dawit.
- **Part C:** all 15 implementation rules were reviewed against code, docs and tests. Existing automatic tests covered every checklist rule, so no test was missing and none was added.

## The one thing that worried me most

- The sensitive-action old-ticket and fresh-ticket API calls remain untested because local practice-ticket generation failed under the active Node version. This leaves the recent-authentication behavior unverified in this manual pass.
