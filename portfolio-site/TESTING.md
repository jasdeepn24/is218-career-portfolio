# First-slice verification

The first section is the original implementation record. The Review 2 update below supersedes its missing-résumé/profile and Highway owner-report limitations; it also supersedes its old privacy inventory.

Date: November 23, 2026 (America/New_York).
Branch: `codex/portfolio-first-slice`.
Base: fetched `origin/main`, `58d7610` (latest main when work started).
Scope: local static portfolio only. No commit, push, merge, or deployment.

## Actual checks

| Check | Method and actual result |
| --- | --- |
| Local HTTP | `curl --fail` against the served homepage and `assets/css/styles.css` returned HTTP 200 for both. Localhost access required the permitted sandbox escalation. |
| Desktop rendering | Chrome, 1470 × 709 CSS-pixel viewport: reviewed introduction, layout, and case study. Shared stylesheet loaded; text and buttons rendered without clipping in the reviewed views. |
| Mobile | Chrome viewport override at 375 × 812: reviewed the introduction/navigation and project-card layout. Cards stack; text wraps. DOM geometry check across all main descendants found no right-edge overflow; document scroll width and viewport width both measured 375px. This is browser emulation, not a physical-phone test. |
| Useful recruiter workflow | Chrome keyboard: Tab reveals the skip link; Enter moves to main; Tab reaches Explore my projects; Enter reaches Projects; Tab/Enter opens the RPS case study; Tab/Enter opens the correct public GitHub repository. Passed. |
| Keyboard order and focus | Traversed all 18 links in DOM order using Tab. Every link had a solid computed focus outline. Visually checked the skip link and repository button focus rings. No keyboard trap. Back to top also returned to the introduction. |
| Second browser | Safari: loaded the local page, inspected its accessibility tree and a screenshot of the introduction. Rendering smoke check passed. Full keyboard/mobile testing was performed in Chrome only. |
| Heading structure and markup | Python standard-library HTMLParser check: balanced explicit tags, unique IDs, one H1, all local fragments and assets resolved, no scripts/iframes/forms. Browser accessibility tree showed H1 → H2 → H3 structure and named navigation/sections. This was a focused structural check, not full standards-validator certification. |
| Contrast | Calculated WCAG relative luminance ratios for all four text colors against white, surface, and tint backgrounds. Lowest ratio: 5.57:1. White button text on the green accent: 7.17:1. All tested text pairs exceed 4.5:1. |
| Folder-prefix compatibility | Checked relative stylesheet resolution both at a root URL and beneath `/is218-career-portfolio-research/portfolio-site/`; local asset exists. No deployed-path smoke test was performed. |
| RPS evidence | GitHub connector retrieved README, SPEC, app.py, game.py, tests/test_game.py, tests/e2e/test_round.py, and workflow configuration at `f7dbcd0684b0cbcff0a998ef6dd17bac866ae027`. Reviewed actual contents: nine rule cases, request test, and round/replay browser test. |
| RPS CI | GitHub API reported run `41541972475` completed with conclusion `success` for the reviewed SHA, dated November 2, 2026. The portfolio links directly to it. No RPS tests were rerun in this task; historic SPEC counts are not presented as new results. |
| Highway evidence link | Opened the actual portfolio link in Chrome. Research site loaded and described Stage 1 backend verification, while stating the playable game and complete journey remain unfinished. The portfolio explicitly labels newer local-play/accounts/scores claims as owner-reported; the research link is not presented as a playable demo. |
| Privacy | Inspected the entire new HTML/CSS and file inventory. No transcript, grades, private reflection, email, phone number, secrets, résumé, tracking, remote fonts, or embedded third-party content. External links use only the documented RPS repository/evidence and Highway research destinations. No missing-profile placeholder links. |
| Research-site isolation | `git diff --exit-code origin/main -- . ':!portfolio-site'` passed. Existing documentation, VitePress configuration, package files, and workflow are unchanged. No VitePress rebuild was needed for these isolated static files. |

## Limitations and pending review

- **200% browser zoom remains unverified.** The attempted browser shortcuts did not establish a confirmed 200% state; this is not recorded as a pass. Before release, use the browser's zoom menu to set 200%, traverse the page, check text/clipping/navigation, and restore the previous zoom.
- No full HTML validator, automated accessibility audit, screen-reader session, physical-device test, or independent peer review was completed. Structural, contrast, keyboard, and visual checks above are bounded evidence, not accessibility certification.
- Exact individual implementation contributions and personal lessons require owner confirmation. Campus Help has no approved public evidence link. Highway Game local functionality was not executed here.
- Optional LinkedIn, résumé, and profile/contact details remain absent until approved.
- Public deployment is outside this task. The final hosting path must be smoke-tested after separate approval.

## Repeat the useful workflow

Start the server using `README.md`. In Chrome, begin at the top, use Tab to reveal Skip to main content, then Enter. Tab/Enter through Explore my projects → Read the RPS case study → View the RPS repository. Confirm each destination and visible focus. Review the test links against the displayed claims. Repeat the page review at 375px width and confirmed 200% zoom. Check that Campus Help still says in development and Highway Game does not imply a public playable release.


## Review 2 update — actual checks, November 23, 2026

- Chrome desktop at 1470 × 709: inspected the updated introduction and both presentation options. Notebook column measured 760px; Option A restored correctly. Screenshots saved during verification.
- Chrome at 375 × 812: Option A and Option B each measured viewport width 375px and document scroll width 375px; no horizontal overflow. Visually inspected the updated mobile introduction. This is emulation, not a physical device.
- Keyboard: traversed all 30 visible Option A links with Tab; each had a solid computed outline. Option selectors worked with native links. Existing skip-link behavior and focus styling retained; no new controls or scripts.
- Résumé: clicked Download résumé (PDF) in Chrome; a download completed to the Mac Downloads folder. Local source/copy byte comparison passed. SHA256: `92f8a40ad65982e001bfbd36321f732ae25ff0a15a481a350f9c0b2c2218de6f`. PDF rendered and visually inspected; exact supplied version retained.
- Python HTMLParser: nesting, unique IDs, every internal anchor, and local asset existence passed. Both options use the same DOM and CSS; there is no duplicated case-study source.
- HTTP: homepage, stylesheet, and résumé each returned 200 at localhost:8011. Every distinct GitHub profile/repository/source/CI/PR link returned 200. LinkedIn returned 999 (automated-request block), so destination availability remains unverified; supplied URL is preserved exactly.
- Highway evidence: connector confirmed PR #4 is merged, merge SHA `083fb3b45c0b62054029626fe67983a0f535ca4b`; inspected its body and pinned game-app README. Recorded project tests are attributed to those records, not rerun or claimed as portfolio test results.
- Privacy/content: reviewed new page and résumé. Exact supplied PDF includes approved email/profile information and GPA/Dean’s List; no additional phone/address, transcript, private reflection, secrets, or internal employer files added. Public page does not copy GPA or academic honors. Current owner instruction to preserve this attachment supersedes the original no-résumé/no-grade inventory for this PDF only.
- Existing contrast colors are unchanged; original calculated contrast results still apply. No new color pairs, remote assets, dependencies, or JavaScript.

Still unverified: confirmed 200% browser zoom, screen-reader behavior, physical phone, full standards validator, and peer feedback. The updated page was checked in Chrome; Safari results above apply to the earlier slice only. Notebook is a presentation mockup: section-anchor navigation restores Option A. No production deployment/path check, and no game test suites executed in this task.

- November 25, 2026: Owner manually checked the local portfolio in Chrome at 200% zoom. No visible layout issues were reported.

## Review 3 verification

December 2, 2026 (Eastern time).

| Check | Observed result |
| --- | --- |
| VitePress production build | `npm run docs:build` passed. Reproduced the GitHub Pages copy step in the built output. |
| Deployment paths, links, and assets | Verified the built research homepage links to the portfolio under the repository prefix. Resolved the portfolio's return link, internal fragments, stylesheet, images, and résumé against the built files. IDs were unique. |
| Contrast | Calculated the text-to-background ratios for the new color palette. The lowest checked text contrast was 6.03:1. |
| Screenshots and alternative text | Captured the local Highway Game during a demo session and the published Campus Help catalog. Cropped to the game car and a service listing. The WebP files are about 58 KB combined and both images have descriptive alt text and explicit dimensions. |
| Résumé file | The packaged file matches the Review 2 SHA-256. The one-page PDF contains a structure tree, and PDFKit extracted 2,848 characters including its Education heading. These checks do not establish correct tag order or screen-reader behavior. |
| External project destinations | Opened the published Highway Game Integrated Build and the Campus Help site and catalog in Chrome during inspection. Reviewed the Highway setup and pinned RPS evidence on GitHub. LinkedIn remains pending manual confirmation. |

The local preview server returned `EPERM` when opening its port. The artifact checks above cover the built files. A live browser pass on the revised portfolio remains pending for desktop and 375 px layout, 200% zoom, Tab, Shift+Tab and Enter, visible focus, Notebook switching, and résumé viewing/download. The earlier Review 2 browser checks are retained above and apply to that revision.

The Highway Game notes report 26 passing frontend tests and 58 passing backend tests. Those are prior project results. The game and RPS test suites were not rerun for this portfolio.

## Review 3 refinement checks

December 2, 2026 (Eastern time). These checks apply to the revised portfolio built in the original local repository.

| Check | Observed result |
| --- | --- |
| Build and navigation | `npm run docs:build` passed. Copied the portfolio into the VitePress output and started a fresh production preview. Before the fix, clicking through from the Lab displayed a VitePress 404 even though the same URL opened directly. After the fix, clicking the Lab’s portfolio link opened the portfolio, and clicking Career & Portfolio Lab returned to the Lab. |
| Layout and Notebook | Chrome desktop showed side-by-side project layouts with no horizontal overflow. At 375 CSS pixels in a browser viewport, the project layout stacked and the document width stayed at 375 pixels. The Notebook link produced the narrower one-column layout and the return link restored Evidence-First. |
| Keyboard | In Chrome, Tab reached the skip link with a visible outline. Enter focused main. Tab reached View projects, and Shift+Tab returned to the résumé link in the main navigation. Focus outlines remained visible during those checks. |
| Images and links | The production preview loaded all three screenshots with descriptive alt text. The new WebP captures show a played RPS round and the published Campus Help homepage. The Highway Game image is unchanged. Local files and fragment targets resolved. The seven unique GitHub and project URLs returned HTTP 200. LinkedIn was outside this retest. |
| Résumé | Chrome opened the existing PDF and downloaded it using the portfolio links. The download SHA-256 matched the existing source PDF. |

The earlier testing history and project evidence remain above. The revised build was checked on the local production preview. GitHub Pages deployment verification is still pending.

## Review 4 verification

December 4, 2026. Local production preview under `/is218-career-portfolio-research/`. The site has five primary pages, four project articles and the retained Review 3 layout.

| Check | Actual result |
| --- | --- |
| Production build | `npm run docs:build` passed. Copied the portfolio into the output using the Pages workflow's copy step. The rendered Review 4 page and its Lab homepage link were present. |
| Relative paths and assets | Parsed all ten served portfolio HTML files. Each matched its source. All 18 distinct local URL targets returned HTTP 200, all linked fragments resolved, and each image element had descriptive alt text. The served PDF matched the tracked Review 3 résumé byte for byte. Restarted the local preview after rebuilding to avoid testing stale output. |
| Responsive navigation | Clicked each of the five primary navigation links in the in-app browser at 375 px and 1280 px. Each opened its own page with the expected heading. Document width equaled viewport width on all ten visits. Home, Work and Background switched between one and two columns. |
| Keyboard and focus | On Home at 375 px, Tab focused the skip link. Enter moved to main, Tab reached the featured story link, and Enter opened the Highway Racing article. Both focused links had a computed 3 px solid outline. |
| Calculator evidence | Read the README, arithmetic, history, CLI and CLI tests at revision `260cf80`. Ran the arithmetic, history and CLI modules with scripted input. The CLI rejected hello, showed empty history, added 2 and 3, and listed only the result of 5. The article reproduces that output. The calculator test suite was not rerun. |

The browser check used viewport emulation. A physical phone, screen reader, owner visual review, new peer feedback and a post-release check of the public URLs remain outside these results. Earlier project test counts belong to their respective project records.

## Final Review 4 masthead checks

December 6, 2026. The production build passed. In the in-app browser, the Home masthead measured 33.9 px at 375 px, 41.76 px at 768 px and 52 px at 1280 px. The header had no overlaps or horizontal overflow at those widths, including with the compact menu open. Escape closed the compact menu and returned focus to its button with a 3 px outline.

From Home, the featured link opened Highway Racing with its gameplay image loaded and the source/setup and Review 3 test links visible in the article opening. At 1280 px, article body text measured 17 px and the image caption measured 16 px. The primary navigation then opened Projects, Experience, About, Contact and Home. These checks used an emulated viewport. A live screen-sharing rehearsal remains pending.

## Final project update verification

- Built the VitePress output and copied the portfolio using the Pages workflow’s copy step. Checked 14 served HTML files, 21 distinct local destinations, internal fragments, image alt text, matching résumé bytes and the five-article previous/next cycle under the renamed base path.
- In the production preview, Home, Projects and all five articles fit at 375, 768 and 1280 CSS px in the in-app browser (21 visits). The compact menu appeared at phone and tablet widths. Enter changed each project summary’s state with a browser focus outline. On mobile, Enter opened the menu and Escape restored the button’s 3 px focus outline.
- The renamed live Pages roots and existing public portfolio returned HTTP 200. Of 27 unique external portfolio destinations checked without fragments, 26 returned HTTP 200, including GitHub, the project evidence and setup pages, and Campus Help. LinkedIn returned HTTP 999, leaving a manual profile check.
- The application test totals in the case studies come from project records. Portfolio verification used those records. At this stage, current project screenshots and classmate retry evidence were pending. See the final verification below.

## Screenshot follow-up verification

- Captured nine WebP images in-browser from the separate local demo instances. Verified the Daytime and Sunset chase-camera images, setup, dashboard with one saved run, and registration keyboard opened by the existing simulation fixture. In Harbor Helpers, confirmed a fictional Garden crew request and checked that the same receipt contained the original pending event and the recorded confirmation. The intake and coordinator views show the surrounding workflow.
- Verified Home, Projects and both project articles at 375, 768 and 1280 CSS px. Each page fit within the viewport. Checked all new images after bringing them into view, with nonzero intrinsic widths, descriptive alternative text and image bounds within the viewport. Expanded the other project disclosures at 375 px and confirmed their thumbnails loaded as well.
- The production build and `git diff --check` passed. The fresh preview opened Improve and Hand Off at its section anchor. These checks used demo data and the existing controller simulation. The project test suites were outside this portfolio verification.

## December 10 final submission checks

### Confirmed classmate retries

- [Issue #2](https://github.com/jasdeepn24/is218-career-portfolio/issues/2#issuecomment-7576067084) — After the entry-level role was added, my classmate repeated the review of employer research and the career comparison. He confirmed that the added role made the comparison clearer.
- [Issue #7](https://github.com/jasdeepn24/is218-career-portfolio/issues/7#issuecomment-7576067088) — My classmate reviewed the revised portfolio and project articles and confirmed that the project information, individual contributions and supporting evidence were clear.

### Build and preview

- The production VitePress build passed with the portfolio copied under the Pages prefix. All 28 local link and asset targets from the four changed pages returned HTTP 200 in the preview.
- In the in-app browser, Home, Projects, Harbor Helpers and Portfolio Development fit 375 px and 1280 px viewports without horizontal scrolling. Enter opened the Harbor Helpers disclosure and followed its article link. The portfolio-development link on Projects opened the new article. All seven dated WebP images decoded with descriptive alt text.
- The Harbor Helpers demo, team revision, contribution record, specification, PRs, issues and final CI link returned HTTP 200. The new Harbor Helpers content and portfolio-development article await portfolio deployment.
- Harbor Helpers suite and manual results are from the project record. The final portfolio pass did not repeat those tests or the earlier 200% zoom check. Visual long-history print pagination remains open.
