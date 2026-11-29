# Role guides: what you do in DCC, and what it will refuse

Quick reference for each role. Everything here is how the system behaves today (it is tested). The exact buttons and
screenshots are added per screen when the screens are final.

## Everyone

**What DCC is for.** The Group's official social media accounts are registered here, every post is approved by the right person
before it goes out, and every action is on record.

**Signing in.** DCC has no password of its own. You sign in with your Kerchanshe account, then type the 6-digit code from the
authenticator app on your phone. Set the app up once, before your first sign-in, in the SSO portal under Security. No app, no
sign-in: this is on purpose.

**"For your security, sign in again to do this."** A few actions (giving or removing a role, lifting a publishing freeze,
exporting the audit trail) need a sign-in from the last 15 minutes. Sign in again and repeat the action. Nothing is wrong.

**Your session ends** after 30 minutes without use and after 8 hours in any case. Save your draft before a long break.

**You only see your own company** (or the whole Group, if your role is at Group level). A record of another company says "not
found", even if someone sends you its address.

**Everything is recorded:** who signed in, who wrote, approved, published, froze, changed a role, and when.

**When something is refused,** the message says why and shows a request id. Give that id to whoever helps you.

**Finding your way (screens added on 2026-11-25).**

- **My work** is the page to start from: it lists what waits for you, in the role you are working as, and every line opens the place where you do it.
- **Notifications** (the bell at the top) is your own list: posts that need you, decisions on your posts, freezes, incidents and messages assigned to you. Open one to go to the thing it is about; mark it as read when done.
- **Search**: press **Ctrl K** anywhere, type a few letters, and jump to a screen, a company or an account.
- **Tables** have a search box, filters, sorting, a choice of columns, paging and an export to CSV. A row opens on its own page; the Back button returns you to the same list.
- **Roles and permissions** shows what every role may do; **My profile and access** shows your own roles and lets you choose one to work as; **Publishing engine** shows what is behind DCC and which accounts are connected; **Help and guides** explains the common jobs step by step for your role.
- On a phone the menu opens and closes with its button, and a wide table scrolls by itself.

**Lost phone or new phone:** your SSO administrator resets the authenticator. DCC has nothing to reset.

## Content creators and marketing managers

| You do                                                   | Good to know                                                                                                                                                                                                             |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Write a post and choose the accounts it is for           | The accounts are part of what gets approved. A post is published only to the accounts chosen here                                                                                                                        |
| Edit it                                                  | Every edit makes a new version. Old versions are kept and can be read, never changed                                                                                                                                     |
| Send it for approval                                     | The people who can review it are notified. You get a notification when it is approved or rejected                                                                                                                        |
| Fix it after a comment or a rejection, and send it again | The new version needs a new approval                                                                                                                                                                                     |
| Give one account its **own wording**                     | Under the text, each chosen account has "Own text for this account" (a shorter text for X, for example). It is part of what gets approved. Clear it and the account gets the main text again                             |
| Fill in what a network asks for                          | Choosing an account shows its settings: a YouTube title, who may see a TikTok, the board of a Pinterest pin, the channel of a Discord message. A setting the network requires must be filled in before you send the post |
| Read the preview of each account                         | One tab per account shows how the post would look there and counts the characters against that network's limit. A red mark on the tab means that network would refuse the post as it is                                  |

**DCC will refuse:**

- **Approving, rejecting or commenting on your own words.** If you wrote **any** version of a post, even a one-line fix, you
  cannot decide on it. A marketing manager who wants to stay the approver asks for the change in a comment and lets the
  creator make it.
- Sending a post that is already waiting for a decision.
- Publishing, if you are a content creator. Marketing managers can publish approved posts.
- Editing an approved post and publishing it as it is: after an edit it is a draft again.
- **Sending a post that a network would refuse.** You can write a draft that is too long or has no picture for Instagram, but "Send for approval" tells you, account by account, what the network refuses (text too long, a picture or video needed, too many pictures, a setting missing). Fix it in the composer; it saves a new version. This is on purpose: a post is never approved and then refused by the network.

## Content reviewers

You read submitted posts and **comment** ("please change the date"). You do not approve or reject, and you do not publish.
Your comment is kept with the post's history and the creator sees it.

## Approvers

Company executives, marketing managers (for posts they did not write) and Group marketing.

| You do                                  | Good to know                                                                                  |
| --------------------------------------- | --------------------------------------------------------------------------------------------- |
| Open the queue of posts waiting         | Group marketing sees every company's queue; company roles see their own                       |
| Read the exact version and its accounts | You approve **this version for these accounts**. Your name and the time are recorded with it  |
| Approve, or reject with a comment       | One decision ends the request. A rejected post comes back as a new version with a new request |

**DCC will refuse:** deciding on a post you wrote any version of; deciding twice on the same request.

**What your approval means.** If the text is edited after you approved, your approval no longer applies and nothing is
published until someone approves the new version.

## Publishers

Publishers, company executives and marketing managers.

| You do                                          | Good to know                                                                    |
| ----------------------------------------------- | ------------------------------------------------------------------------------- |
| Publish an approved post to one of its accounts | The post then says "published", and the record shows who asked and who approved |
| Press publish twice by mistake                  | Nothing bad: it is sent once                                                    |

**DCC will refuse:** a post that is not approved; a version that is not the latest; an account the post was not approved for;
an account that is archived or disconnected; anything while publishing is **frozen** for the company or that account.

**Taking a post down.** A published post can be removed with a written reason by the roles its category allows (the Digital Marketing Manager by default): DCC asks the network to delete it through the engine and records who, when and why; the record stays. **Some networks offer no way to delete a post from outside** (Instagram, TikTok). DCC then says so, with the network's own reason: take the post down in the network's own app, come back, and press "I took it down in the network myself". It is recorded as done by hand, and the audit trail says so.

**If it says the outcome is not known** (the publishing engine did not answer): **do not try again and do not post it by hand.**
The post may already be out. Look at the account, then tell your administrator; the record keeps the attempt until it is
settled.

## Moderating comments (Content Writer and Digital Marketing Manager)

In the inbox, under a comment: **hide** (Content Writer and Digital Marketing Manager; a reason is optional), **delete** and **block** the person (Digital Marketing Manager only; a written reason is required because they cannot be undone). Each one is recorded and audited. What happens next depends on the network, and DCC tells you in words:

- **Done**: the network did it.
- **The network offers no way** (for example X cannot delete someone else's reply, LinkedIn cannot hide a comment, TikTok offers none of it): nothing was changed; the note is the network's own reason and says where to do it by hand. The attempt stays on record.
- **Recorded only**: the engine cannot moderate at all yet; do it in the network's own inbox.
- **Failed**: the network refused or did not answer; nothing was changed; try again or do it in the network.

Comments and messages of Threads, Bluesky, Mastodon, Telegram, Pinterest and Discord are not read by DCC yet: those networks are answered in the network itself.

## Company and Group administrators

| You do                                                                                  | Good to know                                                                                                                                                                                                                                                                                                                                                        |
| --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Register each social account: platform, name, link, owner, backup administrator, status | Every account needs an owner **and** a backup administrator. The registry-gaps report lists the ones that lack either                                                                                                                                                                                                                                               |
| Give a new person their first role: type their **email**                                | They must have signed in to DCC once first (they see "no role yet"). Until they have a role they are not in your people list, so you cannot pick them: you type the address                                                                                                                                                                                         |
| Give a person a role, and remove it                                                     | Asks for a recent sign-in. The person has the role at their next click                                                                                                                                                                                                                                                                                              |
| Open **Publishing engine** to see every network                                         | For each of the twelve networks: whether its developer app is set up ("Ready to connect"; "Developer app needed" lists what is still to be set in the engine), how many channels are connected, how many of your accounts are linked, and what DCC can do for it. Connecting a network is done in the engine by an engine administrator; then link the account here |
| Freeze publishing for the company or one account                                        | Instant, no extra sign-in: it is the emergency brake. Everyone who publishes is notified                                                                                                                                                                                                                                                                            |
| Lift the freeze                                                                         | Asks for a recent sign-in                                                                                                                                                                                                                                                                                                                                           |
| Group administrators also: create companies and brands, give Group-level roles          |                                                                                                                                                                                                                                                                                                                                                                     |

**DCC will refuse:** giving yourself a role; a company administrator giving a Group-level role or any role in another company;
administrators creating, approving or publishing content (you oversee; you do not publish).

**The freeze stops publishing through DCC.** It does not stop someone who has the account's own password from posting on the
network directly. That is why account passwords are held by the owner and the backup administrator only, with two-factor
sign-in on the network itself.

**Never put an account password or recovery code into DCC,** a note field, a chat or an email. DCC connects to accounts through
each network's official authorisation and never needs the password.

## Group CTO, security administrators and auditors

**Added 2026-11-25:** the Group CTO and the security administrator can sign a person out of DCC everywhere (on the person's page in Access governance, "Sign this person out everywhere"). It asks for a recent sign-in, closes every open session of that person at once, and is on the audit trail. The person keeps their roles and can sign in again through the SSO: to remove access for good, remove the roles or disable the person in the SSO.

| You do                                                     | Good to know                                                 |
| ---------------------------------------------------------- | ------------------------------------------------------------ |
| Search the audit trail by action, company, person and time | Auditors see their own scope and change nothing anywhere     |
| Export it                                                  | Asks for a recent sign-in, and the export itself is recorded |
| Verify the audit chain                                     | "ok" means no record was edited or removed in place          |
| Open, follow and resolve incidents (CTO and security)      | People who read incidents are notified when one is opened    |
| Freeze and lift a freeze (CTO and security)                |                                                              |

**What the audit trail proves, in honest words.** Records cannot be edited or deleted through DCC, and the chain shows any
change made in place. A daily checkpoint kept outside the database shows even a complete rewrite by someone with full database
access. It is **tamper-evident**; do not call it tamper-proof.

**A checkpoint mismatch or a broken chain is a security incident.** Do not restore, do not "repair": keep everything as it is
and call the architect and the Group CTO.
