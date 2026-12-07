# Portfolio Review 4 — Improve and Hand Off

## Starting point and professor feedback

The [Review 3 Integrated Build](./integrated-build.md) shipped an Evidence-First homepage with a résumé, project screenshots and short case studies. Its Notebook alternative presented the same material in one column. My professor wanted the strongest project story in the hero and more room for visual case studies. He also suggested showing one decision and one check from my earlier calculator.

## Approved scope and implementation plan

Use the [eight acceptance criteria](../portfolio-plan.md#review-4-specification) as the baseline for this refinement. First consolidate the indexes and build the shared header, footer, favicon and mobile navigation. Then expand Home, the four articles and Projects using existing evidence. Separate Experience and About, revise Contact, and move the Notebook link into the Lab. Last, build under the Pages prefix and exercise the new routes, disclosures, responsive layouts and keyboard flow before recording results.

Keep the original screenshots, résumé, Review 3 release and research records. Old Work, Case Studies and Background URLs must still lead readers to the right content. The final information architecture is Home, Projects, Experience, About and Contact plus the direct résumé PDF.

## Final refinement plan

Use checkpoint `14eb8e8` as the starting point. Apply the [masthead and interview criteria](../portfolio-plan.md#final-masthead-and-interview-criteria) before editing the portfolio. Enlarge the shared header name, give the supporting text and navigation space, and bring the featured story’s setup and test links beside its opening. Review the other pages for changes needed to support the same interview path. Verify the production preview at phone, tablet and desktop widths. Updated gameplay images and completed group-project details are awaiting owner-provided evidence.

## Project stories and contributions

| Project | What the article documents |
| --- | --- |
| Highway Racing | I set the 20-second scope, playtested traffic and kept the original keyboard handler after comparing five equivalent checks. Codex helped with implementation and testing. The article follows a run into the private dashboard and links the recorded build checks. |
| Campus Help | My work on the group site covered homepage branding and navigation, including connecting Browse Services to Wix Bookings. The article links the published site and existing catalog capture. |
| Rock Paper Scissors | I worked on winner rules in the starter, checked the nine matchups and played again using the keyboard. The article links the source, work record and recorded CI run. |
| Python OOP Calculator | My assignment grew from addition to a CLI with subtraction and session history. The article traces a rejected input and successful retry using output from the pinned implementation. |

For this portfolio pass, I selected the projects, supplied my professor’s feedback and requested that the original screenshots and résumé be preserved. Codex assisted with writing, HTML, CSS and verification. Group Customer Studio is still **Not started**.

## Checks on the earlier Review 4 draft

The production build passed. In the local preview, all five primary navigation links opened the correct pages at 375 px and 1280 px. None of the five pages overflowed horizontally at either width. Home, Work and Background changed from two columns to one. Using Tab and Enter from Home reached the skip link, skipped to main and opened the featured article. Both focused links had a 3 px solid outline.

See the [Review 4 testing record](https://github.com/jasdeepn24/is218-career-portfolio-research/blob/main/portfolio-site/TESTING.md#review-4-verification) after release, or open the Review 4 section of `portfolio-site/TESTING.md` in this checkout. Project test counts in the articles are historical. The calculator transcript is a focused demonstration of one input sequence.

## Final refinement results

The shared masthead measured 52 px on desktop and scaled down at tablet and phone widths. The featured Highway Racing article now opens with the local setup and test evidence links, followed by the gameplay image. The production build passed, and the Home → Highway Racing → Projects → Experience → About navigation path worked in the local preview. The testing record gives the exact widths, readability measurements and keyboard results.

Before the mock interview, rehearse the site in the actual screen-sharing setup. The updated Highway Racing captures and completed group-project details are pending.

## Feedback and handoff

The professor’s feedback led to the project-led homepage, separate pages and calculator article. [Issue #2](https://github.com/jasdeepn24/is218-career-portfolio-research/issues/2) belongs to the earlier career research review. Portfolio-specific peer feedback is pending.

Review the homepage and articles locally before release. Keep the current game image until a replacement is approved. Add a headshot only when one is supplied, and update Group Customer Studio when work begins. The private reflection stays in Canvas.

From the repository root, run:

```sh
npm run docs:build
mkdir -p docs/.vitepress/dist/portfolio
cp -R portfolio-site/. docs/.vitepress/dist/portfolio/
npm run docs:preview -- --port 4181
```

Open `http://localhost:4181/is218-career-portfolio-research/portfolio/`. After approval, merge through the normal review process, verify the deployed portfolio and documentation, then submit the published `/planning/review-4.html` page under the research site's base URL.
