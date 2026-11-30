# Network actions through the engine: proof record, 2026-11-29

**What was proven, on the owner's PC, against the real engine (our fork, image `dcc-postiz:actions-1`) and the practice network (not a real network):**

| Check                                                                                                                                    | Result                                        |
| ---------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| The fork image builds from `Dockerfile.dev` (this is the fork's type-check; it found a missing import on the first attempt, fixed)       | pass                                          |
| The fork's specs for every action class and the developer-app report, run inside the image                                               | 15 of 15                                      |
| `GET /providers` and `GET /capabilities` against the running engine                                                                      | answered with the expected lists (names only) |
| `scripts/verify/practice-network-e2e.mjs` through the dev DCC (7916) as the persona users                                                | **21 of 21**                                  |
| of which new: the engine page lists 12 networks and what the engine reports for the connected channel                                    | pass                                          |
| hide a comment: DCC records `done`, the comment is hidden on the network                                                                 | pass                                          |
| delete a comment: refused for the writer (403) and without a reason (400), done for the Digital Marketing Manager, gone from the network | pass                                          |
| block a person: DCC records `done`, the name is on the network's blocked list                                                            | pass                                          |
| take a published post down: DCC status `removed`, the post is gone from the network, the record stays                                    | pass                                          |

**Found while proving, fixed:** the first database rule for a network name rejected the one-letter name `x` (found by migrating the development database, fixed in the unmerged migration, regression test added); the engine settings file lost a line break when a value was appended (repaired at once).

**Not proven, and why:** nothing here touched a real network: that needs each network's developer app (GitHub issues 37, 38, 39, 41, 42). The network-specific request shapes are checked by the fork's specs against the networks' documented API, not against the networks.
