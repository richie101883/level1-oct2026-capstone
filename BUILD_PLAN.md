# Build plan and walkthrough takeaway

**Week 7 preparation: write the plan and brief takeaway here. Do not implement the site yet.** Use the same `level1-capstone` repository in Week 8. Its final deadline, grading rubric, and defense logistics will be announced separately.

## Future implementation order

Put small achievable tasks in dependency order. These are proposed steps, not completed-work claims or a fixed course calendar.

| Order | Planned small result                                                             | What I will check before moving on               |
| ----- | -------------------------------------------------------------------------------- | ------------------------------------------------ |
| 1     | Three-page content/structure and credits; shared paths                           | Link pages to each other in top of HTML file     |
| 2     | Shared readable layout and navigation                                            | make sure they connect properly                  |
| 3     | Three consistent records and pure normalized title search                        | Design the array                                 |
| 4     | Safe reusable renderer, count, initial all-three display                         | Set up if statements                             |
| 5     | Nickname/query form submit, JavaScript validation, normal/invalid paths          | Check language for valid/invalid                 |
| 6     | Planned regression, keyboard/layout/Console checks and repairs                   | Need to go through each action for query results |
| 7     | Eventual publication, README evidence, and explanation after Week 8 instructions | See attached                                     |

- One scope risk: Boolean statement
- A smaller fallback that preserves the useful core: Please enter a fictional nickname. Search skipped. Showing 3 of 3.
- One feature I will postpone: nickname must be there

## Trace the planned valid path

###### Use your intended element/function names. Explain:

###### form submit/Enter:  clicking the button or pressing Enter in a box fires the form's `submit` event, and `addEventListener` has told it to run `handleSubmit`.

 prevent default: `event.preventDefault()` stops the browser's usual action of reloading the page, which would wipe the greeting and results.

 read current nickname/query nickname is read first, and the query only if the nickname is valid.

 trim nickname removes outer spaces, so a nickname of only spaces becomes `""`

 valid decision `if (nickname === "")` chooses the path. An empty nickname shows a prompt, renders all three workshops and stops at `return`.

safe greeting displays a valid nickname as plain text

normalized title search: `searchWorkshops` trims and lowercases the query, and lowercases each title, so `"  SAIL "` matches "Sail Patching". Only titles are searched, not topics.

 new returned array matches are pushed into a new `matches` array and returned. The original `workshops` array stays unchanged.

 → renderer replaces rows`builds a list item for each result, then replaceChildren swaps out the old rows`

`each function has one job: handleSubmit decides, searchWorkshops finds and renderWorkshops displays`

 supplied-result count/feedback `items.length` counts the results supplied to the renderer, while `workshops.length` is the total. A search for "sail" shows "Search complete. Showing 1 of 3.

My planned trace :the nickname is read and trimmed first. The query is read only after the nickname passes the check.

Why empty/spaces-only query with a valid nickname shows all three: query is trimmed before searching, and every title contains the empty string

Where/how I will preserve the three-record source: 3 records will be in the workshops array in top of script file


## Trace the planned invalid-nickname path

Explain: current nickname → trim → empty decision → clear old personalized greeting → helpful feedback → render full source/count 3 → leave handler without running query search. The query must not hide records when the required nickname is invalid.

My planned trace: trace for the invalid-nickname path matches the code

Why clear old output and keep form controls usable: keeps the page current about the latest submission.

## Friday walkthrough — brief takeaway, no separate essay

- Route/date: live teacher walkthrough / shared deck and guides, with date: 12/18/26
- One useful takeaway about a decision or sequence: implementation of nickname requirement
- How it affects my plan: will have to figure out after
- Current file or starting point: C:\Users\rcsco\Documents\VS Code\level1-oct2026-capstone
- Next concrete implementation step for Week 8: 12/20/26
- One question for instructor/TA: how to create root directory in github

If called for Badge 3, save and leave current file, last observed result, and next step. Resume afterward. Keep interview prompts, scores, and other students' information private.

[Back to README](README.md).
