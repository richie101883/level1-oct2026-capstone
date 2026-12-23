# Project specification — fictional-character site

**Week 7 preparation: complete this plan; implementation remains pending.** Exactly three pages, one coherent form, and the same public `level1-capstone` repository continue into Week 8. Do not copy the private teacher implementation.

## Character, visitor, and smallest useful product

- Site title and fictional character:`Richie the Boat Fixer`
- Character is original / existing; source and planned credit if existing: original
- Intended visitor and problem/interest: boats/fixing
- User story (“As a ..., I want ..., so that ...”):`I wanted real world superhero whose boat repairs fit a collection of short workshops.`
- MVP — the smallest useful version: Guy fixes boats post storm
- What I will postpone/exclude: figuring array returns

## Exactly three pages — content and navigation plan

Describe planned content only. Keep the HTML placeholders unchanged apart from appropriate title/heading/pending text; do not implement these sections or links this week.

| File                 | Required purpose                          | My planned content                                                                                                        |
| -------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `index.html`       | Home and character profile                | `Richie is a fictional boat fixer who works in the harbor town of Gull Cove. richie sail.img`                           |
| `story.html`       | Story/world; gallery optional             | `Gull Cove is a small harbor town where most families rely on their boats. One spring a storm damaged the whole fleet.` |
| `interactive.html` | One coherent Activity/Mission Finder form | Hull repair-ref #1.                                                                                                       |

Plan at least one meaningful image for the completed site; no image download or implementation is required this week. A complete gallery is optional.

Use a one-line text layout for each rough wireframe, such as header/navigation → main sections → footer. No design tool, exported image, or extra essay is needed.

- Home/profile rough wireframe: Richie intro - home/skill/motto.  Why made
- Story/world rough wireframe: Story.html The story of Gull Cove
- Interactive rough wireframe (form, feedback, results): Workshop finder
- Shared navigation I will implement in Week 8: profile/story/workshop finder
- Shared stylesheet/script paths: ` <link rel="stylesheet" href="style.css">`, `<script src="script.js"></script>`
- Readability at 320/1280, semantic structure, labels, visible focus, polite feedback: check
- Outside text/image/character sources and planned credits: Done all  in house

## Three fictional records — one consistent shape

Plan your own thematic values. Keep `title` and `topic` as strings and `minutes` as a number. Use titles with one-match and multiple-match query possibilities. This is Markdown planning data, not JavaScript implementation.

| Record | title (string)    | topic (string) | minutes (number) |
| ------ | ----------------- | -------------- | ---------------- |
| 1      | `Hull Repair`   | Leaks          | 45               |
| 2      | `Sail Patching` | Canvas         | 30               |
| 3      | `Motor Repair`  | Engine         | 60               |

- Exact one-match query and expected title/count: Hull Hull repair leaks 45
- Exact multiple-match query and expected titles/count: 1 & 2
- Exact no-match query and expected count: No matches. Showing 0 of 3.

## One form — validation, search, and visible state

Plan a **required fictional nickname** and an **optional title query** together. Put `novalidate` on the planned form so the browser does not stop submission before JavaScript trims/validates the nickname. The nickname remains a required application rule. Returning focus to an invalid input is recommended; a new focus feature is not an extra preparation criterion.

| Starting condition/action                                    | Required future behavior                                                                                       | My planned wording/element/function names             |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Initial page                                                 | All three records and count 3; no personalized greeting yet                                                    | Richie the boat fixer...                              |
| Empty or spaces-only nickname, even after a valid submission | Clear old personalized greeting, show helpful feedback, restore all three/count 3, and do not run query search | Please enter a fictional nickname.                    |
| Valid nickname with surrounding spaces                       | Use the trimmed nickname as safe literal greeting text; apply current query                                    | Welcome RIchard!                                      |
| Valid nickname plus a matching query                         | Show only matching records and their count                                                                     | Welcome, richard!  Search complete. Showing 1 of 3. |
| Valid nickname plus no-match query                           | Remove old rows, show zero count and useful recovery feedback                                                  | Welcome, richard! Search complete. Showing 3 of 3.    |
| Valid nickname plus empty/spaces-only query                  | Return/render all three records in a new array                                                                 | Welcome, richard! Search complete. Showing 3 of 3.    |
| Repeated submit or Enter                                     | Prevent default navigation; read current values; replace prior rows; preserve source                           | Welcome, richard! Search complete. Showing 3 of 3.    |

###### - Planned parameterized search name/parameters/return: TODO

###### - Search pattern: trim/lowercase query, compare lowercased `title.includes(...)`, explicit `for...of`/`push`, new returned array, no source mutation or DOM updates inside search.

- Planned renderer name/parameter: renderWorkshops(items, message)
- Render pattern: clear once before loop, create fresh elements, set `textContent`, append, count supplied results, polite/no-match feedback.
- Planned submit handler and current-value flow:  `handleSubmit(event)`, attached with `addEventListener("submit", handleSubmit)`
- Explicit Clear button: optional and ungraded; it is not part of this required preparation contract.

## Observable acceptance criteria

These supplied baseline criteria are the common target. Customize the content/data and exact expected values in the sections above and [TEST_PLAN.md](TEST_PLAN.md); do not write another criteria essay. They are future targets, not claims of actual passes.

| Baseline criterion               | Expected future result                                                                                                                                                                                                                |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Three-page site                  | Home/profile, story/world (gallery optional), and one interactive page use meaningful content and shared navigation.                                                                                                                  |
| Content and access               | At least one meaningful image is planned for the completed site; character/outside sources are credited; images have useful alternatives/captions; pages are readable at 320/1280 with semantic structure and visible keyboard focus. |
| Initial and invalid nickname     | Initial display has all three/count 3. Blank/spaces nickname clears old greeting, shows help, restores all three, and does not run query search, including after a valid search.                                                      |
| Valid greeting and title search  | Trimmed nickname appears as safe text. My exact one/multiple/no-match queries display the expected titles/counts and useful zero-result feedback.                                                                                     |
| Normalization and optional query | Case/outer spaces do not change matches; valid nickname plus empty/spaces query returns all three in a new array.                                                                                                                     |
| Repeat and data flow             | Enter/submit stays on the page, reads current input, uses a pure parameterized explicit loop, preserves source records, and replaces old rows with a count matching received results.                                                 |

## Scope boundaries and unresolved question

- Features deliberately excluded: Ability to create nickname with all characters
- One question for instructor review: How to do above

No functional implementation or live deployment is due in Week 7. APIs, storage, backend/accounts/payments/frameworks and new packages are outside the required scope. Week 8 deadline, final rubric, and defense logistics are to be announced.

[Back to README](README.md).
