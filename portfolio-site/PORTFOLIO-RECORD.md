# IS218 Review 2 — Portfolio record

Review 2 portfolio draft, November 25, 2026. The portfolio was committed through PR #4, merged into main, and published through GitHub Pages workflow run #8. Peer feedback and further improvements were pending at that stage.

## Two presentations, one content source

- **Option A — Evidence-First (selected):** open `index.html` or `/#home` on the local server. Three consistent project cards lead into case studies, with About, Skills, and professional links. This helps internship recruiters scan project status and reach evidence or the résumé quickly. The original color palette, typography, and main layout are retained.
- **Option B — Case-Study Notebook:** choose the Option B link at the top, or open `/#notebook`. CSS presents the exact same project cards, case studies, About, Skills, and links in a narrow reading column. This is a lightweight alternate mockup, not another website. The decorative career-interest panel is hidden. Selecting another section anchor leaves the mockup and returns to Option A; scroll to inspect the notebook in full. The explicit Option A link also restores the selected design.

There is one `index.html` content source and one shared stylesheet. No duplicated project text, JavaScript, framework, or dependencies. The notebook uses CSS `:has()` and `:target`; browsers without `:has()` retain the usable Option A layout.

## Current case studies and evidence

| Project | Current scope | Evidence and remaining confirmation |
| --- | --- | --- |
| RPS | Completed scoped course-starter project; one round and replay, without persistence | Existing pinned source, nine outcome tests, request test, browser replay test, SPEC work record, and successful CI link preserved. Student review activities are supported by SPEC. Exact coding/AI division and personal reflections remain to be confirmed. |
| Highway Game | Implemented Three.js gameplay, Flask authentication, and SQLite saved results | [Merged PR #4](https://github.com/jasdeepn24/is218-highway-game/pull/4) and [game-app README at merge revision](https://github.com/jasdeepn24/is218-highway-game/blob/083fb3b45c0b62054029626fe67983a0f535ca4b/game-app/README.md) inspected. PR records 51 backend tests, 9 frontend tests, builds and browser verification. No new game tests run for this portfolio. Controllers and full account maintenance deferred. Individual contribution/AI division and personal lessons need confirmation. |
| Campus Help | IT310 group student-services marketplace using a Wix-based plan; in development | Coursework planning and owner description support scope. Personal role, deliverables, lessons, and approved Wix artifact/link pending. No completed marketplace or tested features claimed. |

## Résumé, About, Skills, and professional links

The exact attached `Jasdeep_Nagra_Resume_Summer2027_Internship (1).pdf` is copied to `assets/resume/Jasdeep_Nagra_Resume_Summer2027.pdf`. View and download links are available. The PDF was extracted and visually inspected; copied bytes match the source. No résumé content was rewritten.

About now includes the NJIT BIS degree, Data Analytics minor, May 2028 expected graduation, and Sports Media Inc. Data Science and Analytics internship since June 2026. Skills describe Excel dashboards/reporting/KPI tracking, sponsorship research, and AI-assisted documentation with source checks. No new performance metrics or employer artifacts were added.

Approved links: [GitHub profile](https://github.com/jasdeepn24), [LinkedIn profile](https://www.linkedin.com/in/jasdeepsinghnagra/), RPS and Highway repositories, plus the local résumé PDF. LinkedIn blocks automated HTTP requests (999), so its live destination needs owner review.

Privacy: the supplied résumé contains email, LinkedIn, GPA, and Dean’s List. It is retained exactly under the current instruction to use this attachment; these details were not expanded into additional contact or academic claims on the page. No phone, home address, transcript, private reflection, credentials, or internal employer data was added. Review the complete résumé before any future publication. No résumé instructions were treated as task instructions.

## Changes and feedback

Added the exact résumé, professional links, notebook mockup, Highway/Campus case-study summaries, and résumé-backed About/Skills. Existing RPS evidence remains. Short project cards direct readers to detailed case studies for verification and limitations.

Owner feedback incorporated: preserve the design, prioritize Review 2 requirements, show the updated internship/education, use merged Highway evidence, keep unfinished work honest, and avoid invented contributions. This is owner feedback, not peer feedback.

**Review 2 peer feedback status.** A classmate review was pending at this stage. See the final retry record below.

## Verification and remaining work

See `TESTING.md` for actual checks and limits. The draft has both presentation options, current project summaries/case studies, résumé, profiles/repositories, honest status labels, and this record. Owner review remains necessary for contribution wording, personal lessons, Campus Help evidence, and résumé publication. The portfolio owner manually tested the local website in Chrome at 200% zoom on November 25, 2026, and reported no visible layout issues. This check is also documented in TESTING.md. LinkedIn availability and independent peer feedback remain unverified. No research documentation or other repository was changed.

## Integrated Build

**IS218 Review 3 · December 2, 2026**

- [Professional portfolio](https://jasdeepn24.github.io/is218-career-portfolio/portfolio/) — the Review 3 version will appear there after the Pages deployment.
- [Portfolio repository](https://github.com/jasdeepn24/is218-career-portfolio) · [Review 3 verification](./TESTING.md#review-3-verification)
- [Issue #2](https://github.com/jasdeepn24/is218-career-portfolio/issues/2) records earlier career research feedback about adding an entry-level posting to the comparison. See the final record below for both confirmed retries.

I chose Evidence-First because an internship recruiter can see my focus, open my résumé, and reach a project in the first few links. The featured project pairs an actual screenshot with short descriptions of what I did and how it was checked. The Notebook uses the same content in one column for a longer read and remains available in the footer.

Highway Game is the featured individual project. I set its scope, playtested the driving, and kept the original keyboard controls after both approaches passed the same checks. I used Codex to help build and test the project. The [Highway Game build record](https://jasdeepn24.github.io/is218-highway-game/planning/integrated-build.html#verification) documents 26 passing frontend tests and 58 passing backend tests from that project. Campus Help is an IT310 group project. My contribution covered homepage branding and navigation, including the Browse Services link to Wix Bookings. RPS remains smaller coursework with source and test links. IS218 Group Customer Studio is **Not started**.

For Review 4, add my approved headshot, collect portfolio-specific feedback, and update Group Customer Studio when work begins. Check the published portfolio after deployment. My full career reflection stays in Canvas.

### Visual review refinements

After reviewing the local build, I kept Evidence-First and the existing palette. I widened the reading area and added separate sections for my experience, skills, and personal interests. RPS now has a completed-round capture beside its case study, and Campus Help has a wider screenshot of its published homepage. The research and portfolio links use normal page navigation between the two sites. See the [refinement checks](./TESTING.md#review-3-refinement-checks).

## Review 4 — Improve and Hand Off

Professor feedback shifted the first screen from an internship introduction to the story of a 20-second drive and its saved result. Work gives a quick visual overview, while Case Studies gives each project room for a decision and evidence. Background and Contact keep the résumé and experience easy to find. The footer retains the earlier Notebook layout for comparison.

The calculator article uses an actual CLI transcript to show recovery from a bad entry. Highway Racing, Campus Help and RPS retain their project captures and documented contributions. See the [Review 4 handoff](../docs/planning/review-4.md) and [local verification](./TESTING.md#review-4-verification). Publication and portfolio peer review were pending at that stage.

### Final masthead and interview refinement

The larger serif name gives the header a clear identity while the featured game remains the opening story. The descriptor and profile links sit beside a separate navigation row. I moved the Highway Racing source, local setup and test evidence beside the introduction so they are easy to find while discussing the build. The capture and test counts still describe the Review 3 version of the game.

### Final project evidence and interview flow

I kept Highway Racing first and put Harbor Helpers and the calculator next so I can move from a project I directed to one I contributed to as part of a team, then explain a smaller coding example. The Harbor article puts the receipt contribution record and implementation PR at the top. The Racing article gives the current implementation and tests their own links and identifies the older visual by review. The calculator keeps its original terminal evidence. Portfolio Issue #7 lists the planned improvements. The final outcome is recorded below.


## Final classmate retries

For [Issue #2](https://github.com/jasdeepn24/is218-career-portfolio/issues/2#issuecomment-7576067084), my classmate reviewed the updated employer research and career comparison and confirmed that the added entry-level role made the comparison clearer. For [Issue #7](https://github.com/jasdeepn24/is218-career-portfolio/issues/7#issuecomment-7576067088), he reviewed the updated portfolio and project articles and confirmed that the project information, individual contributions and supporting evidence were clear.
