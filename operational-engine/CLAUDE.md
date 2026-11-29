# operational-engine: the customised Postiz (read the root `CLAUDE.md` first; it is binding)

- **Woluman's** area. The engine is our own code in its own repository, `DawitBK/postiz-app`, cloned at `operational-engine/postiz-app/` (git-ignored here) exactly as GMS and DMS are repositories of their own inside the company repository. It has its own CI, code owners, PR template and rules (its `CLAUDE.md`). **Its source is never committed to the DCC repo**: the pin `ENGINE-PIN` says which commit DCC is tested against. `node scripts/engine/engine-repo.mjs status|clone|sync|push|pin|image` keeps the clone and the remote in step; push work branches only, merge by pull request, and pin after a merge.
- This folder holds only notes, the pinned version (`VERSION`), environment templates and deployment instructions. Never put real keys, tokens or passwords here.
- Postiz runs on WSL2 Ubuntu with Docker, away from the DCC processes. DCC is the authority on approvals: the Postiz API key lives only on the DCC server, no end users get Postiz accounts, registration is off.
- Do not add infrastructure beyond what Postiz itself needs. Deployments are manual and approved by Dawit.
