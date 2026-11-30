# The Group's companies and their accounts: how to set each one up

**Written 2026-12-01.** What is known about each company's social accounts, the order to connect them, and what is missing before an account can be connected. The how-to for each network is in [../engine/guides/README.md](../engine/guides/README.md). The checklist for a whole company is [COMPANY-ONBOARDING-CHECKLIST.md](COMPANY-ONBOARDING-CHECKLIST.md).

**What this page does not hold, and why:** the account-by-account list of 40 links (Round 2, sheet A) is in the file `private/round2-accounts.csv` and the questionnaire workbooks. **They are not on the PC this page was written on**, so the table in section 3 names what is known from the written records and leaves the links to be filled from that file. Where to put the file and what happens next is in [../project/HAND-CARRY-LIST.md](../project/HAND-CARRY-LIST.md), item 4. No password, recovery code or private phone number belongs on this page or in this repository, ever.

## 1. The 13 companies (already created in DCC on the live server, 2026-11-30)

Each has one brand. Names as loaded (public business names only):

Kerchanshe Group, Kerchanshe Coffee, Buna Pen, Buna Plate, Buna Qela Charity Association, Oro Meat, Gibe Agro Industry, AMAM Construction, Kerchanshe Equipment, Kerchanshe Auto (Geely), U Luxury Hotel, Kerchanshe Tractor, Buna Pulse.

(The development database and the mirror hold the sample companies from the demo seed; the live server holds only these 13. Accounts are **not** loaded on the live server: every account needs an owner who has already signed in to DCC, and the sheet has gaps, see section 4.)

## 2. The order (the team's own answer, Round 2 F-01 to F-04)

| Wave | Companies                                                             | Accounts | Networks first                                                                           |
| ---- | --------------------------------------------------------------------- | -------: | ---------------------------------------------------------------------------------------- |
| 1    | Kerchanshe Group, Kerchanshe Coffee                                   |       11 | Facebook and Instagram, then LinkedIn, then YouTube, then the rest                       |
| 2    | Kerchanshe Auto, Buna Pulse, Kerchanshe Equipment, Kerchanshe Tractor |       12 | the same                                                                                 |
| 3    | Buna Pen, Buna Plate, Buna Qela, Oro Meat, AMAM Construction          | the rest | the same                                                                                 |
| held | Gibe Agro Industry, U Luxury Hotel                                    |        0 | no account listed; inactive; out of wave 3 until an account is confirmed (proposal F-03) |

For the **demo to management** the order is different, because of what each network lets an app do before its owner's review ([the table](../engine/guides/README.md)): **Bluesky** (a test account, done), then a **Facebook Page of a wave-1 company** (Kerchanshe Coffee or the Group), then **LinkedIn** and **YouTube** for the same company, then **X** (a small paid credit). Use a **small test Page** first if the real one is not ready.

## 3. Per company: what to do, network by network

Do the first four columns for **every** company; the links come from the private list. "Guide" is the page to follow.

| Network   | What the company needs before connecting                                                                                                    | Who connects                                     | Guide                                         |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ | --------------------------------------------- |
| Facebook  | The **Page's** address (not a personal profile), a person who is an **administrator of the Page**, that person given a role on the Meta app | The Page administrator, at the engine's computer | [facebook.md](../engine/guides/facebook.md)   |
| Instagram | A **professional** account **linked to that Page**                                                                                          | the same person                                  | [instagram.md](../engine/guides/instagram.md) |
| LinkedIn  | The **Company Page** and a person who administers it; LinkedIn's Community Management review for Pages                                      | The Page administrator                           | [linkedin.md](../engine/guides/linkedin.md)   |
| YouTube   | The channel (a Brand Account), its owner or manager                                                                                         | The channel owner                                | [youtube.md](../engine/guides/youtube.md)     |
| X         | The company's X account, a card for credits                                                                                                 | The account's login holder                       | [x.md](../engine/guides/x.md)                 |
| TikTok    | The company's TikTok account (private for the first tests)                                                                                  | later                                            | [tiktok.md](../engine/guides/tiktok.md)       |

For each account, register it in DCC (company, brand, network, name, link, **owner and backup administrator who are real people and not the platform owner**), link it to the engine channel, and tick it off in the onboarding checklist. The registry's gaps report will show every account that still lacks a backup administrator or an engine link: that is its job.

## 4. What is known to be missing or wrong (from the Round 2 answers)

- Every one of the 40 rows has "IT team (named person needed)" as backup administrator and **no corporate recovery phone**; the questions "does anyone share one login?" and the account owners' names are unanswered. All 40 accounts will appear on the registry gaps report until named people are given.
- **Seven Facebook addresses are numeric `profile.php?id=` addresses** marked official without saying whether they are Pages or personal profiles (Buna Pen, Buna Plate, Oro Meat, AMAM, Kerchanshe Auto, Kerchanshe Tractor, Buna Pulse). Only a **Page** can be connected; check each on Facebook first.
- The **LinkedIn addresses the team gave are administrator addresses** (`.../admin/page-posts/...`, they need a login), not the public company page address: use the public address in the registry.
- The **Oro Meat Instagram address belongs to the handle `gibe.agro`**, which is Gibe Agro Industry's: decide whose it is.
- The **Buna Plate LinkedIn address and the Buna Qela X account are unknown.**
- **Gibe Agro Industry and U Luxury Hotel have no account listed** (inactive): nothing to connect.
- The Group-level numbers (followers, posts per week, last post, date created) are filled for no account.
- The workbook says one named team member filled in all 40 rows on 2026-11-30: that is not an attestation (see the intake, section 6).

## 5. The trial accounts (the owner's own)

For the demo the owner uses **his own test accounts** (a Bluesky account, a test Facebook Page, a test LinkedIn Page, a test YouTube channel), registered under **Kerchanshe Coffee** or a company of their own in DCC, so no real company account is touched. A test account is registered exactly like a real one; when the demo is over, mark it inactive in the registry (do not delete: the audit trail keeps it). Record each trial account here (name, network, which company it sits under, who owns it, date), **without** any password or token:

| Network | Account (public name) | Company in DCC                               | Owner     | Connected on | Notes                                                                               |
| ------- | --------------------- | -------------------------------------------- | --------- | ------------ | ----------------------------------------------------------------------------------- |
| Bluesky | dawitbk.bsky.social   | Kerchanshe Coffee (on the owner's PC mirror) | the owner | 2026-11-30   | first real post, [record](../testing/results/2026-12-01-FIRST-REAL-POST-BLUESKY.md) |
