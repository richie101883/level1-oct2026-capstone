# Test plan — expected future outcomes

**Week 7 preparation only. Do not claim actual passes or implement features to complete this document.** Fill exact planned inputs and expected visible results for your three thematic records. Execution, real observations, and any eventual deployment checks belong to Week 8.

- Character/site: `Richie the Boat Fixer`
- Planned three titles: hull repair, Sail Patching, Motor Repair
- Execution status: **Not built / planned**. Actual observations will be recorded in Week 8.
- My one-match query and title/count: Sail/Search complete. Showing 1 of 3
- My multiple-match query and titles/count: Repair/Search complete. Showing 2 of 3
- My no-match query:  Welcome Richard, no matches found

## Planned form checks

Keep the required outcomes below and add your exact values/wording. A nickname is required; the title query is optional.

| Future action/input                                             | Required expected outcome                                                             | My exact planned input/result detail                                 |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Initial interactive page                                        | All three records/count 3, no personalized greeting                                   | Please enter a fictional nickname. Search skipped. Showing 3 of 3.  |
| Submit empty nickname with any query                            | Helpful feedback, greeting cleared, all three/count 3 restored, query search not run  | Please enter a fictional nickname. Search skipped. Showing 3 of 3.  |
| Submit spaces-only nickname                                     | Same invalid state; JavaScript trim/validation handles it                             | Please enter a fictional nickname.                                   |
| Submit valid nickname surrounded by spaces                      | Trimmed nickname in safe greeting; current query applied                              | Welcome, Richard! Search complete. Showing 3 of 3.                  |
| Valid nickname plus one-match query                             | Exactly my matching title/count 1                                                     | Welcome Rich, Search complete. Showing 1 of 3                       |
| Valid nickname plus multiple-match query                        | Exactly my matching titles/count                                                      | Welcome Rich, Search complete. Showing 2 of 3                       |
| Valid nickname plus no-match query after a match                | Old rows removed, count 0, recovery feedback; form remains usable                     | Welcome Richard, no matches found                                    |
| Valid nickname plus mixed-case/outer-space query                | Same matches as normalized query                                                      | Welcome Rich, Search complete. Showing 1 of 3                       |
| Valid nickname plus empty query after filtering                 | All three restored; new returned array                                                | Welcome Richard. Search complete. Showing 3 of 3                    |
| Valid nickname plus spaces-only query                           | Same all-three state                                                                  | Welcome Richard. Search complete. Showing 3 of 3                    |
| Valid then invalid nickname with a query that otherwise matches | Old greeting cleared, helpful feedback, all three restored, no query search           | Please enter a fictional nickname. Search skipped. Showing 3 of 3.  |
| Nickname `<b>Sky</b>` with a valid query                      | Literal characters in greeting, not interpreted HTML                                  | Welcome, <b></b>Sky! Search complete. Showing 1 of 3                |
| Repeat matching/no-match/empty-query submissions                | Current rows/count only; no stale/duplicate rows; source stays three                  | Please enter a fictional nickname. Search skipped. Showing 3 of 3.  |
| Press Enter in form                                             | Same submit behavior as native button, no reload/navigation                           | Please enter a fictional nickname. Search skipped. Showing 3 of 3.  |
| Search function called with supplied collection/query           | Explicit loop builds a new result array; no source edits or DOM changes inside search | Please enter a fictional nickname. Search skipped. Showing 3 of 3.  |

Welcome, f!

Search complete. Showing 2 of 3.

## Planned page, keyboard, and layout checks

| Future check                                          | Expected outcome to describe with my design                         |
| ----------------------------------------------------- | ------------------------------------------------------------------- |
| All three pages and shared navigation                 | Profile/Story/Workshop Finder                                       |
| Images/content credits and alternatives               | Self generated                                                      |
| Form label association and polite status              | Please enter a fictional nickname. Search skipped. Showing 3 of 3. |
| Tab/keyboard/focus                                    | Will create in csss                                                 |
| 320 and 1280 CSS pixels                               | will address in css                                                 |
| Console through initial/valid/invalid/no-match/repeat | Check                                                               |

## Planned invalid-path trace check

How I will verify that an invalid nickname restores all three without calling query search:` if (nickname === "")`

This is one shared test plan for the capstone. Do not create another test report, rerun completed Week 6 tests, add a required Clear-button case, or fabricate observed results for preparation credit.

[Back to README](README.md).
