# Portfolio Review 4 — Improve and Hand Off

## Starting point and professor feedback

The [Review 3 Integrated Build](./integrated-build.md) shipped an Evidence-First homepage with a résumé, project screenshots and short case studies. Its Notebook alternative presented the same material in one column. My professor wanted the strongest project story in the hero and more room for visual case studies. He also suggested showing one decision and one check from my earlier calculator.

## Approved scope and implementation plan

Use the [eight acceptance criteria](../portfolio-plan.md#review-4-specification) as the baseline for this refinement. First consolidate the indexes and build the shared header, footer, favicon and mobile navigation. Then expand Home, the four articles and Projects using existing evidence. Separate Experience and About, revise Contact, and move the Notebook link into the Lab. Last, build under the Pages prefix and exercise the new routes, disclosures, responsive layouts and keyboard flow before recording results.

Keep the original screenshots, résumé, Review 3 release and research records. Old Work, Case Studies and Background URLs must still lead readers to the right content. The final information architecture is Home, Projects, Experience, About and Contact plus the direct résumé PDF.

## Final refinement plan

Use checkpoint `14eb8e8` as the starting point. Apply the [masthead and interview criteria](../portfolio-plan.md#final-masthead-and-interview-criteria) before editing the portfolio. Enlarge the shared header name, give the supporting text and navigation space, and bring the featured story’s setup and test links beside its opening. Review the other pages for changes needed to support the same interview path. Verify the production preview at phone, tablet and desktop widths. Updated gameplay images and completed group-project details are awaiting owner-provided evidence.

## Project stories and contributions in the earlier draft

| Project | What the article documents |
| --- | --- |
| Highway Racing | I set the 20-second scope, playtested traffic and kept the original keyboard handler after comparing five equivalent checks. Codex helped with implementation and testing. The article follows a run into the private dashboard and links the recorded build checks. |
| Campus Help | My work on the group site covered homepage branding and navigation, including connecting Browse Services to Wix Bookings. The article links the published site and existing catalog capture. |
| Rock Paper Scissors | I worked on winner rules in the starter, checked the nine matchups and played again using the keyboard. The article links the source, work record and recorded CI run. |
| Python OOP Calculator | My assignment grew from addition to a CLI with subtraction and session history. The article traces a rejected input and successful retry using output from the pinned implementation. |

For this portfolio pass, I selected the projects, supplied my professor’s feedback and requested that the original screenshots and résumé be preserved. Codex assisted with writing, HTML, CSS and verification. Group Customer Studio was **Not started** at that point. The completed Harbor Helpers implementation is documented in [Improve and Hand Off](#improve-and-hand-off).

## Checks on the earlier Review 4 draft

The production build passed. In the local preview, all five primary navigation links opened the correct pages at 375 px and 1280 px. None of the five pages overflowed horizontally at either width. Home, Work and Background changed from two columns to one. Using Tab and Enter from Home reached the skip link, skipped to main and opened the featured article. Both focused links had a 3 px solid outline.

See the [Review 4 testing record](https://github.com/jasdeepn24/is218-career-portfolio/blob/main/portfolio-site/TESTING.md#review-4-verification) after release, or open the Review 4 section of `portfolio-site/TESTING.md` in this checkout. Project test counts in the articles are historical. The calculator transcript is a focused demonstration of one input sequence.

## Final refinement results

The shared masthead measured 52 px on desktop and scaled down at tablet and phone widths. The featured Highway Racing article now opens with the local setup and test evidence links, followed by the gameplay image. The production build passed, and the Home → Highway Racing → Projects → Experience → About navigation path worked in the local preview. The testing record gives the exact widths, readability measurements and keyboard results.

Before the mock interview, rehearse the site in the actual screen-sharing setup. The updated Highway Racing captures and completed group-project details are pending.

## Earlier feedback and handoff

The professor’s feedback led to the project-led homepage, separate pages and calculator article. [Issue #2](https://github.com/jasdeepn24/is218-career-portfolio/issues/2) belongs to the earlier career research review. See the confirmed portfolio retry under Issue #7 below.

Review the homepage and articles locally before release. Keep the current game image until a replacement is approved. Add a headshot only when one is supplied, and update Group Customer Studio when work begins. The private reflection stays in Canvas.

From the repository root, run:

```sh
npm run docs:build
mkdir -p docs/.vitepress/dist/portfolio
cp -R portfolio-site/. docs/.vitepress/dist/portfolio/
npm run docs:preview -- --port 4189
```

Open `http://localhost:4189/is218-career-portfolio/portfolio/`. After approval, merge through the normal review process, verify the deployed portfolio and documentation, then submit the published `/planning/review-4.html` page under the research site's base URL.

## Final project update plan

Use checkpoints `14eb8e8` and `54cc24b` and the [Portfolio Issue #7 criteria](https://github.com/jasdeepn24/is218-career-portfolio/issues/7). First verify the specifications and source evidence. Then update Highway Racing, add Harbor Helpers, reorder all five entries, review the Calculator and correct renamed links. Capture genuine visuals from the local apps where safe. Finish with the production preview and an acceptance report, including outstanding screenshots or feedback.

## Improve and Hand Off {#improve-and-hand-off}

[Portfolio](https://jasdeepn24.github.io/is218-career-portfolio/portfolio/) · [Repository](https://github.com/jasdeepn24/is218-career-portfolio) · [Portfolio Issue #7](https://github.com/jasdeepn24/is218-career-portfolio/issues/7) · [Verification record](https://github.com/jasdeepn24/is218-career-portfolio/blob/codex/portfolio-review4/portfolio-site/TESTING.md#final-project-update-verification) (available after the branch is pushed)

### What changed and why

Highway Racing opens the interview with a project I directed, a control-design tradeoff and traffic tests I can explain. Harbor Helpers follows with my part of a shared workflow: showing the volunteer a consistent receipt and history after a coordinator makes a decision. The calculator is a shorter example of using separate operation objects and checking what happens when input fails. Campus Help and Rock Paper Scissors remain available.

[Highway Racing handoff and owner playtest report](https://github.com/jasdeepn24/is218-highway-game/issues/7) · [Harbor Helpers contribution record](https://github.com/dlg309/Group-Customer-Studio/blob/main/MEMBER-C-RECEIPT.md) · [Harbor Helpers implementation PR](https://github.com/dlg309/Group-Customer-Studio/pull/2) · [Harbor Helpers team CI](https://github.com/dlg309/Group-Customer-Studio/actions/runs/47737305810)

### Issue #7 acceptance

The specifications were updated before implementation. The new Highway Racing article cites the implemented revision and distinguishes automated, simulated and owner-reported physical checks. Harbor Helpers has a direct article URL and separates my work from intake, coordinator and integration work. All five stories are reachable and their previous/next links form a loop. The production build and the phone, tablet and desktop preview checks passed.

**Earlier screenshot status.** At the time of the first final project update, the portfolio still showed a Review 3 Highway image and current captures could not be saved. See [Screenshot follow-up results](#screenshot-follow-up-results) for the latest evidence.

My classmate repeated the review for [Issue #2](https://github.com/jasdeepn24/is218-career-portfolio/issues/2) and confirmed that adding an entry-level role made the employer research and career comparison clearer. He also repeated the [Issue #7](https://github.com/jasdeepn24/is218-career-portfolio/issues/7) review of the updated portfolio and project articles and confirmed that the project information, individual contributions and supporting evidence were clear. LinkedIn returned HTTP 999 to the request check, so confirm the public profile in a regular browser.

### Local and release handoff

Use the production preview commands above. The local article is `http://localhost:4189/is218-career-portfolio/portfolio/harbor-helpers.html`. The historical Notebook is at `/is218-career-portfolio/portfolio/notebook.html#notebook`.

After review, commit and push the branch and open a PR. When approved and merged into main, the existing Pages workflow builds the Lab and copies the portfolio into the site. Confirm the deployment and open the Harbor Helpers article and this section on the public site before submitting the section URL.

### Screenshot follow-up plan

The five-project order, case-study scope and evidence criteria above carry forward. The [screenshot follow-up requirements](../portfolio-plan.md#screenshot-follow-up-requirements) specify the featured image placements and targeted preview checks. Capture disposable demo workflows, optimize the images, and record the results separately.

### Screenshot follow-up results

The screenshot criterion is verified locally. Nine optimized WebP captures show the current applications. Home uses the Daytime chase camera and Harbor Helpers uses a confirmed receipt thumbnail. Supporting captures cover Sunset, setup, the private results dashboard, the simulated Xbox keyboard, pending receipt, intake and coordinator dashboard.

The game saved the demo run through its normal workflow. The Harbor receipts show one fictional request before and after confirmation. Both demos used disposable databases. The keyboard image records the existing simulation fixture opening the dialog. Physical controller checks and classmate review evidence are tracked separately.

The production build passed. The four portfolio pages with new imagery fit at 375, 768 and 1280 CSS px in the browser, and the Improve and Hand Off anchor opened in the fresh preview. See the screenshot checks in `portfolio-site/TESTING.md`. The published-site check for the final revision remains pending.

## December 10 final submission plan

1. Update Harbor Helpers from the verified Member C record and team specification. Use the December 9 browser-demo captures, with My Requests as the lead image, and describe ownership and the demo/Flask boundary.
2. Add a dedicated portfolio-development case study linked from the existing Projects page. Use the archived employer research, design comparison and testing evidence.
3. Build and verify the changed routes and assets, then prepare a review branch and pull request.

Acceptance requires seven readable WebP copies with dated captions, separate schedule and two-request contexts, working source/demo links and documented verification limits. Check the two articles and discovery links at desktop and phone widths. Preserve the Highway Racing article, other project articles, résumé and professional links. Review the branch in a pull request before merging.

### December 10 verification and handoff

The Harbor Helpers article now records the final Member C work and links the team's verified revision, merged PR #18, CI and live simulation. The December 9 captures distinguish the earlier schedule from the later two-request dashboard. The portfolio-development case study is linked from Projects and uses existing research and test records. It records the career-research change and both confirmed classmate retries. The Harbor Helpers team record also leaves visual inspection of long-history print pagination open.

The portfolio build and focused preview checks passed. See [the portfolio testing record](https://github.com/jasdeepn24/is218-career-portfolio/blob/main/portfolio-site/TESTING.md) for the scoped results after the review branch is merged.
