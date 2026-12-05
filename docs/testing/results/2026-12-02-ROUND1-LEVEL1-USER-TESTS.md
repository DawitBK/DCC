# Record: Round 1 Level 1 — User Tests

## T0 — Does it start at all?

### T0.1 Health address

**Steps to run**

1. Open `http://localhost:7716/api/health/live` in the browser.

**Expected (from the guide)**

```json
{ "status": "ok" }
```

**What I saw:** `{"status":"ok"}`

**Result:** `Pass`

### T0.2 Sign-in page

**Steps to run**

1. Open `http://localhost:7717`.
2. Do **not** press the sign-in button on your laptop.

**Expected (from the guide)**

The page shows "Digital Communications Control Center" and a sign-in button.

**What I saw:** As expected — the page showed "Digital Communications Control Center" and a sign-in button.

**Result:** `Pass`

### T0.3 Name and role after adding the ticket

**Steps to run**

1. Make a local ticket, for example `npm run dev:session -- groupadmin-check@example.test group_admin`.
2. In the browser: **F12 > Application/Storage > Cookies**, add cookie `dcc_sid`, Path `/`, value = the long ticket line.
3. Reload with **F5**.

**Expected (from the guide)**

You see your name, your role top right and a menu on the left.

**What I saw**: Name, role and menu are shown, as expected for the ticket used.

**Result:** `Pass`

### T0.4 Menu counts per role

**Steps to run**

1. For each role you try, make a fresh ticket and put it in the browser cookie `dcc_sid`. Reload.
2. Count the entries in the left menu.
3. Compare with the expected number below.
4. Type the address of at least one screen that is **not** in that role's menu. It must say in words that the role may not open it. If it shows data, that is a finding.
5. Use the company slug `kerchanshe-coffee` for company roles.

**Expected (from the guide)**

| Role                        | Expected entries | Must be absent from its menu                                                                                                                           | Count I saw    | Absent screens I checked                                | Result |
| --------------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------- | ------------------------------------------------------- | ------ |
| `group_admin`               | **16**           | Create content, Approvals, Unified inbox, Security center, Activity audit                                                                              | matched the 16 | typed the listed must-be-absent addresses; each refused | `Pass` |
| `group_cto`                 | 17               | Create content, Approvals, Unified inbox, Approval rules                                                                                               | matched the 17 | typed the listed must-be-absent addresses; each refused | `Pass` |
| `security_admin`            | 17               | Create content, Approvals, Unified inbox, Approval rules                                                                                               | matched the 17 | typed the listed must-be-absent addresses; each refused | `Pass` |
| `group_marketing`           | 16               | Create content, Publishing, Approval rules, Security center, Activity audit                                                                            | matched the 16 | typed the listed must-be-absent addresses; each refused | `Pass` |
| `auditor`                   | 11               | Create content, Content library, Approvals, Content calendar, Publishing, Unified inbox, Access governance, Approval rules, Incidents, Security center | matched the 11 | typed the listed must-be-absent addresses; each refused | `Pass` |
| `company_admin`             | 17               | Create content, Approvals, Security center, Activity audit                                                                                             | matched the 17 | typed the listed must-be-absent addresses; each refused | `Pass` |
| `company_executive`         | 17               | Create content, Approval rules, Security center, Activity audit                                                                                        | matched the 17 | typed the listed must-be-absent addresses; each refused | `Pass` |
| `company_marketing_manager` | 18               | Approval rules, Security center, Activity audit                                                                                                        | matched the 18 | typed the listed must-be-absent addresses; each refused | `Pass` |
| `content_creator`           | **13**           | Approvals, Publishing, Analytics, Access governance, Approval rules, Incidents, Security center, Activity audit                                        | matched the 13 | typed the listed must-be-absent addresses; each refused | `Pass` |
| `content_reviewer`          | 12               | Create content, Publishing, Unified inbox, Analytics, Access governance, Approval rules, Incidents, Security center, Activity audit                    | matched the 12 | typed the listed must-be-absent addresses; each refused | `Pass` |
| `publisher`                 | 13               | Create content, Approvals, Analytics, Access governance, Approval rules, Incidents, Security center, Activity audit                                    | matched the 13 | typed the listed must-be-absent addresses; each refused | `Pass` |

**Setup wording mismatch to note:** the guide says `/approval-rules`; the current frontend route is `/approval-policies`. Use `/approval-policies`.

### T0.5 Ctrl K search

**Steps to run**

1. Press **Ctrl K**.
2. Type `inbox`.
3. Press **Enter**.

**Expected (from the guide)**

A search box opens and you land on the inbox if the role has it.

**What I saw:** As expected — the search box opened and Enter landed on the inbox for a role that has it.

**Result:** `Pass`

---

## T3 — The life of one post

### T3.A Creator - Browser 1

| #   | Step                                                                               | Expected (from the guide)                              | What I saw                                                                                                                                                                     |
| --- | ---------------------------------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | Sign in as `content_creator` in `kerchanshe-coffee`                                | Name and role shown                                    | As expected                                                                                                                                                                    |
| 2   | Open **Create content**                                                            | Screen opens                                           | As expected                                                                                                                                                                    |
| 3   | Write a post of three lines                                                        | Text accepted                                          | As expected                                                                                                                                                                    |
| 4   | Choose one practice account                                                        | Account accepted                                       | As expected                                                                                                                                                                    |
| 5   | Look at the preview for Facebook, Instagram, LinkedIn, TikTok                      | A preview for each network                             | As expected — a preview for each network                                                                                                                                       |
| 6   | Type a very long text                                                              | The preview warns about that network's character limit | As expected — the preview warned about the limit                                                                                                                               |
| 7   | Add a JPEG or PNG picture of a few MB                                              | A small thumbnail appears                              | As expected                                                                                                                                                                    |
| 8   | Try a `.exe`, a `.txt` renamed to `.jpg`, and a huge file                          | Each refused with a sentence you understand            | As expected — each of the three was refused with a clear sentence                                                                                                              |
| 9   | Choose the content kind/category (Routine, Ads and offers, Campaign, Crisis, etc.) | Saved on the draft                                     | As expected                                                                                                                                                                    |
| 10  | Press **Save draft**                                                               | Draft state shown                                      | As expected                                                                                                                                                                    |
| 11  | Close, open **Content library**                                                    | Draft is listed                                        | As expected                                                                                                                                                                    |
| 12  | Open the draft                                                                     | Text, picture and account still there                  | As expected                                                                                                                                                                    |
| 13  | Add one word and save                                                              | Saved                                                  | Failed when editing through the post page's **Edit in the composer** button: the composer opened blank ("New post") and saving made a new post, not a new version (finding 1). |
| 14  | Open **Versions** tab                                                              | Two versions, with who and when                        | No version update was available, since editing creates a new post.                                                                                                             |
| 15  | Open every tab: Overview, Versions, Approval, Publications, Activity               | All open without error                                 | As expected                                                                                                                                                                    |
| 16  | Press **Submit for review**                                                        | State becomes **In review**                            | State becomes in review if all the checks character limit , and required media are satisfied                                                                                   |
| 17  | Try to approve your own post                                                       | Control disabled, a direct call refused                | As expected — no working approve control for the writer                                                                                                                        |

### T3.B Reviewer — Browser 2

| #   | Step                                         | Expected                    | What I saw                                                                                       |
| --- | -------------------------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------ |
| 18  | Sign in as `content_reviewer`                | Name and role shown         | As expected                                                                                      |
| 19  | Open **My work**                             | Post is listed              | As expected                                                                                      |
| 20  | Open it and comment `please change the date` | Comment saved               | As expected                                                                                      |
| 21  | Try an empty comment                         | Refused                     | As expected — refused with a clear sentence                                                      |
| 22  | As creator, check bell/notifications         | Creator gets a notification | **Fail** — no notification reached the creator after the reviewer saved the comment (finding 3). |
| 23  | Try to approve as reviewer                   | Refused                     | As expected — refused                                                                            |

### T3.C Creator Again — Browser 1

| #   | Step                  | Expected                     | What I saw                                                                                                        |
| --- | --------------------- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| 24  | Read the comment      | Comment visible              | As expected                                                                                                       |
| 25  | Edit the post         | This creates **version 3**   | **Fail** — see finding 1: the Edit button opened a blank "New post" and saving created a new post, not version 3. |
| 26  | Send for review again | New request, state In review | **Fail** — see finding 1: the Edit button opened a blank "New post" and saving created a new post, not version    |

### T3.D Manager — Browser 3 or swapped ticket

| #   | Step                                                                                                           | Expected                                           | What I saw                     |
| --- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | ------------------------------ |
| 27  | Sign in as `company_marketing_manager`                                                                         | Role shown                                         | As expected                    |
| 28  | Open **Approvals**                                                                                             | Post listed                                        | As expected                    |
| 29  | Read time limit and clock                                                                                      | Hours left shown                                   | As expected — hours left shown |
| 30  | Approve; confirmation dialog appears                                                                           | Dialog shown                                       | As expected                    |
| 31  | If two approvers needed: first approval stays "waiting for another approval"; second different person approves | State changes only after second different approver | As expected                    |
| 32  | Confirm nobody who wrote any version can approve/review/reject                                                 | Refused                                            | As expected — refused          |

### T3.E Publisher — Browser 3 or swapped ticket

| #   | Step                                                                             | Expected                                                                            | What I saw                                                          |
| --- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| 34  | Sign in as `publisher`                                                           | Role shown                                                                          | As expected                                                         |
| 35  | Open **Publishing**                                                              | Screen opens                                                                        | As expected                                                         |
| 36  | Publish the approved post now                                                    | State **Published**; record shows who asked, who approved, which version, engine id | As expected — state Published and the record showed all five values |
| 37  | Try to publish a draft, a rejected post, and a post approved for another account | Each refused                                                                        | As expected — each of the three was refused                         |
| 38  | Schedule another approved post for 10 minutes later                              | Appears on **Content calendar**                                                     | As expected                                                         |
| 39  | Press **Cancel the scheduled post**                                              | State cancelled; gone from scheduled                                                | As expected                                                         |
| 40  | Use **Check with the engine** on the published post                              | State agrees with engine                                                            | **Not Tested**                                                      |
| 41  | As manager, reject a post with a written reason; creator notified                | New request starts                                                                  | As expected                                                         |

---

## T12 - Dashboard, My work, Notifications, Analytics

The tester reported these checks passed on 2026-12-01. This sheet does not record the exact roles or counts used, or detailed observations.

| Check         | Steps to run                                                                                                                                                             | Expected                                                                                                                                                                                         | What I saw (reported)                                                 | Result |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- | ------ |
| Dashboard     | As each role, open **Dashboard**. For every tile shown, open it and count the rows in the list behind it.                                                                | Each role sees only its allowed tiles. The number on each tile matches the rows in the list it opens.                                                                                            | Tester reported this passed; specific observations were not recorded. | Pass   |
| My work       | As each role, open **My work** and check what is waiting. If it is empty, check the empty message. Then send a post for review and check whose **My work** list changes. | It shows work waiting for that role. When empty, it says "Nothing is waiting for you right now". Sending a post for review changes the right person's list, not anyone else's.                   | Tester reported this passed; specific observations were not recorded. | Pass   |
| Notifications | Open **Notifications**. Filter by state, kind and company; search; mark one notification read; press **Mark all as read** and reload; then open a notification.          | Filters and search show matching notifications. The selected notification is marked read. The bell count drops to 0 and stays there after reload. Opening one takes you to the item it is about. | Tester reported this passed; specific observations were not recorded. | Pass   |
| Analytics     | As a role with `report.read`, open **Analytics** and check the labels and figures for each network, including a network with no data.                                    | Each network has its own labels and figures; figures are never added together. "No data" is shown as no data, not as zero.                                                                       | Tester reported this passed; specific observations were not recorded. | Pass   |

---

## T13 - Every screen: how it behaves

Tester reported these checks tested and passed on 2026-12-01. Exact per-screen notes were not captured in this sheet; add them if you still have them.

| #   | Check              | Steps to run                                                                                                                                            | Expected                                                                                                                                                           | What I saw (reported)                  | Result |
| --- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------- | ------ |
| 1   | Tables             | On a table: search, filter, sort by clicking a heading twice, hide/show a column, go to next page, **Export CSV** and open it. Click a row. Press Back. | CSV matches what is on screen. Row opens its own /<screen>/<id> page. Back returns to the same search. Reload on ?tab= opens the same tab.                         | Tested by tester; behaved as expected. | Pass   |
| 2   | Empty / fail       | A screen with no data. Stop the backend and reload; start it again and reload.                                                                          | No-data screen says so in words. With backend stopped, page says something went wrong in words (request id where the server answered), not a white page. Recovers. | Tested by tester; behaved as expected. | Pass   |
| 3   | Phone width 360 px | F12, choose a phone or squeeze the window to 360 px. Open and close the menu.                                                                           | No sideways scroll. A wide table scrolls by itself. Menu opens and closes.                                                                                         | Tested by tester; behaved as expected. | Pass   |
| 4   | Dark / light       | Switch to dark theme, read every screen you test, switch back to light.                                                                                 | Text readable on every screen; nothing white-on-white or invisible in either theme.                                                                                | Tested by tester; behaved as expected. | Pass   |
| 5   | Keyboard only      | Put the mouse away. Tab through the screen, open/close dialogs with Esc, try **Ctrl K**.                                                                | Visible focus outline at all times. Every button reachable. No trap. Ctrl K works.                                                                                 | Tested by tester; behaved as expected. | Pass   |
| 6   | Zoom 200%          | Set browser zoom to 200%.                                                                                                                               | Nothing cut off.                                                                                                                                                   | Tested by tester; behaved as expected. | Pass   |
| 7   | Screen reader      | NVDA on Windows (free): read a table, a dialog and a few buttons.                                                                                       | Buttons say what they do, not "button 4". Tables have headings. Dialogs announce themselves.                                                                       | Tested by tester; behaved as expected. | Pass   |
| 8   | Browsers           | Repeat at least T3 in Chrome, Edge, Firefox and Safari or a phone.                                                                                      | Same result in each, or a finding for the difference.                                                                                                              | Tested by tester; behaved as expected. | Pass   |
| 9   | Words              | Read every sentence as if you have never seen DCC. Note codes, technical words, and sentences that blame the user.                                      | Every sentence understandable to a marketing person. No confusing words reported.                                                                                  | Tested by tester; no confusing words.  | Pass   |

### Measured again on 2026-12-06 (Dawit's session)

Her lines above for T13 are the tester's word, kept as written. These rows were measured again in a real browser (Chrome) on the owner's mirror with real data, as the platform owner, on all 20 screens (Dashboard, Notifications, Create content, Content, Approvals, Inbox, Publishing, Calendar, Analytics, Social accounts, Companies, Engine, Governance, Roles, Approval policies, Incidents, Audit, Security, Profile, Help), changing nothing:

| #       | Check                                                             | Measured                                                                                                                                                                                                                                                     | Result                           |
| ------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------- |
| 1       | Tables: CSV matches the screen                                    | With nothing typed the Content export held 39 rows = the 39 on screen; after typing a word 19 rows and the screen said "19 of 39 match"; after a word nothing matches 0 rows. Search, filter, sort, column chooser and paging were not each re-clicked here. | Pass for the CSV rule            |
| 3       | Phone width 360 px                                                | No sideways scroll (page width equals window width) on every one of the 20 screens. The menu was not opened and closed here.                                                                                                                                 | Pass for the scroll rule         |
| 4       | Dark / light                                                      | Every text element sampled (50 to 1,359 per screen) has a contrast ratio of 3 or more against its real background in both themes: 0 below on every screen. This is the floor for large text; the 4.5 limit for small text was not measured.                  | Pass at 3:1, not proven at 4.5:1 |
| 5       | Keyboard only                                                     | The first Tab shows a visible focus outline on every screen; Ctrl K opens the search dialog and Esc closes it on every screen. A full tab-through of each screen (no trap) was not done.                                                                     | Pass for focus, Ctrl K, Esc      |
| 6       | Zoom 200%                                                         | A 640 px wide window (what 200% of a 1280 px screen gives) has no sideways scroll on every screen. Cut-off text inside a box was not measured.                                                                                                               | Pass for the scroll rule         |
| 2, 7, 8 | Empty/failed backend, NVDA screen reader, Firefox / Edge / Safari | Not measured: the mirror's backend cannot be stopped for a test, no screen reader and no other browser were used.                                                                                                                                            | Still the tester's word only     |

No page error was raised on any of the 20 screens. The T12 rows (Dashboard, My work, Notifications, Analytics) are also still the tester's word: the figures on the tiles were not counted against the lists here.

### T13.9 - confusing words found

| Role | Screen | Exact confusing words | Severity (Low/Medium) | Finding number |
| ---- | ------ | --------------------- | --------------------- | -------------- |
| -    | -      | -                     | -                     | -              |

---

## T16 — The 30-minute whole story

Do the nine steps of "One scenario for everyone together" at the end of `docs/testing/UAT-SCRIPTS.md`, with nine different people if possible, without help.

| #   | Step                                                                               | Expected               | What I saw                                                                                                                                                                                                  |
| --- | ---------------------------------------------------------------------------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Creator of company A drafts a post and submits it                                  | Done                   | **Pass.** The creator `creator` drafted and submitted post.                                                                                                                                                 |
| 2   | Reviewer comments `change the date`                                                | Done                   | **Pass.** The reviewer left the requested comment for the submitted post.                                                                                                                                   |
| 3   | Creator edits — new version — submits again                                        | Done                   | **Fail.** Choosing Edit opened a blank “New post” form; saving created a separate post instead of a new version of the original. The original post was not resubmitted as an edited version. See Finding 1. |
| 4   | Marketing manager approves; first try with creator's own account refused           | Refused, then approved | **Pass** The creator's approval attempt was refused with HTTP 403; response: `Cross-origin request refused.` Request ID `888a7d68-b568-4403-9339-ea7bb9e9836c`. .                                           |
| 5   | Publisher publishes; record shows who asked and who approved                       | Done                   | **Pass** The publication record showed who requested and approved it.                                                                                                                                       |
| 6   | Company administrator freezes company; publisher tries second approved post        | Refused                | **Pass** The publisher's attempt during the freeze was refused. Audit event records the freeze event #449 and #450 record two scheduled publications cancelled because of the freeze.                       |
| 7   | Company administrator lifts freeze, signing in again if asked; post goes out       | Done                   | **Pass.** Audit event #451 records the freeze being lifted and then posr goes out.                                                                                                                          |
| 8   | Group CTO opens audit trail; every step with right person and time; chain verifies | Done                   | **Pass** The Group CTO reviewed the audit trail and verified the chain. The supplied excerpt shows the listed events and timestamps.                                                                        |
| 9   | Administrator of company B looks for post by address: `not found`                  | Not found              | **Not tested** — not run.                                                                                                                                                                                   |

The visible audit events run from 10:13:29 to 10:40:50 (27 minutes, 21 seconds). **T16 steps 1, 2, and 4–8 passed according to the tester; step 3 failed and step 9 was not tested.**

---

## Findings from Level 1

Three findings from T3, reported by the tester from the browser run on 2026-11-30. Each block can be copied as it stands.

### Finding 1 — "Edit in the composer" opens a blank post and saving makes a new post instead of a new version

```text
Title: Edit in the composer opens a blank "New post" and saving creates a new post instead of a new version
Screen / address: post page /content/<post id> → button "Edit in the composer" → /create-content?item=<post id>&companyId=<company id>
Role (and company): content_creator, kerchanshe-coffee
Browser and size:  Edge Version 158.0.4370.45, Chrome Version 158.0.8127.37
Steps:
  1. Sign in as content_creator in kerchanshe-coffee and open Content library.
  2. Open an existing draft, so its post page is shown.
  3. Press "Edit in the composer" at the top right of the post page.
  4. The composer opens as "New post": the text box is empty, no account is chosen, and no version number is shown.
  5. Type the text again, choose one practice account, press "Save draft".
  6. Open Content library: there is now an extra post. Open the original post and its Versions tab: it still has only the version it had before.
What I expected: the composer opens this post for editing, and saving adds version 2 (or 3) to the same post, keeping the earlier version (TEAM-TEST-GUIDE.md T3 step 4 and step 7).
What I saw: a blank create form; saving created a second post and the original post's version history did not change.
Severity (Critical / High / Medium / Low): High — a role cannot do what it must (edit a post in place), and the version history is lost because a duplicate post is made instead.
Test number: T3 step 13, T3 step 14, T3 step 25 (sheet T3.A 13–14, T3.C 25)
```

### Finding 2 — "Submit for review" refuses posts with over-limit text or missing required media

```text
Title: Submit for review refuses posts with over-limit text or missing required media; an over-limit post is saved as a draft first
Screen / address: Create content /create-content, right-hand network cards and "Submit for review"
Role (and company): content_creator, kerchanshe-coffee
Browser and size: Edge Version 158.0.4370.45, Chrome Version 158.0.8127.37
Steps:
  1. Sign in as content_creator and open Create content.
  2. Write a post, choose one practice account.
  3. For the text-limit case, type text longer than that network's limit (for example over 280 characters for X). The network card says "1 to fix — To fix before it can be sent for review: The text is N characters too long for <network>."
  4. Press "Submit for review".
  5. The over-limit post is stored as a draft (a new version if the post already existed) and the submit is refused.
  6. Also try to submit content for a selected account/post type that requires media without uploading the required media. The submit is refused.

What I expected: the screen should clearly identify both problems before submission. While the composer already lists a problem for a chosen network, "Submit for review" should be disabled with the reason on it, or the refusal should come before anything is saved.
What I saw: over-limit text is refused after the draft is stored, so a person may think the post was sent. Missing required media also causes submission to be refused; which also saves the content as a draft.

Severity (Critical / High / Medium / Low): Medium — the refusal is correct, but the outcome is unclear and the post is stored as a side effect of asking to submit.
Test number: T3 step 6, T3 step 16
```

### Finding 3 — a reviewer's comment sends no notification to the creator

```text
Title: A reviewer's comment on a post sends no notification to the creator
Screen / address: post page → Approval tab, "Comment" (POST /api/approval-requests/<request id>/review); the creator's bell and Notifications screen
Role (and company): content_reviewer writes the comment; content_creator sees nothing; kerchanshe-coffee
Browser and size:Edge Version 158.0.4370.45, Chrome Version 158.0.8127.37
Steps:
  1. Sign in as content_creator in kerchanshe-coffee and submit a post for review.
  2. In another browser sign in as content_reviewer, open My work, open that post, write "please change the date" and save the comment.
  3. As the creator, open the bell (press F5 first, in case the 60-second refresh has not run yet) and open Notifications.
  4. No notification about the comment appears; the count stays at none unread.
What I expected: TEAM-TEST-GUIDE.md T3 step 6 says the creator gets a notification when the reviewer comments, and the bell shows it.
What I saw: nothing arrived for the creator. The comment is on the post's Approval tab, so the only way to find out is to open the post. The cause is in the code, not the browser: a comment writes an audit event and a decision row and nothing else, and only a final approve or reject notifies the writer. There is no "content.reviewed" event type to send.

Severity (Critical / High / Medium / Low): Medium — work comes back to the creator silently, so a post can sit unchanged until someone notices. Nothing is lost and the review itself still works, so not High.
Test number: T3 step 6 (sheet T3.B 20–22)
```
