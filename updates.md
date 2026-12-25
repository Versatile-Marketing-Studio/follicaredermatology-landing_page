# Project updates

This is the chronological handoff and work log. Append new entries at the top of **Log** so the latest state is immediately visible. Do not erase prior entries.

## Current handoff

- Current phase: Phase 0 ‚Äî Discovery and approval baseline.
- Current state: Next.js frontend preview uses a viewport-sized desktop hero and the requested navbar labels in Inter Medium (500). Phone hero copy is centered with the image, and the phone bottom bar has only Book Appointment plus a dismiss control that persists for the visit. The desktop image remains aligned with the header booking button. Hero copy is a draft and the preview is not launch-ready.
- Next action: select and approve the final hero copy, substantiate the ‚Äú50+ Happy Patients‚Äù wording, and confirm the open business, image-consent, integration, privacy, and deployment inputs in `plan.md`.
- Active agent work: none.
- Key blocker: several launch-critical inputs are unapproved, including the offer, assets, Google Sheet integration, Meta Pixel, stack, and conflicting Sunday hours.

## Log

### 2026-12-05 19:43 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Centered navbar weight

- Loaded Inter weight 500 alongside 400 and applied it only to the centered navbar links. Body copy and booking controls remain at 400.
- Files changed: `app/layout.tsx`, `app/globals.css`, `design.md`, `decisions.md`, `plan.md`, `updates.md`.
- Checks: `npm run lint`, `npm run typecheck`, `npm run build`, and `npm run qa` passed. Reviewed the 1440px desktop screenshot and seven-width QA; navbar links remain centered and unclipped.
- Decision: DEC-028. Next action: approve final hero copy and substantiate the patient-count claim before publication.

### 2026-12-05 19:41 IST ‚Äî STARTED ‚Äî Codex ‚Äî Centered navbar weight

- Task: increase the weight of the three centered navbar links shown in the screenshot.
- Intended files: `app/layout.tsx`, `app/globals.css`, `design.md`, `decisions.md`, `plan.md`, `updates.md`.
- Assumption: Inter Medium (500) is enough to clarify the links without competing with the primary booking button; other text weights remain unchanged.

### 2026-12-05 19:38 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Phone layout and navbar updates

- Centered phone hero copy and CTA, adjusted the smallest phone headline to avoid an orphaned word, removed WhatsApp from the phone bottom bar, and added a 48px top-right close target with session persistence. Updated navbar labels to ‚ÄúOur Services,‚Äù ‚ÄúAbout Us,‚Äù and ‚ÄúFAQs‚Äù with working anchors and sticky-header scroll spacing.
- Files changed: `components/LandingPage.tsx`, `app/globals.css`, `scripts/qa.mjs`, `design.md`, `decisions.md`, `plan.md`, `updates.md`.
- Checks: `npm run lint`, `npm run typecheck`, `npm run build`, and `npm run qa` passed. Reviewed 320px, 390px, and 1440px screenshots; seven widths and three desktop heights passed. QA confirmed navbar targets, phone centering, WhatsApp absence, bar dismissal across reload, and existing form behavior.
- Decisions: DEC-026 and DEC-027. Next action: approve final hero copy and substantiate the patient-count claim before publication; later successful-submission WhatsApp handoff remains in scope.

### 2026-12-05 19:36 IST ‚Äî STARTED ‚Äî Codex ‚Äî Navbar labels and destinations

- Task: update the desktop navbar to ‚ÄúOur Services,‚Äù ‚ÄúAbout Us,‚Äù and ‚ÄúFAQs‚Äù and link each label to its matching section.
- Intended files: `components/LandingPage.tsx`, `app/globals.css`, `design.md`, `decisions.md`, `plan.md`, `updates.md`.
- Assumption: ‚ÄúAbout Us‚Äù begins at the doctor introduction, followed by the clinic section; ‚ÄúFAQs‚Äù targets the existing FAQ section.

### 2026-12-05 17:09 IST ‚Äî STARTED ‚Äî Codex ‚Äî Phone hero alignment and dismissible booking bar

- Task: remove WhatsApp from the phone bottom bar, add a top-right close control, and center phone hero copy with the image.
- Intended files: `components/LandingPage.tsx`, `app/globals.css`, `scripts/qa.mjs`, `design.md`, `decisions.md`, `plan.md`, `updates.md`.
- Assumption: the new user direction supersedes the PDF's WhatsApp requirement for the preview's persistent mobile bar only; future WhatsApp handoff after a valid live submission remains in scope.

### 2026-12-05 17:01 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Align visible hero image to header action

- Corrected the desktop image's right-side transparent inset and widened the shared desktop gutter to 3.5rem. The visible image edge now aligns with the navbar booking button while the edge tab stays clear. Mobile image placement is unchanged.
- Files changed: `app/globals.css`, `design.md`, `decisions.md`, `plan.md`, `updates.md`.
- Checks: `npm run build` and `npm run qa` passed. Reviewed 1397px at 1.25 device scale and 1440px desktop screenshots; the visible photo and navbar button right edges align within about 2px, with no horizontal scroll. Seven-width and three-height QA passed.
- Decision: DEC-025. Next action: approve final hero copy and substantiate the patient-count claim before publication.

### 2026-12-05 16:59 IST ‚Äî STARTED ‚Äî Codex ‚Äî Align visible hero image to header action

- Task: align the visible right edge of the supplied hero image with the navbar Book Appointment button.
- Intended files: `app/globals.css`, `scripts/qa.mjs`, `design.md`, `decisions.md`, `plan.md`, `updates.md`.
- Assumption: preserve the image scale, equal hero columns, and mobile treatment; correct only the desktop optical offset from transparent pixels in the source asset.

### 2026-12-05 16:55 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Diagnose apparent margin shift

- Reproduced the capture's CSS viewport and 1.25 device scale without the measurement overlay. Found matching 24px left/right gutters on both header and hero, with zero horizontal scroll. The supplied capture shows shifted page content while the fixed edge tab remains anchored; no site offset was applied.
- Files changed: `scripts/qa.mjs`, `design.md`, `decisions.md`, `plan.md`, `updates.md`.
- Checks: `npm run qa` passed, including the matching-capture gutter assertions, seven widths, and three desktop heights. Saved a matching-size screenshot in `.tools/qa-shots/1397-dpr125.png`.
- Decision: DEC-024. Next action: if clipping also occurs without Pixel Measurement, reproduce that browser state before changing the container; continue approval work in `plan.md`.

### 2026-12-05 16:54 IST ‚Äî STARTED ‚Äî Codex ‚Äî Diagnose apparent margin shift

- Task: investigate the screenshot's clipped left content and uneven right space at a matching viewport, and verify the page's actual gutters and horizontal scroll behavior.
- Intended files: `scripts/qa.mjs`, `decisions.md`, `updates.md`; app layout only if a reproducible site defect is found.
- Assumption: the Pixel Measurement overlay may have shifted the capture; the app should be checked without that overlay before changing its shared container.

### 2026-12-05 16:46 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Revert column shift and refine hero rhythm

- Restored equal desktop hero columns and the 2rem grid gap. Tightened the pill-to-heading space and increased heading-to-copy and copy-to-button spacing on desktop; the text now balances more evenly against the original-size image.
- Files changed: `app/globals.css`, `design.md`, `decisions.md`, `plan.md`, `updates.md`.
- Checks: `npm run build` and `npm run qa` passed; reviewed 1440px, 1525√ó732, and 390px screenshots. Seven widths and three desktop heights passed without overflow.
- Decision: DEC-023 supersedes DEC-022. Next action: approve final hero copy and substantiate the patient-count claim before publication.

### 2026-12-05 16:45 IST ‚Äî STARTED ‚Äî Codex ‚Äî Revert column shift and refine hero rhythm

- Task: undo the 45/55 hero column change and improve spacing among the pill, heading, supporting copy, and booking button.
- Intended files: `app/globals.css`, `design.md`, `decisions.md`, `plan.md`, `updates.md`.
- Assumption: preserve the viewport-sized desktop hero, image, typography, copy, and mobile stacking.

### 2026-12-05 16:32 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Hero copy-to-image spacing

- Changed desktop hero columns to 45/55 and reduced their gap to 1rem, bringing the image closer to the text in line with the supplied reference. Mobile remains stacked.
- Files changed: `app/globals.css`, `design.md`, `decisions.md`, `plan.md`, `updates.md`.
- Checks: `npm run build` and `npm run qa` passed; reviewed 1440px, 1525√ó732, and 390px screenshots. Seven widths and three desktop heights passed without overflow.
- Decision: DEC-022. Next action: approve final hero copy and substantiate the patient-count claim before publication.

### 2026-12-05 16:30 IST ‚Äî STARTED ‚Äî Codex ‚Äî Hero copy-to-image spacing

- Task: tighten the horizontal relationship between the hero text and consultation image to follow the supplied reference.
- Intended files: `app/globals.css`, `design.md`, `decisions.md`, `plan.md`, `updates.md`.
- Assumption: the request concerns desktop column spacing; the mobile stacked layout remains unchanged.

### 2026-12-05 16:29 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Hero pill capitalization

- Changed the hero pill to the exact user-supplied capitalization, ‚Äú‚≠ê 50+ Happy Patients,‚Äù and aligned current design and launch notes.
- Files changed: `components/LandingPage.tsx`, `design.md`, `decisions.md`, `plan.md`, `.hallmark/brand-spec.md`, `updates.md`.
- Checks: `npm run build` passed; Trail confirmed the rendered copy. No layout or behavior changed.
- Decision: DEC-021. Next action: substantiate the patient-count claim before publication.

### 2026-12-05 16:29 IST ‚Äî STARTED ‚Äî Codex ‚Äî Hero pill capitalization

- Task: change the hero pill copy to the user's exact wording, ‚Äú50+ Happy Patients.‚Äù
- Intended files: `components/LandingPage.tsx`, `design.md`, `decisions.md`, `plan.md`, `.hallmark/brand-spec.md`, `updates.md`.
- Assumption: capitalization changes only; the count and satisfaction claim still need substantiation before publication.

### 2026-12-05 16:27 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Viewport-sized desktop hero

- Sized the desktop hero to the viewport below the header and capped the image height so its top and bottom remain visible. Mobile keeps its natural stacked layout. Added viewport-height QA at 1440√ó900, 1525√ó732, and 1280√ó650.
- Files changed: `app/globals.css`, `scripts/qa.mjs`, `design.md`, `decisions.md`, `plan.md`, `updates.md`.
- Checks: `npm run build` and `npm run qa` passed; reviewed 1525√ó732, 1440√ó900, and 390√ó844 screenshots. Seven widths, three desktop heights, and existing form behavior passed.
- Decision: DEC-020. Next action: approve final hero copy and substantiate the patient-count claim before publication.

### 2026-12-05 16:25 IST ‚Äî STARTED ‚Äî Codex ‚Äî Viewport-sized desktop hero

- Task: fit the desktop hero and consultation image beneath the header within ordinary viewport heights, matching the supplied reference framing.
- Intended files: `app/globals.css`, `scripts/qa.mjs`, `design.md`, `decisions.md`, `plan.md`, `updates.md`.
- Assumption: mobile keeps its stacked, scrollable hero; desktop content may grow taller than very short viewports instead of clipping.

### 2026-12-05 16:24 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Hero heading weight 300

- Changed the hero H1 to Stack Sans Text weight 300 and replaced the loaded 200 font with 300. Other headings and Inter body text remain at 400.
- Files changed: `app/layout.tsx`, `app/globals.css`, `design.md`, `decisions.md`, `updates.md`.
- Checks: `npm run build` and `npm run qa` passed; reviewed 1440px and 390px screenshots and seven-width QA.
- Decision: DEC-019. Next action: approve final hero copy and substantiate the patient-count claim before publication.

### 2026-12-05 16:23 IST ‚Äî STARTED ‚Äî Codex ‚Äî Hero heading weight 300

- Task: change the hero H1 from Stack Sans Text weight 200 to weight 300.
- Intended files: `app/layout.tsx`, `app/globals.css`, `design.md`, `decisions.md`, `updates.md`.
- Assumption: only the hero heading weight changes; other headings remain 400.

### 2026-12-05 15:34 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Hero heading light weight

- Loaded Stack Sans Text 200 alongside 400 and changed only the hero H1 to weight 200. Inter and other headings remain at weight 400.
- Files changed: `app/layout.tsx`, `app/globals.css`, `design.md`, `decisions.md`, `updates.md`.
- Checks: `npm run build` and `npm run qa` passed; reviewed 1440px and 390px screenshots and seven-width QA.
- Decision: DEC-018. Next action: select and approve final hero copy; substantiate the patient-count claim before publication.

### 2026-12-05 15:33 IST ‚Äî STARTED ‚Äî Codex ‚Äî Hero heading light weight

- Task: render the main hero heading in Stack Sans Text weight 200.
- Intended files: `app/layout.tsx`, `app/globals.css`, `design.md`, `decisions.md`, `updates.md`.
- Assumption: the requested weight applies to the main hero heading only; other headings continue using weight 400.

### 2026-12-05 15:27 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Hero subheading color

- Applied `#FFFDFB` via the existing `--color-paper` token to the quoted hero subheading. Confirmed the main heading uses Stack Sans Text Regular, weight 400.
- Files changed: `app/globals.css`, `design.md`, `decisions.md`, `updates.md`.
- Checks: `npm run build` and `npm run qa` passed; QA covered seven mobile and desktop widths.
- Decision: DEC-017. Next action: select and approve final hero copy; substantiate the patient-count claim before publication.

### 2026-12-05 15:26 IST ‚Äî STARTED ‚Äî Codex ‚Äî Hero subheading color

- Task: apply the user's requested `#FFFDFB` color to the current hero subheading and identify the heading font.
- Intended files: `app/globals.css`, `design.md`, `decisions.md`, `updates.md`.
- Assumption: the supplied color applies to the quoted hero subheading only.

### 2026-12-05 15:19 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Hero pill and copy draft

- Removed the pill border and replaced the Lorem Ipsum heading and subheading with a concise, two-tone draft. Prepared alternate copy pairs for user selection.
- Files changed: `components/LandingPage.tsx`, `app/globals.css`, `design.md`, `decisions.md`, `plan.md`, `updates.md`.
- Checks: `npm run lint`, `npm run typecheck`, `npm run build`, and `npm run qa` passed. Reviewed the 1440px and 390px screenshots; seven-width QA passed.
- Decision: DEC-016. Next action: select and approve final hero copy. The patient-count wording and other launch inputs remain unapproved.

### 2026-12-05 15:18 IST ‚Äî STARTED ‚Äî Codex ‚Äî Hero pill and copy draft

- Task: remove the pill border and replace the reference placeholder with natural headline and subheading copy; provide alternative pairs for review.
- Intended files: `components/LandingPage.tsx`, `app/globals.css`, `design.md`, `decisions.md`, `plan.md`, and this log.
- Assumption: the new wording is preview copy pending client approval; no unverified medical result or appointment availability will be stated.

### 2026-12-05 15:13 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Hero reference corrections

- Replaced the pill glyph with ‚≠ê, matched the supplied hero headline and subheading characters, applied pale peach to the second heading phrase, centered desktop navigation links, and added top and bottom hero padding so the image no longer touches the section edge.
- Files changed: `components/LandingPage.tsx`, `app/globals.css`, `design.md`, `decisions.md`, `plan.md`, `updates.md`.
- Checks: `npm run lint`, `npm run typecheck`, `npm run build`, and `npm run qa` passed. Reviewed 1440px and 390px screenshots; the seven-width QA and booking-form behavior passed.
- Decision: DEC-015. Next action: replace the Lorem Ipsum hero copy with approved campaign copy and substantiate the patient count before publication.

### 2026-12-05 15:11 IST ‚Äî STARTED ‚Äî Codex ‚Äî Hero reference corrections

- Task: use the ‚≠ê pill icon, reproduce the reference headline and subheading characters with two-tone heading text, center desktop navigation, and add balanced hero top/bottom spacing.
- Intended files: `components/LandingPage.tsx`, `app/globals.css`, `design.md`, `decisions.md`, `plan.md`, and this log.
- Assumptions: the Lorem Ipsum is temporary reference copy for the frontend preview and must be replaced with approved clinic copy before publication.

### 2026-12-05 14:49 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Site typography and hero pill

- Loaded only Stack Sans Text Regular for headings and Inter Regular for body, controls, and navigation, disabled synthetic bold, and removed the previous web fonts. Changed the hero pill to a star and ‚Äú50+ Happy patients.‚Äù
- Files changed: `app/layout.tsx`, `app/globals.css`, `components/LandingPage.tsx`, `design.md`, `.hallmark/brand-spec.md`, `decisions.md`, `plan.md`, `updates.md`.
- Checks: `npm run lint`, `npm run typecheck`, `npm run build`, and `npm run qa` passed. Build has no font warning after disabling Stack Sans fallback metric adjustment. Reviewed 1440px and 390px screenshots; QA covered seven widths and the existing form/dialog behavior. Source search found no old font names or weights above 400 in app and component code.
- Decision: DEC-014 supersedes the typography portions of DEC-009 and the proposal DEC-012. Next action: verify the patient count and satisfaction basis before publication; continue remaining launch approvals.

### 2026-12-05 14:45 IST ‚Äî STARTED ‚Äî Codex ‚Äî Site typography and hero pill

- Task: use Stack Sans Text Regular and Inter Regular throughout the preview and change the hero pill to the user-supplied ‚Äú50+ Happy patients‚Äù copy with a star.
- Intended files: `app/layout.tsx`, `app/globals.css`, `components/LandingPage.tsx`, `design.md`, `decisions.md`, `plan.md`, and this log.
- Assumption: the user-supplied count is preview copy; substantiation remains a publication check.

### 2026-12-05 14:42 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Reference-matched hero

- Reworked the hero into the supplied dark two-column layout, kept the existing draft message and appointment action, added a factual eyebrow, and replaced the right image with the user's supplied doctor-and-patient asset. The layout stacks cleanly on mobile and tablet.
- Converted `male-doctor-patient-cutout.png` (1,720,863 bytes) to `public/images/hero-consultation.webp` (139,282 bytes, 1341 √ó 1173, alpha retained), a 91.9% reduction. The source PNG remains in Downloads.
- Files changed: `components/LandingPage.tsx`, `app/globals.css`, `public/images/hero-consultation.webp`, `design.md`, `decisions.md`, `plan.md`, `updates.md`.
- Checks: `npm run lint`, `npm run typecheck`, `npm run build`, and `npm run qa` passed. Reviewed 1440px and 390px screenshots; QA covered seven widths, mobile dialog, form validation, attribution preview, and popup triggers.
- Decision: DEC-013. Next action: review the new hero and confirm the image's campaign-use/depicted-person consent before publishing; site-wide font selection under DEC-012 remains open.

### 2026-12-05 14:37 IST ‚Äî STARTED ‚Äî Codex ‚Äî Reference-matched hero

- Task: reshape the hero to match the supplied two-column dark reference and use the user's second image as its optimized right-side asset.
- Intended files: `components/LandingPage.tsx`, `app/globals.css`, `public/images/`, `design.md`, `decisions.md`, `plan.md`, and this log.
- Assumptions: retain the existing approved draft copy and booking behavior; the second chat image needs an accessible source file before exact conversion.

### 2026-12-05 14:23 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Reference-aligned font shortlist

- Reviewed the user's healthcare landing-page image and researched Sora, DM Sans, and Plus Jakarta Sans from their font sources.
- Proposed Sora + DM Sans as the closest two-font direction and Plus Jakarta Sans + DM Sans as a softer alternative; recorded DEC-012 as Proposed.
- Files changed: `decisions.md`, `updates.md`. Checks: source descriptions and current font loading reviewed; no frontend code changed, so visual QA follows selection.
- Next action: select the pair and implement it in the preview, then compare mobile and desktop typography against the reference.

### 2026-12-05 14:23 IST ‚Äî STARTED ‚Äî Codex ‚Äî Reference-aligned font shortlist

- Task: revise the font recommendation to fit the user's supplied healthcare landing-page image.
- Intended files: `decisions.md`, `updates.md`; assumption: this is a typography direction request, with implementation after choosing the pair.

### 2026-12-05 14:17 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Typography research

- Compared published typography guidance from Stanford Medicine, Cleveland Clinic, Revere Medical, and NHS England with Follicare's official-site typography and current preview.
- Recommended keeping Cormorant Garamond for display text and Montserrat for body and form UI as the brand-continuity option; identified Cormorant Garamond + Source Sans 3 and Source Serif 4 + Source Sans 3 as alternatives for review.
- Files changed: `updates.md` only. Checks: verified the current `next/font` loading and CSS roles; no code or visual changes to test. DEC-009 remains accepted and unchanged.
- Next action: user selects a pairing; then update the typography tokens and verify mobile and desktop text, especially the appointment form.

### 2026-12-05 14:17 IST ‚Äî STARTED ‚Äî Codex ‚Äî Typography research

- Task: research healthcare website typography and propose a two-font system for the Follicare landing page.
- Intended files: `updates.md` only; no page styling changes during research.
- Assumption: DEC-009 remains the approved preview typography until the user selects a new direction.

### 2026-12-05 ‚Äî COMPLETED ‚Äî opencode ‚Äî Follicare logo as favicon

- Generated `app/icon.png` (512√ó512) and `app/apple-icon.png` (180√ó180) from `public/images/logo.png`, centered on the brand paper background (`#fffdfb`) because the source logo is transparent and would vanish on dark tab bars.
- Next.js App Router emits `<link rel="icon" sizes="512x512">` and `<link rel="apple-touch-icon" sizes="180x180">` automatically.
- Checks: `npm run build` passes and both icon routes are generated.

### 2026-12-05 ‚Äî COMPLETED ‚Äî opencode ‚Äî Themed vertical scrollbar

- Styled the vertical scrollbar to the brand palette in `app/globals.css`: gold thumb (`--color-gold`) on a paper track (`--color-paper-2`), gold-deep on hover, thin width, rounded thumb.
- Applied to both the page root (`html`) and the scrollable dialog (`.dialog-inner`) for Firefox via `scrollbar-color`/`scrollbar-width`, with `::-webkit-scrollbar` for WebKit/Blink.
- Checks: `npm run lint` and `npm run typecheck` pass.

### 2026-12-05 ‚Äî COMPLETED ‚Äî opencode ‚Äî Installed Lenis smooth scroll

- Installed `lenis@1.3.30` and added `components/SmoothScroll.tsx` wrapping the app in `ReactLenis` (`root`, `lerp 0.1`, `smoothWheel`, `anchors`, `respectReducedMotion`).
- Wrapped page content with `SmoothScroll` in `app/layout.tsx`.
- Checks: `npm run typecheck`, `npm run lint`, and `npm run build` all pass.
- Decision: `DEC-011`.
- Next: none for this task; continue the pending Phase 2 review items.

### 2026-12-05 01:46 IST ‚Äî STARTED ‚Äî Codex ‚Äî Frontend landing page and brand system

- Task: build the Next.js frontend preview from the PDF and the official site, with Hallmark in the local workflow.
- Intended files: app source and assets, brand/design documentation, `.gitignore`, `plan.md`, `decisions.md`, and this log.
- Assumptions: frontend only; valid form input must never imply an enquiry was sent; official-site assets remain pending publication approval.

### 2026-12-05 01:23 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Initialized shared Claude/Codex workflow

- Created `AGENTS.md` as the canonical cross-agent workflow and handoff guide.
- Created `CLAUDE.md` to import and point Claude Code to `AGENTS.md`.
- Created `plan.md` with the extracted PDF requirements, source-derived clinic facts, open inputs, phased delivery plan, exit criteria, and global acceptance criteria.
- Created `decisions.md` with the initial source, workflow, architecture, content-safety, and unresolved-hours decisions.
- Reviewed `Landing Page Spec.pdf` and extracted both pages locally.
- Reviewed the supplied official website and attempted to access both supplied Instagram profiles; automated Instagram access was unavailable, so manual visual review remains open.
- Found a clinic-hours conflict: the official contact page lists Sunday as closed, while a treatment page lists Sunday by appointment only. No assumption was made.
- Initialized the repository's shared Trail map. The repository currently contains documentation and no parseable code nodes.
- Checks: confirmed the source inventory, PDF extraction, reference URLs, and consistency of the four form placements and five visible fields plus consent/attribution requirements.
- Decisions: `DEC-001` through `DEC-007`.
- Next: owner/client confirmation of the Phase 0 open inputs in `plan.md`, followed by approved copy and responsive wireframes.

### 2026-12-05 20:07 IST ‚Äî STARTED ‚Äî Codex ‚Äî Recreate hero pill star

- Task: replace the hero pill emoji with a transparent, tightly cropped, scalable SVG based on the supplied star reference.
- Intended files: public/images/star.svg, components/LandingPage.tsx, app/globals.css, design.md, plan.md, decisions.md, and this log.
- Assumption: the supplied star reference is visual direction for the icon; the existing 50+ Happy Patients copy stays in preview pending claim approval.


### 2026-12-05 20:08 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Recreated hero pill star

- Recreated the supplied rounded yellow star as a 325-byte transparent SVG with a tight 100 √ó 96 viewBox, and replaced the emoji in the 50+ Happy Patients pill.
- Files changed: public/images/star.svg, components/LandingPage.tsx, app/globals.css, design.md, plan.md, decisions.md, and updates.md.
- Checks: npm run lint and npm run typecheck passed; npm run qa passed across seven widths and desktop viewport heights. Visually reviewed the 390px and 1440px screenshots; the star and pill render cleanly.
- Decision: DEC-029. Next: confirm the 50+ Happy Patients claim before publication; continue the pending Phase 0 launch inputs in plan.md.


### 2026-12-05 20:15 IST ó STARTED ó Codex ó Concern card carousel

- Task: replace the four-row concern list with a responsive photo-card carousel based on the supplied reference.
- Intended files: components/LandingPage.tsx, app/globals.css, public/images concern assets, design.md, plan.md, decisions.md, and this log.
- Assumption: the reference guides layout and photo treatment; existing draft service topics remain until clinic content approval.


### 2026-12-05 20:20 IST ó COMPLETED ó Codex ó Refined concern card carousel

- Replaced the four numbered service rows with four image cards and applied the follow-up direction: arrows at the left and right of the carousel, faded edges, no visible scrollbar, card counts, or helper text. Each card opens the shared appointment dialog.
- Files changed: components/LandingPage.tsx, app/globals.css, public/images/concern-*.webp, design.md, plan.md, decisions.md, and updates.md.
- Checks: npm run lint, npm run typecheck, and npm run qa passed; targeted Chrome checks at 390px and 1440px confirmed both arrows, hidden scrollbar, edge mask, removed labels, and card-to-dialog behavior. Visually reviewed section screenshots at both widths.
- Decision: DEC-030. Next: review generated card imagery and draft card wording with the clinic before publication; continue the remaining Phase 0 and launch inputs in plan.md.


### 2026-12-05 20:21 IST ó STARTED ó Codex ó Correct carousel controls

- Task: remove the carousel edge fade and move plain arrowhead controls into dedicated left and right gutters beside the cards.
- Intended files: components/LandingPage.tsx, app/globals.css, decisions.md, design.md, and this log.
- Assumption: arrows should have no line shafts or decorative circles; each remains a 48px touch target.


### 2026-12-05 20:23 IST ó COMPLETED ó Codex ó Corrected carousel controls

- Removed the carousel edge fade and replaced line-shaft arrows with plain chevrons in dedicated left and right gutters. Kept the scrollbar hidden and adjusted card height at narrow phone widths so copy fits.
- Files changed: components/LandingPage.tsx, app/globals.css, decisions.md, design.md, and updates.md.
- Checks: npm run lint, npm run typecheck, and npm run qa passed. Targeted Chrome checks at 320px, 390px, and 1440px confirmed opaque edges, gutter placement, hidden scrollbar, and working right navigation. Visually reviewed screenshots at all three widths.
- Decision: DEC-031 supersedes DEC-030 for controls and edge treatment. Next: review generated card imagery and draft card wording with the clinic before publication; continue Phase 0 launch inputs.


### 2026-12-06 00:43 IST ó STARTED ó Codex ó Move carousel arrows outside card width

- Task: let the card track span the full section container and position plain chevrons in the surrounding page gutters.
- Intended files: app/globals.css, design.md, decisions.md, and updates.md.
- Assumption: the existing section container margins define the card edges; the arrows remain separate from the track.


### 2026-12-06 00:45 IST ó COMPLETED ó Codex ó Moved carousel arrows outside card width

- Restored the card track to the full section container width and positioned the plain chevrons in the surrounding blank page gutters. Kept the scrollbar hidden and card edges opaque.
- Files changed: app/globals.css, design.md, decisions.md, and updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and npm run qa against the production build passed. Targeted Chrome geometry checks at 320px, 390px, 768px, and 1440px confirmed track edges match the container, chevron icons sit outside the track, and the right control scrolls. Visually reviewed 390px and 1440px screenshots.
- Decision: DEC-032 supersedes DEC-031 for arrow placement. Next: review generated card imagery and draft card wording with the clinic before publication; continue the pending Phase 0 launch inputs.


### 2026-12-06 04:56 IST ó STARTED ó Codex ó Simplify concern cards

- Task: remove the divider above Discuss this concern and the card subheadings across the carousel.
- Intended files: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, and updates.md.
- Assumption: the supplied screenshot shows one card, but the request applies to the shared card design.


### 2026-12-06 04:59 IST ó COMPLETED ó Codex ó Simplified concern cards

- Removed all four card subheadings and the divider above Discuss this concern; card actions still open the shared appointment dialog.
- Files changed: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, and updates.md.
- Checks: npm run lint, npm run typecheck, and npm run build passed. Production QA passed at seven widths. Focused Chrome inspection at 390px and 1440px confirmed four cards, no detail elements, no action border, no horizontal overflow, and clear title/action spacing; screenshots reviewed.
- Decision: DEC-033. Next: continue Phase 0 content and image approval before publication; Phase 2 stakeholder review remains open.


### 2026-12-06 05:24 IST ó STARTED ó Codex ó Restyle and populate homepage FAQs

- Task: match the supplied two-column FAQ reference in Follicare's colors and include all five FAQ topics found in the official homepage FAQ structured data.
- Intended files: components/LandingPage.tsx, app/globals.css, design.md, plan.md, decisions.md, and updates.md.
- Assumptions: the linked homepage defines the FAQ scope; medical answers are paraphrased as preview copy and remain subject to clinic approval.


### 2026-12-06 05:27 IST ó COMPLETED ó Codex ó Restyled and populated homepage FAQs

- Replaced the three preview-only form FAQs with all five topics from the official homepage FAQPage structured data. Paraphrased answers to avoid unapproved result timelines and pain guarantees. Matched the supplied two-column reference in the Follicare palette with numbered, rounded native accordions.
- Files changed: components/LandingPage.tsx, app/globals.css, design.md, plan.md, decisions.md, and updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and production npm run qa passed. Targeted Chrome checks at 320px, 390px, and 1440px confirmed five items, 64px minimum summary height, correct one/two-column layouts, no horizontal overflow, and mouse/keyboard accordion behavior. Reviewed 390px and 1440px section screenshots.
- Decision: DEC-034. Next: have the clinic approve final FAQ wording and other Phase 0 content before publication.


### 2026-12-06 05:28 IST ó STARTED ó Codex ó Restore exact homepage FAQ copy

- Task: replace the paraphrased FAQ questions and answers with the exact official homepage FAQ text, preserving the accordion design.
- Intended files: components/LandingPage.tsx, design.md, plan.md, decisions.md, and updates.md.
- Assumption: the five FAQPage entries on the linked homepage are the intended FAQ set; this remains a frontend preview pending clinic content approval.


### 2026-12-06 05:30 IST ó COMPLETED ó Codex ó Restored exact homepage FAQ copy

- Replaced all paraphrased FAQ questions and answers with the five verbatim entries in the official homepage FAQPage structured data. Preserved the accordion layout and Follicare colors.
- Files changed: components/LandingPage.tsx, design.md, plan.md, decisions.md, and updates.md.
- Checks: parsed a fresh homepage response and compared every local question and answer string exactly; all five matched. npm run lint, npm run typecheck, npm run build, and production npm run qa passed. Focused Chrome checks at 320px, 390px, and 1440px passed for wrapping, no overflow, single-open behavior, and keyboard interaction; mobile and desktop screenshots reviewed.
- Decision: DEC-035 supersedes DEC-034's copy choice. Next: clinic to approve the homepage's medical and result claims before publication; other Phase 0 launch inputs remain open.


### 2026-12-06 05:34 IST ó STARTED ó Codex ó Ease FAQ accordion motion

- Task: replace instant FAQ expansion with smooth, restrained open/close motion and eased arrow rotation.
- Intended files: components/LandingPage.tsx, app/globals.css, design.md, plan.md, decisions.md, and updates.md.
- Assumption: keep one FAQ open at a time, the first open initially, and all five official questions and answers unchanged.


### 2026-12-06 05:36 IST ó COMPLETED ó Codex ó Eased FAQ accordion motion

- Replaced instant native FAQ disclosure with linked button/panel controls. Added 420 ms eased height and chevron motion plus a subtle answer reveal; kept one item open at a time and preserved the exact five FAQ texts.
- Files changed: components/LandingPage.tsx, app/globals.css, design.md, plan.md, decisions.md, and updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and production npm run qa passed. Targeted Chrome checks at 320px, 390px, and 1440px measured intermediate opening and closing heights, verified keyboard and aria-expanded behavior, and found no horizontal overflow. Reduced-motion emulation shortened transitions to 0.01 ms; mobile and desktop screenshots reviewed.
- Decision: DEC-036. Next: clinic approval of FAQ medical claims remains required before publication; other Phase 0 launch inputs remain open.


### 2026-12-06 05:44 IST ó STARTED ó Codex ó Start FAQs collapsed

- Task: keep every FAQ answer closed on initial load while preserving the eased accordion behavior.
- Intended files: components/LandingPage.tsx, plan.md, decisions.md, design.md, and updates.md.
- Assumption: the request applies to all five FAQ items, with none selected initially.


### 2026-12-06 05:45 IST ó COMPLETED ó Codex ó Started FAQs collapsed

- Set the FAQ state to no open item on initial load; opening and closing still use the existing eased animation and exact site copy.
- Files changed: components/LandingPage.tsx, plan.md, decisions.md, design.md, and updates.md.
- Checks: npm run lint, npm run typecheck, and npm run build passed. Production Chrome checks at 390px and 1440px confirmed all five answers start closed, then the first opens and closes correctly.
- Decision: DEC-037. Next: clinic approval of FAQ claims and remaining Phase 0 inputs before publication.


### 2026-12-06 05:46 IST ó STARTED ó Codex ó Put clinic map beside booking form

- Task: reshape Book Your Appointment into the supplied map-left/form-right composition in Follicare colors.
- Intended files: components/LandingPage.tsx, app/globals.css, design.md, plan.md, decisions.md, and updates.md.
- Assumptions: use the official contact page's draft address in one map; preserve the shared appointment form and put it before the map on narrow screens.


### 2026-12-06 05:51 IST ó COMPLETED ó Codex ó Paired clinic map with booking form

- Rebuilt the booking section as a Google Maps embed on the left and the shared appointment form in a rounded card on the right. Added a clinic address overlay and directions link, paired the first two form fields on wider screens, and put the form first on narrow screens.
- Files changed: components/LandingPage.tsx, app/globals.css, design.md, plan.md, decisions.md, and updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and production npm run qa passed, including embedded-form validation. Chrome checks at 390px and 1440px confirmed map rendering, address/directions, correct form/map order, equal desktop column heights, and no horizontal overflow; screenshots reviewed.
- Decision: DEC-038. Next: confirm the clinic address and Google Maps/privacy handling before publication; other Phase 0 launch inputs remain open.


### 2026-12-06 06:09 IST ó STARTED ó Codex ó Rebuild the footer from reference

- Task: adapt the supplied three-part dark footer reference to Follicare's palette and existing appointment flow.
- Intended files: components/LandingPage.tsx, app/globals.css, design.md, plan.md, decisions.md, and updates.md.
- Assumptions: use the official logo, site-listed contact/social links, section navigation, and a booking action in the right column; no newsletter endpoint is available in this preview.


### 2026-12-06 06:12 IST ó COMPLETED ó Codex ó Rebuilt the footer from reference

- Replaced the compact footer with brand, social/contact, and navigation/booking columns plus a separated legal row and back-to-top link. Used the existing Follicare palette and logo; the booking action opens the shared form.
- Files changed: components/LandingPage.tsx, app/globals.css, design.md, plan.md, decisions.md, and updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and production npm run qa passed. Chrome checks at 320px, 390px, 768px, and 1440px verified responsive columns, no horizontal overflow, official-site social URLs, footer navigation, and booking-dialog behavior; mobile and desktop screenshots reviewed.
- Decision: DEC-039. Next: confirm contact/social details and privacy links before publication; other Phase 0 launch inputs remain open.



### 2026-12-06 12:14 IST ‚Äî STARTED ‚Äî Codex ‚Äî Mark clinic on booking map

- Task: add a visible clinic location pointer to the existing map in the booking section.
- Intended files: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, and updates.md.
- Assumption: retain the official-site address and existing directions link as preview content; the clinic must confirm the location before publication.


### 2026-12-06 12:18 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Marked clinic on booking map

- Added a brand-colored pointer over the map centered on the clinic address query; retained the address card and directions link. Increased phone map height so the pointer stays visible above the card at narrow widths.
- Files changed: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, and updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and production npm run qa passed. Chrome checks at 320px, 390px, and 1440px confirmed the pin is inside the map, clear of the address card, the directions link remains, and there is no horizontal overflow. Reviewed the loaded 390px map screenshot.
- Decision: DEC-040. Next: clinic to confirm precise address/map placement and third-party map/privacy handling before publication; existing Phase 0 launch approvals remain open.


### 2026-12-06 12:19 IST ‚Äî STARTED ‚Äî Codex ‚Äî Use Google Maps place marker

- Task: replace the decorative map pin with the clinic‚Äôs own Google Maps marker and place information, matching the supplied reference.
- Intended files: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, and updates.md.
- Assumption: preserve the existing booking-section layout and form; use the official-site location data for the preview.


### 2026-12-06 12:24 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Used Google Maps clinic marker

- Replaced the decorative pointer and address overlay with a Google Maps embed of the named clinic listing. The embed shows Google‚Äôs red marker and native place panel on desktop; phone widths show the red marker and listing label in Google‚Äôs compact map UI. Removed the color filter.
- Files changed: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, and updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and production npm run qa passed. Chrome screenshots at 320px, 390px, and 1440px confirmed the native marker and no horizontal overflow; the named place panel was verified in the desktop embed.
- Decision: DEC-041 supersedes DEC-040 and DEC-038‚Äôs map presentation. Next: clinic to confirm its Google listing, address, and third-party map/privacy handling before publication; other Phase 0 approvals remain open.

### 2026-12-06 13:02 IST ó STARTED ó Codex ó Redesign doctor section with transparent portrait

- Task: cut out and upscale the first Dr. Sushil Singh photograph, then match the supplied dark About section composition.
- Intended files: public/images/doctor-cutout.png, components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, design.md, and updates.md.
- Assumptions: preserve the doctor's face, pose, clothing, and existing approved preview copy/action; use the supplied reference as layout direction.


### 2026-12-06 13:08 IST ó COMPLETED ó Codex ó Rebuilt doctor introduction with transparent cutout

- Replaced the text-only doctor section with the supplied dark-panel composition, placing the transparent Dr. Singh cutout at the bottom right on desktop and below the copy on mobile. Kept the existing appointment action and draft copy.
- Files changed: public/images/doctor-cutout.webp, components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, design.md, and updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and production npm run qa passed. Reviewed Chrome captures of the doctor section at 390px and 1440px; no horizontal overflow across the seven QA widths. Asset is 1145 ◊ 1374 with alpha and 131,614 bytes.
- Decision: DEC-042. Next: obtain Dr. Singh's visual identity and campaign-use approval for the generated cutout before publication; remaining Phase 0 launch approvals still apply.


### 2026-12-06 13:19 IST ó STARTED ó Codex ó Make doctor portrait visibly cross the panel edge

- Task: correct the About section overlap so Dr. Singh visibly extends into the white space above the brown panel as in the clarified reference.
- Intended files: app/globals.css, plan.md, decisions.md, design.md, and updates.md.
- Assumption: preserve the same cutout, copy, and form action; make the overlap reliable at desktop and phone widths.


### 2026-12-06 13:21 IST ó COMPLETED ó Codex ó Made portrait pop above About panel

- Sized the desktop portrait from panel height and gave it an explicit overlap; moved the portrait before the copy on phones so its head also crosses the top edge. The image, doctor copy, and booking action remain the same.
- Files changed: app/globals.css, plan.md, decisions.md, design.md, and updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and production npm run qa passed. Chrome geometry at 390px, 768px, 900px, and 1440px confirmed 40px, 32px, 32px, and 50px overlap respectively, with no horizontal overflow. Reviewed full edge captures at 390px and 1440px.
- Decision: DEC-043 supersedes DEC-042 for portrait placement. Next: obtain Dr. Singh's visual identity and campaign-use approval for the cutout before publication; other Phase 0 blockers remain.


### 2026-12-06 13:27 IST ó STARTED ó Codex ó Add restrained backdrop behind doctor

- Task: add the reference-inspired rounded backdrop and one subtle dot accent behind Dr. Singh in the About section.
- Intended files: app/globals.css, plan.md, decisions.md, design.md, and updates.md.
- Assumption: use Follicare's existing warm palette, keep text unchanged, and preserve the portrait's visible pop above the brown panel.


### 2026-12-06 13:32 IST ó COMPLETED ó Codex ó Added doctor backdrop and dot accent

- Added a muted tan rounded CSS panel and one dotted accent behind the transparent portrait. Kept his head crossing into the white gap and left the doctor text and booking action unchanged. Adjusted intermediate-width copy spacing and the image sizes hint for a clear side-by-side layout.
- Files changed: app/globals.css, components/LandingPage.tsx, plan.md, decisions.md, design.md, and updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and production npm run qa passed. Chrome captures reviewed at 390px, 768px, and 1440px; geometry checked at 390, 701, 768, 900, 950, 1100, 1101, and 1440px with portrait overlap preserved and no horizontal overflow.
- Decision: DEC-044. Next: obtain Dr. Singh's visual identity and campaign-use approval for the cutout before publication; remaining Phase 0 launch inputs stay open.


### 2026-12-06 13:33 IST ó STARTED ó Codex ó Widen doctor backdrop around the cutout

- Task: give the tan rounded backdrop visible space on both sides of the doctor instead of letting the coat extend beyond it.
- Intended files: app/globals.css, plan.md, decisions.md, design.md, and updates.md.
- Assumption: keep the current portrait scale, head overlap, copy, and appointment action while making the backdrop responsive.


### 2026-12-06 13:37 IST ó COMPLETED ó Codex ó Gave doctor backdrop side padding

- Widened the tan rounded backdrop beyond the coat on both sides, preserved the head popping above it, and stacked the About section through 740px so the larger backdrop stays clear of the copy.
- Files changed: app/globals.css, plan.md, decisions.md, design.md, and updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and production npm run qa passed. Chrome captures reviewed at 390px, 701px, 741px, 768px, and 1440px. Geometry at 320, 390, 701, 740, 741, 768, 900, 1100, and 1440px confirmed side margins inside the backdrop, preserved head overlap, and no horizontal overflow.
- Decision: DEC-045 supersedes DEC-044 for backdrop width. Next: obtain Dr. Singh's visual identity and campaign-use approval for the cutout before publication; other Phase 0 inputs remain open.


### 2026-12-06 13:48 IST ó STARTED ó Codex ó Animate existing landing-page sections

- Task: implement the approved calm adaptation of the Pinterest motion reference on the current hero and page sections.
- Intended files: components/LandingPage.tsx, app/globals.css, scripts/qa.mjs, plan.md, decisions.md, design.md, and updates.md.
- Assumptions: no new sections or claims; keep booking controls and popup timing immediately usable; respect reduced motion and reveal content if JavaScript fails.


### 2026-12-06 13:53 IST ó COMPLETED ó Codex ó Animated existing landing-page sections

- Added a staged hero entrance and one-time scroll reveals for the concern, doctor, clinic, FAQ, booking, and footer groups. Preserved the doctor cutout position, carousel and FAQ interactions, fixed booking controls, and automatic popup timing. Reduced-motion and no-JavaScript visitors retain visible content; keyboard focus reveals pending content.
- Files changed: components/LandingPage.tsx, app/globals.css, scripts/qa.mjs, plan.md, decisions.md, design.md, and updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and production npm run qa passed. Chrome QA covered seven widths, hero and scroll animation, reduced motion, no-script visibility, popup timing, form behavior, and no horizontal overflow; 390px and 1440px hero screenshots reviewed.
- Decision: DEC-046. Next: stakeholder review of motion feel and remaining Phase 0 content/identity approvals before publication.



### 2026-12-06 13:56 IST ‚Äî STARTED ‚Äî Codex ‚Äî Strengthen landing-page motion

- Task: respond to feedback that the first animation pass feels too simple by adding distinct, more visible choreography to existing sections.
- Intended files: components/LandingPage.tsx, app/globals.css, scripts/qa.mjs, plan.md, decisions.md, design.md, and updates.md.
- Assumptions: follow the supplied Pinterest motion reference while preserving existing content, booking behavior, reduced-motion support, and the doctor's final pop-out placement.


### 2026-12-06 13:59 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Strengthened landing-page motion

- Replaced the uniform fade/rise with a line-wipe hero, directional image entrance, staggered concern cards and FAQ items, alternating section slides, and a doctor portrait rise/scale. Preserved the final portrait pop-out, appointment interactions, reduced-motion mode, and no-JavaScript visibility.
- Files changed: components/LandingPage.tsx, app/globals.css, scripts/qa.mjs, plan.md, decisions.md, design.md, and updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and production npm run qa passed. QA covered seven widths, animation variants and card staggering, reduced motion, no-script visibility, popup and form behavior, and no horizontal overflow. Chrome captures at 390px and 1440px confirmed the doctor still overlaps the panel by 40px and 50px respectively.
- Decision: DEC-047 supersedes DEC-046 for motion choreography. Next: stakeholder review of the stronger motion; Phase 0 identity, content, and campaign-use approvals remain before publication.


### 2026-12-06 14:01 IST ‚Äî STARTED ‚Äî Codex ‚Äî Fix disappearing services heading

- Task: reproduce and fix the services heading remaining hidden after the stronger scroll reveal.
- Intended files: app/globals.css, components/LandingPage.tsx if needed, scripts/qa.mjs, plan.md, decisions.md, design.md, and updates.md.
- Assumption: preserve the stronger motion in other sections and make service text reliably visible during normal scrolling and anchor navigation.


### 2026-12-06 14:05 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Fixed services reveal visibility

- Reproduced the hidden services heading at 1440px: clipping the observed element kept IntersectionObserver from firing. Moved headline and image-wipe clipping to inner content, leaving the observed elements visible to the observer. Added browser QA for the finished heading and clinic-image reveal.
- Files changed: app/globals.css, scripts/qa.mjs, plan.md, decisions.md, design.md, and updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and production npm run qa passed. Browser captures at 390px and 1440px show visible services text and cards; desktop heading reaches opacity 1 and clip-path inset(0px), with no horizontal overflow. Reduced-motion and no-JavaScript checks remain passing.
- Decision: DEC-048 amends the clipping implementation of DEC-047. Next: stakeholder review of the restored services reveal; Phase 0 content, identity, and image approvals remain before publication.

### 2026-12-06 14:06 IST ‚Äî STARTED ‚Äî Codex ‚Äî Speed up booking map

- Task: begin loading the Google map before the booking section reaches the viewport and remove its reveal delay.
- Intended files: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, updates.md.
- Assumption: keep the existing Google listing embed and frontend preview scope.


### 2026-12-06 14:09 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Started booking map earlier

- The Google Maps iframe stays lazy at the top of the page, then starts eagerly within 1800px of the viewport. Removed the map's one-second scroll reveal so it appears as soon as Google renders it.
- Files changed: components/LandingPage.tsx, app/globals.css, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and production npm run qa passed. Browser QA verified the lazy-to-eager switch on 390px mobile and 1440px desktop and confirmed the map has no reveal attribute. Google's own response time was not benchmarked.
- Decision: DEC-049. Next: review perceived map speed on a real mobile connection; remaining Phase 0 content and clinic approvals are still needed before publication.


### 2026-12-06 14:10 IST ‚Äî STARTED ‚Äî Codex ‚Äî Rework hero entrance from supplied frames

- Task: adapt the reference sequence to the existing Follicare hero: image established first, then pill and booking action, then a progressive headline and supporting copy.
- Intended files: components/LandingPage.tsx, app/globals.css, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Assumptions: preserve current copy, brand, image and appointment action; the reference screenshots are a motion guide, not new content.


### 2026-12-06 14:13 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Adapted reference hero sequence

- Replaced the hero line wipe and image slide with an already-visible image, early pill and booking button, eight staggered headline words, and later supporting copy. Kept existing Follicare copy and image. Reduced-motion mode shows all content immediately.
- Files changed: components/LandingPage.tsx, app/globals.css, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and production npm run qa passed. Browser QA verified exact word and button delays, reduced motion, no-JavaScript visibility, and seven widths. Reviewed final captures at 390px and 1440px with full text and image visible and no horizontal overflow.
- Decision: DEC-050 supersedes DEC-047's hero entrance only. Next: stakeholder review of the entrance pacing; remaining Phase 0 content and image approvals are required before publication.


### 2026-12-06 14:20 IST ó STARTED ó Codex ó Separate and animate hero image layers

- Task: create a static pale hero background and a separate doctor-patient foreground; ease the people into place and remove the awkward lower-left cutout edge shown in the comparison.
- Intended files: public/images/hero-*, components/LandingPage.tsx, app/globals.css, scripts/qa.mjs, plan.md, decisions.md, design.md, updates.md.
- Assumptions: preserve the current Follicare people and palette for the frontend preview; the reference controls crop and motion, not clinic claims or content.


### 2026-12-06 14:27 IST ó COMPLETED ó Codex ó Layered hero entrance and cleaner lower crop

- Generated and optimized a fixed pale panel and a separate transparent doctor-patient foreground from the supplied hero composite. Aligned and clipped the foreground at the panel bottom to remove the awkward hand/clipboard edge; the people now ease 10px horizontally and 28px upward into place over 850ms, while the panel stays still.
- Files changed: public/images/hero-panel.webp, public/images/hero-people.webp, components/LandingPage.tsx, app/globals.css, scripts/qa.mjs, plan.md, decisions.md, design.md, updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and production npm run qa passed using installed Chrome. QA checked seven widths, three desktop heights, static panel/animated foreground, reduced motion, no horizontal overflow, and existing booking behavior. Reviewed 1440px desktop and 390px phone screenshots. Trail refreshed after edits.
- Decision: DEC-051; DEC-050 remains for headline pacing. Next: stakeholder review of the new hero crop and motion; generated-image fidelity, depicted identities, and campaign-use consent must be confirmed before publication.


### 2026-12-06 14:28 IST ó STARTED ó Codex ó Correct hero foreground direction

- Task: change the doctor-patient entrance to a straight bottom-to-top slide with no horizontal movement.
- Intended files: app/globals.css, scripts/qa.mjs, decisions.md, design.md, updates.md.
- Assumption: preserve the fixed panel, final crop, 28px travel, and 850ms easing.


### 2026-12-06 14:30 IST ó COMPLETED ó Codex ó Corrected hero slide to bottom-to-top

- Removed the foreground's horizontal translation. The doctor-patient layer now rises straight up by 28px into the fixed panel; its final crop and reduced-motion behavior are unchanged.
- Files changed: app/globals.css, scripts/qa.mjs, plan.md, decisions.md, design.md, updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and production npm run qa passed. Browser QA checks the actual animation keyframes for zero horizontal travel and the existing responsive and booking behavior. Trail refreshed.
- Decision: DEC-052 supersedes DEC-051's motion direction. Next: stakeholder review of the corrected motion; generated-image fidelity, identities, and campaign-use consent remain publication checks.


### 2026-12-06 14:31 IST ó STARTED ó Codex ó Close hero panel edge gaps

- Task: remove visible pale gaps at the foreground's right and bottom edges so the people appear seated inside the fixed panel during their upward entrance.
- Intended files: app/globals.css, scripts/qa.mjs, plan.md, decisions.md, design.md, updates.md.
- Assumption: retain the current generated assets, vertical-only motion, and clipboard overlap on the left.



### 2026-12-06 14:40 IST ‚Äî STARTED ‚Äî Claude Code ‚Äî Finish hero panel edge-gap fix

- Task: continue Codex's unfinished 14:31 task; make the doctor-patient foreground read as sitting inside the fixed pale panel (no pale slivers at right/bottom, rounded lower-right corner respected) at all hero sizes.
- Intended files: public/images/hero-people.webp, app/globals.css, scripts/qa.mjs, plan.md, decisions.md, design.md, updates.md.
- Assumption: keep vertical-only 28px/850ms rise, clipboard overlap on the left, and existing assets' look.


### 2026-12-06 14:58 IST ‚Äî COMPLETED ‚Äî Claude Code ‚Äî Hero people now sit inside the panel

- Finished Codex's 14:31 task. Root causes: (1) the people cutout stopped about 4 artwork px short of the panel's right and bottom edges; (2) the interim CSS stretch (`object-fit: fill`, +12px/+8px) distorted the figures. On height-capped viewports (e.g. 1440√ó700) the panel was letterboxed while the people filled the frame, so the people spilled past the box.
- Fix: extended the figures' right and bottom edge pixels past the panel edges in a new asset `hero-people-seated.webp`, smoothing the colour and tapering the shoulder; the original is backed up at .tools/asset-backup/hero-people.pre-extrude.webp. The stretch was removed. The clip was re-measured to sit just outside the panel edges with the matching ~82px corner. The frame is now width-capped so it always keeps the 1341:1173 ratio. The asset was renamed because a running Next server keeps optimised images in memory under the old URL.
- Files changed: public/images/hero-people-seated.webp (replaces hero-people.webp), components/LandingPage.tsx, app/globals.css, scripts/qa.mjs, plan.md, decisions.md, design.md, updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and npm run qa against `next start` on :3100 all passed. QA now also asserts that the frame, panel and people rectangles match and the frame keeps the artwork ratio at 1440√ó900, 1440√ó700, 1280√ó800 and 390√ó844. Visual review: zoomed corner captures at those sizes show no pale rim; a mid-rise frame (250ms) shows the people clipped at the box bottom.
- Note: the default CHROME_PATH in scripts/qa.mjs points to a missing Playwright Chromium; QA was run with CHROME_PATH set to the installed Chrome.
- Decision: DEC-053 (implementation note added). Next: stakeholder review of the hero entrance on a real phone. Generated-image fidelity, depicted identities and campaign-use consent are still publication checks.


### 2026-12-06 15:05 IST ‚Äî STARTED ‚Äî Claude Code ‚Äî Deepen hero people slide-in

- Task: start the doctor-patient rise 30% of the image height lower (was 28px), still vertical-only.
- Intended files: app/globals.css, scripts/qa.mjs, plan.md, decisions.md, design.md, updates.md.


### 2026-12-06 15:12 IST ‚Äî COMPLETED ‚Äî Claude Code ‚Äî Hero people rise from 30% lower

- Changed the hero-people-settle start from 28px to 30% of the layer's height (‚âà170px desktop, ‚âà94px phone). Still vertical-only, 850ms ease-out, 100ms delay, clipped at the panel bottom.
- Files changed: app/globals.css, scripts/qa.mjs (the start offset is now sampled from the live animation, because DOMMatrix cannot parse % keyframes), plan.md, decisions.md, design.md, updates.md.
- Checks: lint, typecheck, build, and QA on next start :3100 passed; the 250ms frame was reviewed visually.
- Decision: DEC-054 (supersedes DEC-052 travel distance). Next: review the pacing on a real phone; if the larger move feels rushed, lengthen the 850ms duration.


### 2026-12-06 15:20 IST ‚Äî COMPLETED ‚Äî Claude Code ‚Äî Hero people emerge slowly from fully hidden

- The user replaced the 30% request: the rise now starts at 110% (fully hidden below the panel's bottom clip) and takes 2200ms with cubic-bezier(0.33, 0, 0.15, 1): soft start, long gentle landing, no overshoot. The 100ms delay is kept, and `will-change: transform` was added. Motion is still vertical-only; reduced motion is unchanged.
- Files changed: app/globals.css, scripts/qa.mjs (start offset checked with ¬±1px tolerance; end sampled at 2300ms), plan.md, decisions.md, design.md, updates.md.
- Checks: lint, typecheck, build, and QA on next start :3100 passed. Frames at 300/700/1200/1800ms were reviewed: the people emerge from inside the box with no jump.
- Decision: DEC-055 supersedes DEC-054. Next: feel-check on a real phone; tune duration (2.2s) if it reads too slow for ad traffic.


### 2026-12-06 15:28 IST ‚Äî COMPLETED ‚Äî Claude Code ‚Äî Hero people: subtle short settle

- Per the user, DEC-055 was too slow and started too low. The people now start ~90% visible (10% offset) and settle straight up over 1200ms with cubic-bezier(0.25, 0.6, 0.3, 1), a soft ease-out with no overshoot, after a 100ms delay.
- Files changed: app/globals.css, scripts/qa.mjs, plan.md, decisions.md, design.md, updates.md.
- Checks: lint, typecheck, build, and QA on next start :3100 (see the result above in this session).
- Decision: DEC-056 supersedes DEC-055. Next: feel-check on a real phone.

### 2026-12-06 17:20 IST ‚Äî STARTED ‚Äî Codex ‚Äî Match intro motion and loop services cards

- Task: apply the hero supporting sentence's fade-and-lift entrance to the services intro, and move service cards continuously from right to left in a seamless loop.
- Intended files: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, updates.md; relevant QA only if needed.
- Assumptions: retain existing card links, arrows, manual touch scrolling, and reduced-motion behavior.

### 2026-12-06 17:24 IST ‚Äî STARTED ‚Äî Codex ‚Äî Optimize clinic reception image

- Task: convert the image beside Visit Follicare in Kolkata to an efficient web format and update its page reference.
- Intended files: public/images/clinic.*, components/LandingPage.tsx, plan.md, decisions.md, updates.md.
- Assumption: preserve the 936√ó806 composition and visible quality; retain the original in the ignored asset backup directory.


### 2026-12-06 17:25 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Services intro motion and continuous carousel

- Changed: the services heading and paragraph now reveal with the hero supporting text's fade-and-lift timing. Service cards move continuously from right to left and wrap across repeated sets. Existing arrows, touch scrolling, card appointment actions, and reduced-motion behavior remain available; movement pauses during pointer/focus interaction and while offscreen.
- Files changed: components/LandingPage.tsx, app/globals.css, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and npm run qa against next start on :3100 passed. QA covers carousel movement, wrap boundary, accessible card count, and reduced motion. Captured and reviewed services at 390px and 1440px; no horizontal page overflow.
- Decision: DEC-057. Next: stakeholder feel-check on a real phone. This task has no additional blocker; the broader launch checks in plan.md remain open.

### 2026-12-06 17:28 IST ‚Äî STARTED ‚Äî Codex ‚Äî Tune services into an unmistakable marquee

- Task: make the existing right-to-left card loop read clearly as a continuous marquee.
- Intended files: components/LandingPage.tsx, app/globals.css, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Assumption: retain appointment actions, manual controls, and reduced-motion support. Another agent has marked LandingPage.tsx active for clinic image optimization; do not edit that file until its handoff is recorded.

### 2026-12-06 17:32 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Optimize clinic reception image

- Converted public/images/clinic.jpg (117,232 bytes) to public/images/clinic.avif (29,469 bytes, 75% smaller) at the same 936√ó806 dimensions, and updated the clinic section reference. The original JPEG is backed up at ignored .tools/asset-backup/clinic.original.jpg. Compared both images visually; the clinic photo remains clear.
- Files changed: public/images/clinic.avif (replaces clinic.jpg), components/LandingPage.tsx, design.md, plan.md, decisions.md, updates.md.
- Checks: Sharp metadata confirmed dimensions and format; npm run typecheck and npm run build passed; Trail found the single updated code reference. Desktop and mobile use the same responsive image element, with no layout dimension change.
- Decision: DEC-058. Next: the concurrent marquee task may resume editing LandingPage.tsx. Broader frontend QA and campaign-use image approval remain open in plan.md.


### 2026-12-06 17:34 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Services marquee pace

- Changed: increased the existing continuous right-to-left services loop from 35 to 80 px/s so it reads clearly as a marquee. The seamless wrap, manual arrows/touch controls, card appointment actions, and reduced-motion pause remain in place.
- Files changed: components/LandingPage.tsx, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and npm run qa against next start on :3100 passed. QA now measures visible movement over 500 ms and still checks seamless wrap and reduced motion.
- Decision: DEC-059 refines DEC-057. Next: real-phone feel-check of marquee speed; broader launch checks remain open in plan.md.

### 2026-12-06 17:37 IST ‚Äî STARTED ‚Äî Codex ‚Äî Resume marquee after arrow use

- Task: keep both carousel arrows working and resume the marquee automatically after each smooth arrow scroll completes.
- Intended files: components/LandingPage.tsx, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Assumption: hovering or keyboard focus on a card may pause motion, but resting on an arrow must not hold the marquee stopped.

### 2026-12-06 17:42 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Marquee resumes after either arrow

- Changed: arrow clicks pause the marquee for the smooth one-card scroll, then the continuous right-to-left motion resumes even while the arrow stays hovered or focused. Card-track hover/focus still pauses movement. Moved the desktop/tablet right arrow clear of the fixed booking tab and gave both arrows matching circular controls.
- Files changed: components/LandingPage.tsx, app/globals.css, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Checks: npm run lint, npm run typecheck, and npm run build passed. Browser QA against next start on :3100 passed after the behavior and right-arrow placement changes; it clicks both arrows with a real pointer, verifies their scroll directions and marquee restart, and checks the existing mobile/desktop flows. A final build passed after matching the left arrow's styling. Desktop screenshot and hit testing confirm the right arrow is unobstructed.
- Decision: DEC-060. Next: real-phone feel-check; broader launch checks remain open in plan.md.

### 2026-12-06 17:43 IST ‚Äî STARTED ‚Äî Codex ‚Äî Simplify services carousel entrance

- Task: replace the cards' staggered rise, tilt, and scale appearance with one smooth fade-in for the carousel.
- Intended files: app/globals.css, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Assumption: the marquee's steady movement and both arrow interactions stay as implemented.

### 2026-12-06 17:45 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Services carousel fades in smoothly

- Changed: removed the cards' individual staggered rise, tilt, and scale entrance. The whole carousel now uses one 900 ms opacity fade as it enters view; the marquee movement and arrows are unchanged.
- Files changed: app/globals.css, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and npm run qa against next start on :3100 passed. Browser checks at 390px and 1440px confirmed full final opacity, no card transform, and moving cards; reduced-motion and arrow checks remain in QA.
- Decision: DEC-061. Next: real-phone feel-check; broader launch checks remain open in plan.md.

### 2026-12-06 17:45 IST ‚Äî STARTED ‚Äî Codex ‚Äî Match doctor, clinic, and FAQ text entrances to hero sentence

- Task: apply the hero supporting sentence's fade-and-lift motion to the complete doctor, clinic, and FAQ intro text blocks.
- Intended files: components/LandingPage.tsx, app/globals.css, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Assumption: keep each block's current copy, action, layout, and scroll-triggered timing context; preserve reduced-motion and no-JavaScript visibility.

### 2026-12-06 17:48 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Match three copy blocks to hero lede motion

- Changed: doctor introduction, clinic visit information, and FAQ intro now reveal as complete blocks with the hero sentence's 34px upward fade, 720 ms duration, and ease-out curve. Removed their sideways slides and the clinic copy's extra delay. Copy, actions, layout, and other section motion remain intact.
- Files changed: components/LandingPage.tsx, app/globals.css, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and npm run qa against next start on :3100 passed. QA verifies all three blocks start hidden at the correct offset, use the requested timing, and finish visible; responsive, reduced-motion, and no-script checks passed.
- Decision: DEC-062. Next: real-phone feel-check; broader launch checks remain open in plan.md.

### 2026-12-06 17:56 IST ‚Äî STARTED ‚Äî Codex ‚Äî Restore plain carousel arrows

- Task: undo the unsolicited circular arrow styling while keeping both arrows clickable and the marquee resuming after use.
- Intended files: app/globals.css, plan.md, decisions.md, updates.md; relevant QA if placement changes.
- Assumption: retain the original plain chevron treatment and place the right control in a clear gutter beside the cards.

### 2026-12-06 17:59 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Restore plain carousel arrows

- Changed: removed the unsolicited circular backgrounds and shadows. Both arrows are again plain transparent chevrons. A 48px right gutter on desktop/tablet keeps the original right-chevron placement clickable beside the fixed booking tab; marquee restart behavior remains unchanged.
- Files changed: app/globals.css, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and npm run qa against next start on :3100 passed. QA checks transparent, shadow-free, unobstructed arrows and clicks both directions while verifying marquee restart. Reviewed 390px and 1440px screenshots; no horizontal overflow.
- Decision: DEC-063 supersedes DEC-060's arrow styling only. Next: real-phone feel-check; broader launch checks remain open in plan.md.

### 2026-12-06 18:00 IST ‚Äî STARTED ‚Äî Codex ‚Äî Restore full-width carousel and outside arrows

- Task: remove the extra right gutter so service cards reach the section's left and right margins, with plain chevrons beyond the card track on both sides.
- Intended files: app/globals.css, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Assumption: keep the marquee and arrow interaction behavior; ensure the right arrow remains clickable beside the fixed booking tab.

### 2026-12-06 18:05 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Full-width services carousel with outside arrows

- Changed: removed the added 48px right gutter so the service card track fills the section container from left to right. Restored the plain right chevron's original outside position on desktop, with responsive outside placement on tablet and phone. Positioned the fixed booking tab above the carousel control at the supplied viewing size so it no longer covers the arrow.
- Files changed: app/globals.css, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and npm run qa against next start on :3100 passed. QA measures track-to-container alignment and chevron placement at seven widths, checks the 792px right arrow against the booking tab, and still verifies arrow clicks and marquee restart. Reviewed 792px and 1440px screenshots; no horizontal overflow.
- Decision: DEC-064 supersedes DEC-063's right-gutter choice. Next: real-device feel-check; broader launch checks remain open in plan.md.

### 2026-12-06 18:18 IST ‚Äî STARTED ‚Äî Codex ‚Äî Straddle doctor backdrop with dot grid

- Task: move the existing dotted grid right so it crosses the tan rounded backdrop edge, with visible dots on both the tan and dark panel.
- Intended files: app/globals.css, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Assumption: preserve the doctor image, backdrop size/color, and content; keep the dot motif within the viewport at phone and tablet widths.

### 2026-12-06 18:22 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Doctor dots straddle the tan backdrop

- Changed: moved the existing dotted grid right so it sits partly over the tan rounded backdrop and partly over the dark doctor panel. At tablet widths, moved the portrait 1rem left and narrowed the motif slightly to keep it fully visible without crowding copy. The image, backdrop, and content remain the same.
- Files changed: app/globals.css, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and npm run qa against next start on :3100 passed. QA verifies the dots cross the backdrop edge and stay in the viewport at seven widths, with no horizontal overflow. Reviewed 390px, 768px, and 1440px captures.
- Decision: DEC-065. Next: real-device visual review; broader launch checks remain open in plan.md.

### 2026-12-06 18:23 IST ‚Äî STARTED ‚Äî Codex ‚Äî Bottom-up FAQ and media reveals

- Task: replace the FAQ questions' rightward entrance with a staggered bottom-up reveal; make the clinic image and booking map appear from below instead of using a wipe or no entrance.
- Intended files: components/LandingPage.tsx, app/globals.css, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Assumption: preserve FAQ accordion behavior, map preloading, reduced-motion behavior, and no-JavaScript visibility.

### 2026-12-06 18:27 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî FAQ and media rise from below

- Changed: FAQ question rows now stagger upward from 42px below with no rightward movement. The Visit Follicare photo and booking map rise from 38px below, replacing the photo wipe and the map's static entrance. The map still begins loading before its section enters view.
- Files changed: components/LandingPage.tsx, app/globals.css, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and npm run qa against next start on :3100 passed. QA checks stagger offsets/delays, media rise, completed visibility, map preloading, reduced motion, and no-script visibility. A 390px browser check confirmed vertical-only starting transforms for FAQ, clinic photo, and map.
- Decision: DEC-066 supersedes earlier rightward FAQ and image-wipe motion and the map's no-reveal choice; early map loading remains. Next: real-device feel-check; broader launch checks remain open in plan.md.

### 2026-12-06 18:30 IST ‚Äî STARTED ‚Äî Codex ‚Äî Match booking form and map entrance

- Task: make the embedded booking form card use the same bottom-up reveal as the adjacent map.
- Intended files: components/LandingPage.tsx, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Assumption: keep the form fields, placement, validation, and map preloading unchanged; both use the existing 38px rise timing.

### 2026-12-06 18:32 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Booking form matches map rise

- Changed: the embedded booking form card now uses the map's existing 38px bottom-up fade instead of a sideways entrance. No form fields, validation, placement, or map loading logic changed.
- Files changed: components/LandingPage.tsx, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and npm run qa against next start on :3100 passed. QA confirms form and map start with the same vertical-only reveal and finish visible on desktop; the form's completed reveal was also verified at 390px. Existing form and map-loading checks passed.
- Decision: DEC-067. Next: real-device feel-check; broader launch checks remain open in plan.md.

### 2026-12-06 18:32 IST ‚Äî STARTED ‚Äî Codex ‚Äî Fade in hero patient-count pill

- Task: give the ‚Äú50+ Happy Patients‚Äù hero pill a clean opacity fade instead of its current fade-and-lift entrance.
- Intended files: app/globals.css, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Assumption: keep the pill copy, appearance, early timing in the hero sequence, and reduced-motion visibility.

### 2026-12-06 18:35 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Hero pill fades in place

- Changed: the ‚Äú50+ Happy Patients‚Äù pill now animates opacity only, from 0 to 1 over 720 ms after its existing 100 ms delay. It no longer moves upward. The rest of the hero sequence and pill styling are unchanged.
- Files changed: app/globals.css, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and npm run qa against next start on :3100 passed. Browser QA samples the pill's start/end opacity and unchanged position, confirms the phone uses the same animation, and checks reduced motion disables it.
- Decision: DEC-068. Next: real-device feel-check; broader launch checks remain open in plan.md.
### 2026-12-06 19:13 IST ó STARTED ó Codex ó Responsive coverage across target viewports

- Task: make the existing frontend preview responsive at the requested phone, tablet, desktop, and ultrawide viewport sizes.
- Intended files: app/globals.css, components/LandingPage.tsx if needed, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Assumption: preserve approved visuals and form behavior; this is frontend preview work, with launch requirements still pending.


### 2026-12-06 19:20 IST ‚Äî STARTED ‚Äî Codex ‚Äî Match section pills to FAQ

- Task: add FAQ-style labels to the services, doctor, and clinic sections and give the booking label the same pill treatment.
- Intended files: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, updates.md.
- Assumption: the existing hero patient-count pill and FAQ pill stay as designed; section labels describe navigation, not medical claims.


### 2026-12-06 19:19 IST ó COMPLETED ó Codex ó Responsive viewport coverage

- Changed: audited twelve requested CSS-pixel viewports, made the phone header booking button 48px tall, fixed the 320px bottom sheet alignment and close-button clipping, and scaled the hero content for ultrawide widths.
- Files changed: app/globals.css, scripts/qa.mjs, plan.md, decisions.md, updates.md. An ignored browser audit helper and screenshots remain under .tools for local review.
- Checks: npm run lint, npm run typecheck, npm run build, and npm run qa against the production server on :3102 passed. Browser QA checked 320x568 through 3440x1440, no page-wide horizontal overflow, booking controls, 320px/390px sheets, existing form behavior, reduced motion, and no-script visibility. Visually reviewed 320px, 768px, 1024px, and 3440px hero captures.
- Decision: DEC-069. Next: real-device iOS/Android and desktop visual QA, then continue the remaining frontend and launch criteria in plan.md. The preview still does not send enquiries.


### 2026-12-06 19:23 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Match section pills to FAQ

- Changed: added matching pills to Services, About Us, and Visit the Clinic; restyled the booking label as a pill; shared the FAQ pill style; added a contrasting dark-panel variant.
- Files changed: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and npm run qa against :3103 with installed Chrome passed, including twelve phone/tablet/desktop/ultrawide viewports. The first QA attempt failed only because its configured Chromium path was unavailable.
- Decision: DEC-070. Next: real-device review and outstanding launch criteria in plan.md.


### 2026-12-06 19:30 IST ‚Äî STARTED ‚Äî Codex ‚Äî Align action buttons with navigation CTA

- Task: use the top navigation Book Appointment button's dimensions and corner radius for action buttons and service-card action labels.
- Intended files: app/globals.css, components/LandingPage.tsx, plan.md, decisions.md, updates.md.
- Assumption: action controls share the shape; FAQ toggles, carousel arrows, close icons, and the fixed vertical booking tab retain their functional layouts.


### 2026-12-06 19:35 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Align action buttons with navigation CTA

- Changed: standardized appointment, doctor, clinic contact, footer, submit, and service-card action geometry to the navigation button; removed the underline action styling and rounded footer bar.
- Files changed: app/globals.css, components/LandingPage.tsx, plan.md, decisions.md, updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and npm run qa against :3104 with installed Chrome passed, including twelve phone/tablet/desktop/ultrawide viewports and zero horizontal page overflow.
- Decision: DEC-071. Next: real-device visual review and remaining launch criteria in plan.md.


### 2026-12-06 19:39 IST ‚Äî STARTED ‚Äî Codex ‚Äî Center service card content

- Task: center treatment card titles and actions and use an outlined action style.
- Intended files: app/globals.css, plan.md, decisions.md, updates.md.
- Assumption: cards remain fully clickable with their existing imagery and marquee behavior.


### 2026-12-06 19:42 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Center service card content

- Changed: centered titles and actions within service cards and changed the action to a cream outlined treatment with a subtle hover/focus fill.
- Files changed: app/globals.css, plan.md, decisions.md, updates.md.
- Checks: npm run lint, npm run typecheck, npm run build, and npm run qa against :3105 with installed Chrome passed; browser QA covered twelve phone/tablet/desktop/ultrawide viewports and carousel controls.
- Decision: DEC-072. Next: real-device visual review and outstanding launch criteria in plan.md.


### 2026-12-06 19:45 IST ‚Äî STARTED ‚Äî Codex ‚Äî Match service action outlines to headings

- Task: give the outlined action text and border the same color as the service-card heading.
- Intended files: app/globals.css, decisions.md, updates.md.
- Assumption: the heading inherits the card's --color-paper color; the existing outline shape and alignment stay in place.


### 2026-12-06 19:48 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Match service action outlines to headings

- Changed: card action text, outline, and hover tint now derive from the same card color as the heading.
- Files changed: app/globals.css, plan.md, decisions.md, updates.md.
- Checks: npm run lint, npm run typecheck, and npm run build passed. Chrome computed styles at 390px and 1440px confirmed title, action text, and outline all resolve to rgb(255, 253, 251).
- Decision: DEC-073. Next: real-device review and remaining launch criteria in plan.md.


### 2026-12-08 00:20 IST ó STARTED ó Codex ó Reduce navbar logo size

- Task: make the navbar logo 10% smaller.
- Intended files: app/globals.css, updates.md.
- Assumption: apply the reduction to the existing responsive navbar logo width only; preserve its aspect ratio and navbar layout.

### 2026-12-08 00:22 IST ó COMPLETED ó Codex ó Reduce navbar logo size

- Changed: navbar brand and image width caps are now 126px, down from 140px (10% smaller); automatic height preserves aspect ratio.
- Files changed: app/globals.css, decisions.md, updates.md.
- Checks: reviewed the updated CSS values and refreshed Trail with 	rail build; no automated checks run for this CSS-only adjustment.
- Decision: DEC-074. Next: continue remaining frontend preview work and launch blockers in plan.md.


### 2026-12-08 00:25 IST ó STARTED ó Codex ó Reduce navbar logo another 10%

- Task: reduce the current navbar logo another 10%.
- Intended files: app/globals.css, decisions.md, updates.md.
- Assumption: apply the additional reduction to desktop and mobile logo width caps, preserving aspect ratio.


### 2026-12-08 00:26 IST ó COMPLETED ó Codex ó Reduce navbar logo another 10%

- Changed: desktop navbar width cap is 113.4px (from 126px); mobile width cap is 93.6px (from 104px).
- Files changed: app/globals.css, decisions.md, updates.md.
- Checks: confirmed the responsive width values and refreshed Trail; no automated checks run for this CSS-only adjustment.
- Decision: DEC-075. Next: continue remaining frontend preview work and launch blockers in plan.md.


### 2026-12-08 00:30 IST ó STARTED ó Codex ó Rename navbar and sticky CTA labels

- Task: set the navbar button to ìGet Consultationî and the right sticky button to ìEnquire Now.î
- Intended files: components/LandingPage.tsx, decisions.md, updates.md.
- Assumption: change only those two visible button labels; preserve their existing actions and leave other appointment copy unchanged.

### 2026-12-08 00:32 IST ó COMPLETED ó Codex ó Rename navbar and sticky CTA labels

- Changed: navbar CTA now says ìGet Consultationî; right-edge sticky CTA now says ìEnquire Now.î Both continue to open the existing appointment dialog.
- Files changed: components/LandingPage.tsx, decisions.md, updates.md.
- Checks: confirmed both labels in the component and refreshed Trail; no automated checks run for this copy-only adjustment.
- Decision: DEC-076. Next: continue remaining frontend preview work and launch blockers in plan.md.

### 2026-12-08 00:35 IST ó STARTED ó Codex ó Vertically center sticky CTA

- Task: center the right sticky Enquire Now button vertically in the viewport.
- Intended files: app/globals.css, decisions.md, updates.md.
- Assumption: use a 50% viewport anchor and translate by half the button height; retain its right-edge placement and mobile behavior.

### 2026-12-08 00:36 IST ó COMPLETED ó Codex ó Vertically center sticky CTA

- Changed: the right-edge Enquire Now CTA now uses `top: 50%` and `transform: translateY(-50%)`.
- Files changed: app/globals.css, decisions.md, updates.md.
- Checks: confirmed the CSS position and refreshed Trail; no automated checks run.
- Decision: DEC-077. Next: continue remaining frontend preview work and launch blockers in plan.md.

### 2026-12-08 00:40 IST ó STARTED ó Codex ó Add clinic section enquiry CTA

- Task: add an Enquire Now action to the Visit Follicare in Kolkata section that opens the form.
- Intended files: components/LandingPage.tsx, decisions.md, updates.md.
- Assumption: replace the sectionís existing contact-page CTA with Enquire Now and reuse the shared appointment dialog handler.

### 2026-12-08 00:42 IST ó COMPLETED ó Codex ó Add clinic section enquiry CTA

- Changed: the Visit Follicare in Kolkata section now has an Enquire Now button that opens the shared appointment form dialog.
- Files changed: components/LandingPage.tsx, decisions.md, updates.md.
- Checks: confirmed the CTA uses the shared `openDialog` handler and refreshed Trail; no automated checks run.
- Decision: DEC-078. Next: continue remaining frontend preview work and launch blockers in plan.md.

### 2026-12-08 00:52 IST ó COMPLETED ó Codex ó Lock background scroll and show popup on each load

- Changed: opening the modal locks document and body scrolling; dialog overscroll is contained. The popup now opens after four seconds on every page load, once per load, unless a form was already opened manually. Removed the 30% scroll trigger and per-session suppression.
- Files changed: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, updates.md.
- Checks: reviewed the dialog lock, contained scroll, and per-load timer; refreshed Trail. Automated checks and browser QA were not run.
- Decision: DEC-079. Next: verify modal scroll containment and repeated page-load behavior on mobile and desktop during QA.

### 2026-12-08 00:55 IST ó STARTED ó Codex ó Keep Lenis from hijacking dialog scroll

- Task: correct the modal scroll leak caused by the siteís Lenis smooth-scroll handler.
- Intended files: components/LandingPage.tsx, decisions.md, updates.md.
- Assumption: let the dialogís own scroll container use native wheel and touch scrolling, while the existing document lock prevents background movement.

### 2026-12-08 00:57 IST ó COMPLETED ó Codex ó Keep Lenis from hijacking dialog scroll

- Changed: the dialog inner scroll container now has `data-lenis-prevent`, so Lenis leaves form wheel/touch scroll native; the existing background lock and overscroll containment remain active.
- Files changed: components/LandingPage.tsx, decisions.md, updates.md.
- Checks: confirmed the dialog scroll container uses Lenisís native-scroll opt-out and refreshed Trail; browser QA not run.
- Decision: DEC-080. Next: confirm on desktop and mobile that the form scrolls while the background stays still.

### 2026-12-08 01:02 IST ó STARTED ó Codex ó Make navbar logo land on the hero

- Task: correct the navbar logo destination so it aligns the hero below the sticky header.
- Intended files: components/LandingPage.tsx, decisions.md, updates.md.
- Assumption: target the hero section directly and use the existing section anchor offset for the sticky header.

### 2026-12-08 01:06 IST ó COMPLETED ó Codex ó Make navbar logo land on the hero

- Changed: navbar logo links to `#hero`; the hero now owns that ID. Its anchor offset matches the sticky header height at 92px desktop/tablet and 74px mobile.
- Files changed: components/LandingPage.tsx, app/globals.css, decisions.md, updates.md.
- Checks: confirmed the link target, hero ID, responsive offsets, and refreshed Trail; browser QA not run.
- Decision: DEC-081. Next: verify logo navigation at desktop and mobile widths during QA.

### 2026-12-08 01:10 IST ó STARTED ó Codex ó Set popup delay to three seconds

- Task: show the automatic appointment form popup just after three seconds on each page load.
- Intended files: components/LandingPage.tsx, plan.md, decisions.md, updates.md.
- Assumption: use a 3000ms timer; keep the once-per-load behavior and manual-open suppression.

### 2026-12-08 01:12 IST ó COMPLETED ó Codex ó Set popup delay to three seconds

- Changed: automatic form timer reduced from 4000ms to 3000ms; the per-load behavior remains unchanged.
- Files changed: components/LandingPage.tsx, plan.md, decisions.md, updates.md.
- Checks: confirmed the timer and plan wording; refreshed Trail. No automated checks run.
- Decision: DEC-082. Next: confirm popup timing during mobile and desktop QA.

### 2026-12-08 01:18 IST ó STARTED ó Codex ó Replace carousel with alternating clinic services

- Task: replace the four concern cards with all services listed on Follicareís Hair Services and Skin Services pages, alternating hair and skin services, and use optimized local copies of the official page images.
- Intended files: components/LandingPage.tsx, public/images/services/*, decisions.md, plan.md, updates.md.
- Assumptions: preserve each pageís service order within its category, interleave hair then skin, retain the existing card interaction and marquee behavior, and convert the source images to AVIF at high visual quality.

### 2026-12-08 01:34 IST ó COMPLETED ó Codex ó Replace carousel with alternating clinic services

- Changed: replaced four concern cards with twelve services alternating hair and skin; each uses its corresponding locally downloaded official service-page image converted to AVIF. Updated the loop group size, carousel labels, action copy, and existing QA script expectations for 36 rendered cards and 12 accessible unique cards.
- Images: 12 AVIF assets in public/images/services total 617,514 bytes.
- Files changed: components/LandingPage.tsx, public/images/services/*.avif, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Checks: `npm run typecheck`, `npx eslint components scripts`, and `npm run build` passed. `npm run lint` reported errors in Trail-generated `.trail/hook.cjs` and `.trail/statusline.cjs`; project source-folder lint passed. Browser QA was not run.
- Decision: DEC-083. Next: verify crop/focus, marquee looping, and mobile/desktop layout in browser QA.

### 2026-12-08 01:40 IST ó STARTED ó Codex ó Resume carousel after a card enquiry

- Task: fix the services marquee staying paused after a pointer-activated card opens and closes the enquiry form.
- Intended files: components/LandingPage.tsx, decisions.md, updates.md.
- Assumption: resume after pointer/touch activation once the dialog fully closes; preserve pause behavior for keyboard focus and active hover/movement.

### 2026-12-08 01:46 IST ó COMPLETED ó Codex ó Resume carousel after a card enquiry

- Changed: pointer/touch-activated service cards now resume marquee movement after the appointment dialog closes. The restored card focus no longer leaves the marquee paused; keyboard-activated focus still pauses it, and fresh pointer movement over the track pauses it normally.
- Files changed: components/LandingPage.tsx, decisions.md, updates.md.
- Checks: `npx eslint components`, `npm run typecheck`, and `npm run build` passed. Browser interaction QA was not run.
- Decision: DEC-084. Next: confirm click/open/close/resume behavior on desktop and touch devices during browser QA.

### 2026-12-08 09:52 IST ‚Äî STARTED ‚Äî Codex ‚Äî Restore the Google Business Profile panel on mobile

- Task: fix the booking map embed so Google's Follicare business listing appears in the mobile map area.
- Intended files: components/LandingPage.tsx, decisions.md, plan.md, updates.md.
- Assumption: the current `iwloc=addr` parameter is forcing an address-only map and suppressing the business place panel; retain the existing responsive map layout and shared embed.

### 2026-12-08 09:54 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Show the Google Business Profile in the mobile map area

- Changed: confirmed Google's embedded map omits the business place panel at 390px width. Added a compact mobile profile card over the map linking directly to Follicare's Google Maps listing; retained the map pin and original map query behavior.
- Files changed: components/LandingPage.tsx, app/globals.css, decisions.md, plan.md, updates.md.
- Checks: `npm run typecheck`, `npx eslint components/LandingPage.tsx`, and `npm run build` passed. Verified at 390px that the profile card is visible and links to the exact listing; verified it is hidden at 1440px and the map remains in place. `npm run qa` was attempted twice but did not complete: the dev run hit the Next.js overlay at a click, and the production run timed out waiting for the auto-popup dialog.
- Decision: DEC-085. Next: none for this map fix; full project QA remains pending under the existing browser QA handoff.

### 2026-12-08 10:22 IST ‚Äî STARTED ‚Äî Codex ‚Äî Fit appointment forms in the initial view

- Task: compact embedded and popup form layouts so all fields and the submit action fit in view on common mobile and desktop viewport sizes.
- Intended files: app/globals.css, decisions.md, plan.md, updates.md.
- Assumption: keep all form fields and helper copy, with compact responsive layouts and preserved 48px controls.

### 2026-12-08 10:28 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Fit appointment forms in the initial view

- Changed: compacted both embedded and dialog forms into responsive two-column fields, tightened dialog spacing and heading size, reduced the message box height, and let the sheet/dialog use up to 94dvh. All fields, disclosure, validation messages, and the 48px minimum controls remain available.
- Files changed: app/globals.css, decisions.md, plan.md, updates.md.
- Checks: `npm run typecheck` and `npm run build` passed. Direct Chromium measurements passed for both form placements at 320√ó568, 390√ó844, 1024√ó600, and 1440√ó900: each form fits within one viewport, and the dialog submit button is within its visible bounds. `npm run qa` remains blocked by the test‚Äôs 2-second wait for a popup configured to appear after 3 seconds.
- Decision: DEC-086. Next: update the browser QA wait during the QA follow-up; no blocker for this layout change.

### 2026-12-11 14:28 IST ‚Äî STARTED ‚Äî Codex ‚Äî Add Gallery link to header navigation

- Task: add the user-requested link to Follicare's existing gallery after Our Services in the header navigation.
- Intended files: components/LandingPage.tsx, decisions.md, updates.md.
- Assumption: retain the existing header layout and navigation behavior; the gallery content remains a separate publication review item.

### 2026-12-11 14:29 IST ‚Äî PAUSED ‚Äî Codex ‚Äî Gallery link added to navbar preview

- Changed: added Gallery after Our Services in the existing header navigation, linking to the user-supplied official gallery URL. The current mobile breakpoint hides that navigation; no mobile menu was added under this narrow request.
- Files changed: components/LandingPage.tsx, decisions.md, plan.md, updates.md.
- Checks: `npm run typecheck`, `npx eslint components/LandingPage.tsx`, `npm run build`, and `git diff --check` passed. Chromium confirmed the link and order at 1200px; at 390px it confirmed the existing header navigation remains hidden. Trail was refreshed.
- Decision: DEC-087. Next: Follicare should review or remove the promotional before-and-after imagery on the linked gallery before campaign launch; the broader project QA and launch blockers remain open.


### 2026-12-11 17:14 IST ‚Äî STARTED ‚Äî Codex ‚Äî Link official legal pages in footer

- Task: add the four legal links from Follicare's live footer and correct the existing broken privacy-policy URL.
- Intended files: components/LandingPage.tsx, plan.md, decisions.md, updates.md.
- Assumption: link the official pages without copying their legal text; keep the existing footer layout and external-link behavior.

### 2026-12-11 17:15 IST ‚Äî PAUSED ‚Äî Codex ‚Äî Official legal links added to footer preview

- Changed: corrected the Privacy Policy URL and added Accessibility Statement, Refund Policy, and Terms & Conditions links beside the existing Contact link. Kept the footer layout and new-tab behavior.
- Files changed: components/LandingPage.tsx, plan.md, decisions.md, updates.md.
- Checks: all four official destinations returned HTTP 200; `npm run typecheck`, `npx eslint components/LandingPage.tsx`, `npm run build`, and `git diff --check` passed. Chromium verified five footer links and no horizontal page overflow at 390px, 768px, and 1200px. Trail refreshed.
- Decision: DEC-089. Next: clinic to review the official legal documents for this landing page and correct the privacy-page placeholder email and unrelated browser titles on Refund Policy and Terms & Conditions before launch. Other project launch checks remain open.


### 2026-12-11 17:23 IST ‚Äî STARTED ‚Äî Codex ‚Äî Footer navigation and legal audit

- Task: add Gallery to footer navigation, improve footer link targets, and audit privacy, tracking, accessibility, and medical legal gaps.
- Intended files: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, updates.md.
- Assumption: link existing official documents and report missing approved policies and implementation separately.


### 2026-12-11 17:26 IST ‚Äî PAUSED ‚Äî Codex ‚Äî Footer parity and legal inventory

- Changed: added Gallery to footer navigation, raised footer navigation/legal/scroll link targets to 48px, and updated the QA navigation check for the external Gallery URL and footer parity. Existing official Privacy, Accessibility, Refund, Terms, and Contact links remain in place.
- Files changed in this session: components/LandingPage.tsx, app/globals.css, scripts/qa.mjs, plan.md, decisions.md, updates.md. Earlier uncommitted legal-link work in LandingPage, plan, decisions, and updates was preserved.
- Checks: typecheck, ESLint on LandingPage, production build, and git diff --check passed. Chromium at 320, 390, 768, and 1200px confirmed all four footer navigation links, 48px minimum link height, and no horizontal overflow. Full npm run qa reached a pre-existing dialog-overlay click failure after the Gallery selector test was corrected; it did not pass. Trail refreshed after edits.
- Decision: DEC-090. Next: clinic to approve landing-page privacy and grievance details, correct external policy placeholders/titles, decide Pixel and tracking consent behavior, review gallery/claims under NMC guidance, and complete accessibility plus full real-device QA before launch.


### 2026-12-11 17:42 IST ‚Äî STARTED ‚Äî Codex ‚Äî Specify privacy and cookie disclosures

- Task: record the requested Privacy Policy, Cookie Policy, and appointment-form data-use disclosure for the planned subdomain landing page.
- Intended files: docs/privacy-and-cookies-draft.md, plan.md, decisions.md, updates.md.
- Assumption: draft only facts verified from the current preview and mark launch-specific recipients, retention, and tracking choices for clinic approval before publication.


### 2026-12-11 17:43 IST ‚Äî PAUSED ‚Äî Codex ‚Äî Privacy and cookie disclosure draft recorded

- Changed: added privacy-and-cookies-draft.md with verified current form fields, intended appointment-use wording, current storage/tracking inventory, source links, and approval gates. Added explicit Privacy Policy, Cookie Policy, footer/form-link, and form-notice launch tasks. The STARTED entry proposed docs/ but the draft was placed at repository root because no docs directory exists.
- Files changed this session: privacy-and-cookies-draft.md, plan.md, decisions.md, updates.md. Existing uncommitted footer work was preserved.
- Checks: reviewed form field and hidden attribution definitions, sessionStorage use, map embed, and absence of Pixel in current source; git diff --check passed; Trail re-queried. No runtime code changed in this session.
- Decision: DEC-091. Next: clinic confirms legal entity, privacy/grievance contact, actual recipients, retention/deletion terms, and tracking deployment; then finalize and approve policy copy, publish both pages, add footer and form links, and test the live data flow before launch.

### 2026-12-12 19:06 IST - STARTED - Codex - Repair Cloudflare Pages output

- Task: make the existing Next build produce the out directory configured in Cloudflare Pages, then push the fix to origin/main.
- Intended files: Next.js configuration, decisions.md, plan.md, updates.md.
- Assumption: the current frontend preview is static and its form remains client-side only.

### 2026-12-12 19:10 IST - COMPLETED - Codex - Restore Cloudflare Pages build output

- Changed: added Next.js static export configuration so `next build` emits `out`, including unoptimized local images; recorded DEC-088 and the Phase 6 preview deployment step.
- Files changed: next.config.ts, next-env.d.ts (regenerated by Next.js), decisions.md, plan.md, updates.md.
- Checks: `npm run build`, `npm run typecheck`, `git diff --check`, and existence of `out/index.html` and `out/icon.png` passed. Trail CLI is unavailable in this checkout, so re-query could not run.
- Decision: DEC-088. Next: push to origin/main and verify the new Cloudflare Pages deployment; full launch blockers remain open.

### 2026-12-12 22:46 IST - STARTED - Codex - Pull latest origin/main

- Task: fetch and integrate the latest main-branch changes while preserving all existing local edits.
- Intended files: Git metadata and updates.md; other files only if required by the merge.
- Assumption: origin/main is the requested main repository branch.

### 2026-12-12 22:49 IST - COMPLETED - Codex - Pull latest origin/main

- Changed: fast-forwarded main to 319bf71 and restored all pre-existing local edits; reconciled the decision and update logs, assigning unique local IDs DEC-089 through DEC-091.
- Files changed by the pulled commit: next.config.ts, next-env.d.ts, decisions.md, plan.md, updates.md. Preserved local edits in app/globals.css, components/LandingPage.tsx, scripts/qa.mjs, privacy-and-cookies-draft.md, and the shared docs.
- Checks: main equals origin/main; npm run typecheck and npm run build passed; static export generated out/index.html; conflict-marker and git diff --check checks passed; Trail re-queried.
- Decisions: DEC-088 through DEC-091. Next: review and commit the preserved local work when ready; verify the Cloudflare Pages preview deployment separately. Project launch blockers remain open.


### 2026-12-12 22:56 IST - STARTED - Codex - Time slots and webhook submissions

- Task: split the 11 am to 8 pm preferred-time range into three equal options and connect every shared appointment form to the configured webhook through a Pages Function.
- Intended files: lib/appointment.ts, components/AppointmentForm.tsx, functions/api/appointments.ts, scripts/qa.mjs, plan.md, decisions.md, updates.md, and configuration examples if needed.
- Assumption: WEBHOOK in the ignored .env is a server-side HTTPS endpoint; the Cloudflare Pages deployment will need the same runtime secret.

### 2026-12-12 23:03 IST - PAUSED - Codex - Time slots and webhook submissions implemented locally

- Changed: replaced Morning/Afternoon/Evening with three equal 11 am to 8 pm slots; all shared forms now POST to one Cloudflare Pages Function, which validates and forwards to the WEBHOOK runtime secret. Added submission states, a non-secret env example, and QA payload assertions.
- Files changed this session: .gitignore, .env.example, lib/appointment.ts, components/AppointmentForm.tsx, functions/api/appointments.ts, scripts/qa.mjs, plan.md, decisions.md, updates.md, privacy-and-cookies-draft.md. Earlier local edits in other files were preserved.
- Checks: typecheck, focused ESLint, build, and git diff --check passed. Local Pages Function rejected invalid requests (400) and delivered one synthetic test request to the configured webhook (200). The webhook URL was absent from 58 static export files. Browser checks confirmed matching embedded/dialog options at 390px and 1440px. Full npm run qa passed the form stage but failed later at an existing carousel-chevron clickability assertion.
- Decisions: DEC-092 and DEC-093. Next: set encrypted WEBHOOK in Cloudflare Pages, deploy and verify delivery into the approved destination; complete durable deduplication, rate/spam controls, approved privacy/consent copy and links, WhatsApp handoff, Meta tracking, and full QA before campaign launch.


### 2026-12-12 23:20 IST - STARTED - Codex - Format submission time in Kolkata time

- Task: change form attribution and webhook submission_time to dd/mm/yyyy with a space, 12-hour time, and IST.
- Intended files: lib/appointment.ts, components/AppointmentForm.tsx, functions/api/appointments.ts, scripts/qa.mjs, decisions.md, updates.md.
- Assumption: include seconds and AM/PM so the submitted value is unambiguous.

### 2026-12-12 23:24 IST - PAUSED - Codex - Format submission time in Kolkata time

- Changed: added one Asia/Kolkata formatter for the form hidden timestamp and the server-generated webhook submission_time. Output is dd/mm/yyyy hh:mm:ss AM/PM IST.
- Files changed this session: lib/appointment.ts, components/AppointmentForm.tsx, functions/api/appointments.ts, scripts/qa.mjs, plan.md, decisions.md, updates.md. Earlier local edits were preserved.
- Checks: exact midnight, noon, and year-boundary cases passed; mocked Pages Function confirmed it overrides client time; browser submission checks passed at 390px and 1440px; typecheck, focused ESLint, build, and git diff --check passed. Full npm run qa passed the form stage but stopped at the existing carousel-chevron assertion. No real webhook request was sent in this session.
- Decision: DEC-094. Next: deploy with the WEBHOOK runtime secret, verify the received timestamp and downstream row, and complete the remaining launch checks; repair the unrelated carousel QA failure.


### 2026-12-12 23:44 IST - STARTED - Codex - Push current work to main

- Task: review, commit, and push the current local changes to origin/main as requested.
- Intended files: current tracked and untracked project changes, plus this work log.
- Assumption: the user wants the current accumulated local work included in one commit; .env and generated files stay untracked.

### 2026-12-12 23:46 IST - PAUSED - Codex - Main push prepared

- Changed: reviewed and prepared the accumulated footer, privacy draft, form, webhook, timing, and timestamp changes for the requested main-branch push. The ignored .env and generated files remain outside the commit.
- Files changed: .gitignore, .env.example, app/globals.css, components/AppointmentForm.tsx, components/LandingPage.tsx, functions/api/appointments.ts, lib/appointment.ts, scripts/qa.mjs, privacy-and-cookies-draft.md, plan.md, decisions.md, updates.md.
- Checks: origin/main has no new commits; typecheck, focused ESLint, production build, git diff --check, and webhook-secret scan passed. Prior mobile and desktop form checks passed. Full browser QA still fails at the previously recorded carousel-chevron assertion.
- Decisions: DEC-089 through DEC-094. Next: push the prepared commit, verify Cloudflare deployment and the encrypted WEBHOOK setting, then finish the remaining launch checks.

### 2026-12-13 11:33 IST - STARTED - Codex - Replace hero photograph

- Task: rename the user-supplied conference photograph, convert it to WebP without further quality loss, and use it in the hero.
- Intended files: public/images, components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, updates.md.
- Assumption: the supplied photograph is approved for this frontend preview; publication approval remains subject to the project image review.

### 2026-12-13 11:36 IST - COMPLETED - Codex - Replace hero photograph

- Changed: converted the supplied 1440x1080 JPEG to lossless WebP, removed the original JPEG, replaced the two-layer hero image with the supplied photograph, and updated the hero QA assertions.
- Files changed: public/images/dr-sushil-singh-conference.webp, components/LandingPage.tsx, app/globals.css, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Checks: typecheck, focused ESLint, production build, and git diff --check passed. Headless Chrome confirmed the image loads at 390x844 and 1440x900, keeps its 4:3 ratio, and causes no horizontal overflow. Trail CLI is unavailable in this checkout.
- Decision: DEC-095. Next: review the preview photograph for publication approval; other launch gates remain open.

### 2026-12-13 11:40 IST - STARTED - Codex - Add photo gallery and change hero

- Task: use the last supplied image as the hero and add a responsive photo carousel after About Us using all ten supplied images.
- Intended files: public/images, components/LandingPage.tsx, app/globals.css, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Assumption: the supplied images are approved for the frontend preview; no award, outcome, or patient claim will be inferred from them.

### 2026-12-13 11:50 IST - COMPLETED - Codex - Add gallery and full-resolution hero image

- Changed: completed the swipeable ten-photo gallery after About Us with responsive cards and previous/next controls. Replaced the hero source with the newly supplied reception photograph fetched at its full available 1575x856 resolution, retaining the original JPEG bytes.
- Files changed: public/images/gallery/, public/images/dr-sushil-singh-reception.jpg, components/LandingPage.tsx, app/globals.css, scripts/qa.mjs, plan.md, decisions.md, updates.md.
- Checks: typecheck, focused ESLint, production build, and git diff --check passed. Browser QA passed its viewport checks, then stopped at the previously recorded right carousel-chevron clickability assertion. Trail CLI remains unavailable in this checkout.
- Decisions: DEC-096 and DEC-097. Next: resolve the carousel QA failure, review the supplied photographs for publication approval, and continue the remaining lead-capture and launch gates.

### 2026-12-13 12:00 IST - COMPLETED - Codex - Refine gallery display and motion

- Changed: replaced the pale gallery backdrop with the dark brand color, kept every photo fully visible without cropping, and added automatic slide advance with interaction and reduced-motion pauses.
- Files changed: components/LandingPage.tsx, app/globals.css, decisions.md, updates.md.
- Checks: production build, focused ESLint, and git diff --check passed. Trail CLI remains unavailable. The existing full QA carousel-chevron failure remains open.
- Decision: DEC-098. Next: visually review on devices and resolve the existing carousel QA failure; publication approval and launch gates remain pending.

### 2026-12-13 12:10 IST - COMPLETED - Codex - Remove first gallery photo

- Changed: removed follicare-01.webp from the gallery data and local assets; preserved photos 02 through 10 in order.
- Files changed: components/LandingPage.tsx, public/images/gallery/follicare-01.webp, plan.md, decisions.md, updates.md.
- Checks: production build and git diff --check passed. Trail CLI remains unavailable.
- Decision: DEC-099. Next: review the nine-photo gallery on devices; other launch gates remain pending.

### 2026-12-13 12:20 IST - COMPLETED - Codex - Redesign mixed-ratio gallery

- Changed: replaced the row of equal-height image cards with a single contained photo and selectable thumbnail strip. Kept automatic advance and arrows, with motion pausing for hover, focus, hidden tabs, and reduced-motion preference. Set viewport-based heights for desktop and mobile.
- Files changed: components/LandingPage.tsx, app/globals.css, decisions.md, updates.md.
- Checks: production build, focused ESLint, and git diff --check passed. Direct browser visual inspection was unavailable in this session; the reference site HTML showed a lazy-loaded gallery section but did not expose its rendered layout. Trail CLI remains unavailable.
- Decision: DEC-100. Next: visually review on devices and resolve the existing unrelated carousel QA failure; publication and launch gates remain pending.

### 2026-12-13 12:30 IST - COMPLETED - Codex - Match gallery collage reference

- Changed: replaced the single-image stage and thumbnail strip with a five-image collage modeled on the supplied reference screenshot. The collage uses a large lead tile, four smaller tiles, arrows, and automatic image cycling; mobile rearranges into a lead image above paired images.
- Files changed: components/LandingPage.tsx, app/globals.css, decisions.md, updates.md.
- Checks: production build, focused ESLint, and git diff --check passed. Visual browser inspection was unavailable through the configured browser tool; Trail CLI remains unavailable.
- Decision: DEC-101. Next: review collage cropping and layout on real phones and laptops; remaining launch gates remain open.

### 2026-12-13 12:40 IST - COMPLETED - Codex - Replace poorly cropped gallery image

- Changed: removed follicare-03.webp and ordered the collage so its rotating lead tile uses landscape photos only, starting with the full-resolution reception image.
- Files changed: components/LandingPage.tsx, public/images/gallery/follicare-03.webp, plan.md, decisions.md, updates.md.
- Checks: production build, focused ESLint, and git diff --check passed; the removed photo is absent from public/images and out/images. Trail CLI remains unavailable.
- Decision: DEC-102. Next: review collage crops on devices; remaining launch gates remain pending.

### 2026-12-13 12:45 IST - STARTED - Codex - Open gallery photos in a popup

- Task: make each collage image open a full-size viewer on mobile and laptop.
- Intended files: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, updates.md.
- Assumption: the viewer supports close, previous/next, keyboard arrows, and Escape while preserving gallery order.

### 2026-12-13 12:50 IST - COMPLETED - Codex - Gallery popup and new background

- Changed: each collage image opens a full-image modal with close and previous/next controls; changed the gallery section from brown to pale blue with dark text and controls.
- Files changed: components/LandingPage.tsx, app/globals.css, decisions.md, updates.md.
- Checks: typecheck, focused ESLint, production build, and git diff --check passed. Mobile and desktop browser interaction checks remain pending. Trail CLI remains unavailable.
- Decision: DEC-103. Next: verify the popup visually on real phones and laptops; publication and launch gates remain open.

### 2026-12-13 12:55 IST - COMPLETED - Codex - Verify gallery popup assets

- Changed: corrected the gallery lead and hero references to the available reception photo at public/images/gallery/follicare-10.webp because the previously referenced high-resolution JPEG is absent from this checkout.
- Files changed: components/LandingPage.tsx, updates.md.
- Checks: rebuilt successfully; headless Chrome at 390px and 1440px confirmed the popup opens, its image loads, ArrowRight advances, and Escape closes it. Typecheck, focused ESLint, and git diff --check passed before the asset correction; the final build includes TypeScript checking. Trail CLI remains unavailable.
- Decision: DEC-103. Next: restore the high-resolution reception source if it is supplied again; review on real devices. Publication and launch gates remain open.

### 2026-12-13 13:00 IST - STARTED - Codex - Add Meta Pixel tracking

- Task: install supplied Pixel ID 1863689104662624 and fire Lead after a confirmed shared-form submission.
- Intended files: app/layout.tsx, components/AppointmentForm.tsx, lib/meta-pixel.ts, plan.md, decisions.md, updates.md, focused verification.
- Assumption: the user's explicit instruction authorizes this Pixel ID; no patient name, phone, or concern will be sent as event parameters.

### 2026-12-13 13:10 IST - COMPLETED - Codex - Add shared Meta Pixel events

- Changed: installed the supplied Pixel ID and PageView globally, then added one Lead call to the shared form's successful response path with submission-ID deduplication.
- Files changed: app/layout.tsx, components/AppointmentForm.tsx, lib/meta-pixel.ts, plan.md, decisions.md, updates.md.
- Checks: typecheck, focused ESLint, production build, and git diff --check passed. Headless Chrome at 390px and 1440px confirmed one PageView; failed mocked submission produced zero Leads; successful mocked submission produced one Lead. No real webhook submission was sent. Trail CLI remains unavailable.
- Decision: DEC-104. Next: verify live events in Meta Events Manager, settle tracking consent and disclosures, and confirm downstream Sheet capture before launch.

### 2026-12-13 13:20 IST - STARTED - Codex - Add GTM and landing-page events

- Task: install GTM-TBFLTKJF once and emit safe events for section views, booking intent, gallery interaction, and confirmed leads.
- Intended files: app/layout.tsx, components/LandingPage.tsx, components/AppointmentForm.tsx, lib/analytics.ts, analytics-setup.md, plan.md, decisions.md, updates.md.
- Assumption: the GTM container is supplied, but GA4 measurement ID and container access are not; no medical details or personal data go into analytics events.

### 2026-12-13 13:35 IST - COMPLETED - Codex - Install GTM and interaction data layer

- Changed: installed GTM-TBFLTKJF once, added safe events for section views, booking CTA openings, gallery views/navigation, FAQ openings, and successful enquiries; documented the required GA4 Event tags and key event in analytics-setup.md.
- Files changed: app/layout.tsx, components/LandingPage.tsx, components/AppointmentForm.tsx, lib/analytics.ts, analytics-setup.md, plan.md, decisions.md, updates.md.
- Checks: typecheck, focused ESLint, production build, and git diff --check passed. Headless Chrome at 390px and 1440px verified GTM bootstrap once, section and booking events, zero leads on failed mocked submission, one lead on successful mocked submission, no form details in event payloads, and gallery section/image events. A live request from the published container to GA4 carried `page_view` with measurement ID G-XPENK5LZ0R; custom section/gallery events were not forwarded by that container. No real enquiry was sent. Trail CLI remains unavailable.
- Decision: DEC-105. Next: configure/publish GA4 Event tags in GTM, mark `generate_lead` as a key event, verify on the deployed domain and in GA4 Realtime/DebugView, and resolve privacy and consent launch gates.

### 2026-12-13 13:45 IST - STARTED - Codex - Resolve Tag Assistant hydration warning

- Task: handle browser-injected data-tag-assistant attributes on the document root without changing analytics events.
- Intended files: app/layout.tsx, decisions.md, updates.md.
- Assumption: the supplied diff shows only Tag Assistant attributes added to html before hydration; a root-only suppression is appropriate.

### 2026-12-13 13:50 IST - COMPLETED - Codex - Resolve Tag Assistant hydration warning

- Changed: added root-only hydration warning suppression for Tag Assistant's injected html attributes.
- Files changed: app/layout.tsx, decisions.md, updates.md.
- Checks: typecheck, focused ESLint, production build, and git diff --check passed. Headless Chrome injected both reported Tag Assistant attributes before hydration and reported no hydration errors. Trail CLI remains unavailable.
- Decision: DEC-106. Next: recheck in the user's Tag Assistant browser session; the existing analytics and launch verification gates remain open.

### 2026-12-13 14:00 IST - STARTED - Codex - Update footer Facebook page

- Task: point the footer Facebook icon to the new user-supplied page.
- Intended files: components/LandingPage.tsx, decisions.md, updates.md.
- Assumption: the supplied URL is the approved replacement; Facebook blocks automated page inspection.

### 2026-12-13 14:05 IST - COMPLETED - Codex - Update footer Facebook page

- Changed: replaced the footer Facebook icon URL with the user's new page URL.
- Files changed: components/LandingPage.tsx, decisions.md, updates.md.
- Checks: focused ESLint, exact URL search, and git diff --check passed. Facebook blocked automated page inspection; Trail CLI remains unavailable.
- Decision: DEC-107. Next: visually confirm the destination in a signed-in browser if desired; the existing launch gates remain open.

### 2026-12-13 14:15 IST - STARTED - Codex - Canonical lead source labels

- Task: save each appointment enquiry source as exactly website, instagram, instagram ads, or facebook ads.
- Intended files: lib/attribution.ts, components/AppointmentForm.tsx, functions/api/appointments.ts, scripts/qa.mjs, analytics-setup.md, plan.md, decisions.md, updates.md.
- Assumption: untagged and search visits are website; Instagram bio links and paid ads must carry explicit source tags because an untagged in-app visit cannot be reliably identified.

### 2026-12-13 14:30 IST - COMPLETED - Codex - Canonical lead source labels

- Changed: derived the form and webhook `utm_source` from the landing URL as exactly website, instagram, instagram ads, or facebook ads; documented link tagging examples.
- Files changed: lib/attribution.ts, components/AppointmentForm.tsx, functions/api/appointments.ts, scripts/qa.mjs, scripts/verify-attribution.mjs, analytics-setup.md, plan.md, decisions.md, updates.md.
- Checks: 10 source classification cases, browser form submissions for all four labels, and mocked Pages Function forwarding for all four labels passed. Typecheck, focused ESLint, production build, and git diff --check passed. No real webhook request was sent. Trail CLI remains unavailable.
- Decision: DEC-108. Next: set the Instagram bio and ad destination URLs with explicit source tags, then verify downstream Sheet rows; session attribution persistence and other launch gates remain open.

### 2026-12-13 14:40 IST - STARTED - Codex - Send one live webhook test

- Task: submit one clearly marked test enquiry through the Cloudflare Pages Function using the configured WEBHOOK.
- Intended files: updates.md and an ignored temporary test runner.
- Assumption: the user's explicit request authorizes one live test submission; a 2xx webhook response does not independently confirm a Google Sheet row.

### 2026-12-13 14:45 IST - COMPLETED - Codex - Send one live webhook test

- Changed: sent one test enquiry through the current Pages Function to the configured WEBHOOK. The test used full name Webhook Test, source website, campaign webhook_test, and a message saying TEST ENQUIRY ONLY / do not call.
- Files changed: updates.md; the test runner is under ignored .tools/.
- Checks: Pages Function returned HTTP 200 with Enquiry received. Submission ID: 10fa5a5d-250f-45dd-b602-fe1cfd20295e. This confirms webhook acceptance, not that a Google Sheet row was saved. Exactly one live request was sent; no retry.
- Decision: DEC-093 and DEC-108. Next: check the downstream sheet or webhook logs for that submission ID, then continue the remaining lead-capture and launch checks.

### 2026-12-13 15:00 IST - STARTED - Codex - Push and verify live landing page

- Task: review and push the current changes to origin/main, then verify the deployed webhook, GTM, and Meta Pixel behavior.
- Intended files: existing accumulated changes and updates.md; verification may reveal focused fixes.
- Assumption: the user's explicit push request authorizes committing current reviewed project work and one clearly marked live test enquiry if needed.

### 2026-12-13 15:15 IST - PAUSED - Codex - Push prepared after local verification

- Changed: aligned browser QA selectors with the separate gallery and appointment dialogs, updated its expected hero asset, and excluded the tracked Trail hook from app linting.
- Files changed in this step: scripts/qa.mjs, eslint.config.mjs, updates.md, plus the previously recorded page, gallery, form, analytics, attribution, and documentation changes.
- Checks: typecheck, full ESLint, production build, attribution cases, mocked Pages Function source forwarding, and focused mobile popup/desktop embedded Meta and GTM Lead tests passed. Full browser QA still fails its pre-existing service-marquee movement assertion after the dialog and image assertions were corrected. No real webhook request was sent during this step.
- Decisions: DEC-093 through DEC-108 as applicable. Next: commit and push origin/main, verify deployment and live webhook/analytics; inspect the independent marquee QA timing failure separately.

### 2026-12-16 13:10 IST - COMPLETED - Codex - Removed gallery counter

- Changed: removed the "04 / 04" slide counter beneath the gallery mosaic.
- Files changed: components/LandingPage.tsx, updates.md.
- Checks: source inspection; no tests run for this markup-only removal.
- Decisions: no new decision required. Next: review the gallery visually in the browser when convenient.

### 2026-12-16 13:22 IST - STARTED - Codex - Remove gallery slide counter

- Task: remove the bottom-right gallery slide counter requested by the user.
- Intended files: components/LandingPage.tsx, app/globals.css if needed, and updates.md.
- Assumption: remove the collage overlay counter while preserving gallery navigation and the full-image viewer controls.

### 2026-12-16 13:23 IST - COMPLETED - Codex - Remove gallery slide counter

- Changed: removed the gallery mosaic's bottom-right slide counter and its unused `.gallery-count` style.
- Files changed: components/LandingPage.tsx, app/globals.css, updates.md.
- Checks: confirmed no `gallery-count` or mosaic counter markup remains; `npm run typecheck`, `npm run lint`, and `git diff --check` passed. ESLint reports 8 pre-existing warnings from generated `.wrangler` bundles and no errors.
- Decisions: no new decision required. Next: refresh the browser preview to confirm the gallery spacing visually.

### 2026-12-16 13:27 IST - STARTED - Codex - Match gallery arrows to Services controls

- Task: replace the gallery text arrows with the circular SVG arrow treatment used by Our Services, adapted to the gallery colors.
- Intended files: components/LandingPage.tsx, app/globals.css, and updates.md.
- Assumption: preserve the existing gallery controls, accessibility labels, navigation behavior, and hover/focus states.

### 2026-12-16 13:28 IST - COMPLETED - Codex - Match gallery arrows to Services controls

- Changed: replaced the gallery text arrows with inline SVG chevrons and a circular 48px button treatment matching Our Services; kept the gallery's dark teal border, icon, and hover/focus colors.
- Files changed: components/LandingPage.tsx, app/globals.css, updates.md.
- Checks: `npm run typecheck`, `npm run lint`, and `git diff --check` passed. ESLint reports 8 existing warnings from generated `.wrangler` bundles and no errors.
- Decisions: no new decision required. Next: refresh the browser preview to review the arrows visually at desktop and mobile widths.

### 2026-12-16 13:30 IST - STARTED - Codex - Place plain gallery arrows in outer gaps

- Task: remove the gallery arrow circles and move the plain arrows to the left and right gaps beside the mosaic, matching Our Services placement.
- Intended files: components/LandingPage.tsx, app/globals.css, and updates.md.
- Assumption: keep the current SVG arrow icons, colors, click behavior, and accessible labels.

### 2026-12-16 13:31 IST - COMPLETED - Codex - Place plain gallery arrows in outer gaps

- Changed: removed gallery arrow circles and moved the SVG arrows into absolute left/right positions outside the mosaic, matching the Our Services layout; mobile offsets use the narrower outer gaps.
- Files changed: components/LandingPage.tsx, app/globals.css, updates.md.
- Checks: `npm run typecheck`, `npm run lint`, and `git diff --check` passed. ESLint reports 8 existing warnings from generated `.wrangler` bundles and no errors.
- Decisions: no new decision required. Next: refresh the browser preview to review desktop and mobile arrow spacing.

### 2026-12-16 13:37 IST ó STARTED ó Codex ó Fix appointment field stretching

- Task: correct the oversized phone input shown when the adjacent full-name field displays a validation error.
- Intended files: app/globals.css and updates.md.
- Assumption: the screenshot shows the shared form's two-column layout; preserve current form behavior and the existing gallery edits.

### 2026-12-16 13:38 IST ó COMPLETED ó Codex ó Keep appointment inputs aligned during validation

- Changed: set form rows to pack their contents at the top so an adjacent validation message cannot stretch or shift an input.
- Files changed: app/globals.css, plan.md, updates.md.
- Checks: browser measurements at 390px and 1024px with the full-name error visible showed both inputs at 48px high with aligned top edges; npm run typecheck and git diff --check passed. Trail was queried after the change.
- Decisions: no new product decision; this corrects the existing shared form layout. Next: refresh the page and confirm the same state in the appointment dialog; other launch blockers in plan.md remain open.

### 2026-12-16 13:52 IST ó STARTED ó Codex ó Match photo viewer arrows to gallery controls

- Task: make the popup photo viewer arrows use the same icon theme as the gallery controls.
- Intended files: components/LandingPage.tsx, app/globals.css, plan.md, and updates.md.
- Assumption: retain the viewer's circular white controls on the dark overlay while matching the gallery's SVG chevrons and interaction states.

### 2026-12-16 13:54 IST ó COMPLETED ó Codex ó Match photo viewer arrows to gallery controls

- Changed: replaced the viewer's text arrows with the same SVG chevrons used by the gallery controls; matched icon size, stroke, and hover/focus motion while retaining the viewer's white circular targets.
- Files changed: components/LandingPage.tsx, app/globals.css, plan.md, updates.md.
- Checks: browser checks at 390px and 1440px confirmed both icons render and Next advances the image; npm run typecheck passed; Trail refreshed after edits.
- Decisions: no new decision; this extends the existing gallery control style. Next: review the viewer visually on a real phone during Phase 5 QA.

### 2026-12-16 13:56 IST ó STARTED ó Codex ó Soften gallery viewer photo changes

- Task: replace the instant image swap after viewer arrow navigation with a short fade.
- Intended files: components/LandingPage.tsx, app/globals.css, plan.md, updates.md.
- Assumption: animate the displayed image on each selection change and use the existing reduced-motion CSS rule to minimize motion for users who request it.

### 2026-12-16 13:58 IST ó COMPLETED ó Codex ó Soften gallery viewer photo changes

- Changed: remounted the selected viewer image on navigation and added a 360ms fade-in; reduced-motion users receive an effectively instant change.
- Files changed: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, updates.md.
- Checks: browser checks at 390px and 1440px confirmed the selected image changes and the 360ms animation runs; a reduced-motion browser check confirmed a 0.01ms duration; npm run typecheck and git diff --check passed; Trail refreshed after edits.
- Decision: DEC-109. Next: review the transition on a real phone during Phase 5 QA; unrelated launch blockers remain open.

### 2026-12-16 14:01 IST ó STARTED ó Codex ó Fade gallery preview changes

- Task: extend the recently added gallery fade to the five-photo preview mosaic on manual and automatic advance.
- Intended files: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, updates.md.
- Assumption: use the same 360ms fade and respect the existing reduced-motion rule; keep tile click behavior and gallery timing.

### 2026-12-16 14:02 IST ó COMPLETED ó Codex ó Fade gallery preview changes

- Changed: all five preview tiles restart the 360ms fade whenever the gallery index changes, covering arrow clicks and automatic advances; reduced-motion users receive an effectively instant change.
- Files changed: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, updates.md.
- Checks: browser checks at 390px and 1440px confirmed manual navigation changes the preview and runs the fade; a reduced-motion check confirmed 0.01ms duration; an automatic-advance check confirmed the same animation; npm run typecheck passed; Trail refreshed after edits.
- Decision: DEC-110 extends DEC-109 to the preview. Next: review the transition on a real phone during Phase 5 QA; unrelated launch blockers remain open.

### 2026-12-16 14:03 IST ó STARTED ó Codex ó Add direction to gallery preview fade

- Task: add a subtle slide-in to the preview collage while retaining its fade.
- Intended files: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, updates.md.
- Assumption: Next and automatic changes enter from the right, Previous enters from the left; keep the offset small and respect reduced motion.

### 2026-12-16 14:05 IST ó COMPLETED ó Codex ó Add direction to gallery preview fade

- Changed: preview tiles now move 14px into place with the existing 360ms fade. Next and automatic changes enter from the right; Previous enters from the left. Reduced-motion preference remains respected.
- Files changed: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, updates.md.
- Checks: browser checks at 390px and 1440px confirmed image changes, correct arrow direction, animation, and reduced-motion duration; npm run typecheck, npm run lint, and git diff --check passed. Lint reported 8 existing generated .wrangler warnings. Trail refreshed after edits.
- Decision: DEC-111. Next: review the motion on a real phone during Phase 5 QA; unrelated launch blockers remain open.

### 2026-12-16 14:46 IST ó STARTED ó Codex ó Remove preview fade flash

- Task: remove the opacity fade from gallery preview changes while retaining its directional slide.
- Intended files: app/globals.css, plan.md, decisions.md, updates.md.
- Assumption: the correction applies to the five-photo preview; the user previously accepted the popup viewer fade.

### 2026-12-16 14:47 IST ó COMPLETED ó Codex ó Remove preview fade flash

- Changed: removed opacity changes from the five-photo preview animation while keeping the small directional slide; the popup viewer retains its accepted fade.
- Files changed: app/globals.css, plan.md, decisions.md, updates.md.
- Checks: browser checks at 390px and 1440px confirmed preview tile opacity stays 1 through Next and Previous transitions and popup images still use their fade; npm run typecheck and git diff --check passed; Trail refreshed after edits.
- Decision: DEC-112 supersedes DEC-110 and DEC-111 for preview animation. Next: review the slide on a real phone during Phase 5 QA; unrelated launch blockers remain open.

### 2026-12-16 15:36 IST ó STARTED ó Codex ó Slow gallery preview slide

- Task: increase the gallery preview's directional slide duration in response to user feedback that it is too quick.
- Intended files: app/globals.css, plan.md, decisions.md, updates.md.
- Assumption: adjust only the preview transition timing; keep the popup fade and reduced-motion behavior.

### 2026-12-16 15:37 IST ó COMPLETED ó Codex ó Slow gallery preview slide

- Changed: increased preview slide timing from 360ms to 650ms with ease-in-out timing; retained the 14px movement, full opacity, and separate 360ms popup fade.
- Files changed: app/globals.css, plan.md, decisions.md, updates.md.
- Checks: browser checks at 390px and 1440px confirmed 650ms preview timing, full opacity, unchanged popup timing, and reduced-motion behavior; git diff --check passed; Trail refreshed after edits.
- Decision: DEC-113. Next: review the timing on a real phone during Phase 5 QA; unrelated launch blockers remain open.

### 2026-12-16 15:39 IST ó STARTED ó Codex ó Make gallery preview slide continuously

- Task: replace the small tile entrance effect with a true two-collage slide so the current preview remains visible while the next enters.
- Intended files: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, updates.md.
- Assumption: retain the five-tile collage, 650ms timing, arrow and automatic behavior, popup viewer, and reduced-motion support.

### 2026-12-16 15:45 IST ó COMPLETED ó Codex ó Make gallery preview slide continuously

- Changed: replaced the tile entrance effect with two fully opaque collages that slide together for 650ms. The outgoing collage stays visible until the incoming one arrives; Next, Previous, and automatic rotation use the same transition. Reduced-motion users get an immediate change.
- Files changed: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, updates.md.
- Checks: browser checks at 320px, 390px, and 1440px confirmed both collages coexist and move during the transition, settle to one clickable collage, do not cause page overflow, and support reverse and automatic navigation. Reduced-motion navigation changed immediately. npm run typecheck and npm run lint passed; lint reported 8 existing generated .wrangler warnings. git diff --check passed; Trail refreshed after edits.
- Decision: DEC-114 supersedes DEC-112 and DEC-113 for preview animation. Next: review the continuous slide on a real phone during Phase 5 QA; unrelated launch blockers remain open.

### 2026-12-16 15:46 IST ó STARTED ó Codex ó Show full images in gallery preview

- Task: stop gallery preview tiles from cropping people and other image content.
- Intended files: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, updates.md.
- Assumption: preserve the five-tile collage and slide interaction while fitting every full photo within its tile, using a subdued backdrop where aspect ratios differ.

### 2026-12-16 15:49 IST ó COMPLETED ó Codex ó Show full images in gallery preview

- Changed: made every preview image fit entirely within its tile and used a muted blurred copy of the same image behind any unused space. Shortened the desktop collage to reduce empty space around wide photos. The two-collage slide and popup viewer remain functional.
- Files changed: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, updates.md.
- Checks: visually reviewed initial and portrait-heavy collage states at 390px and 1440px; browser checks confirmed object-fit: contain and backdrop on all tiles, slide operation, and no horizontal overflow at 320px. npm run typecheck, npm run lint, and git diff --check passed; lint reported 8 existing generated .wrangler warnings. Trail refreshed after edits.
- Decision: DEC-115. Next: verify the gallery on a real phone during Phase 5 QA; unrelated launch blockers remain open.

### 2026-12-16 15:50 IST ó STARTED ó Codex ó Update concern dropdown

- Task: add Hydrafacial as the first concern choice and make the placeholder unselectable.
- Intended files: lib/appointment.ts, components/AppointmentForm.tsx, plan.md, decisions.md, updates.md.
- Assumption: the new user instruction overrides the PDF's earlier option list; all form placements and server validation continue using the shared concern definition.

### 2026-12-16 15:51 IST ó COMPLETED ó Codex ó Update concern dropdown

- Changed: added Hydrafacial as the first shared concern choice and disabled the empty Select your concern option. Updated the form schema and recorded DEC-116.
- Files changed: lib/appointment.ts, components/AppointmentForm.tsx, plan.md, decisions.md, updates.md.
- Checks: browser checks confirmed the embedded and dialog forms show Hydrafacial first, the placeholder is disabled, and keyboard Home cannot reselect it after Hydrafacial is chosen. Shared validation accepts Hydrafacial and rejects the empty concern. npm run typecheck, npm run lint, and git diff --check passed; lint reported 8 existing generated .wrangler warnings. Trail refreshed after edits.
- Decision: DEC-116. Next: real-device form QA and the unrelated launch blockers in plan.md remain open.

### 2026-12-16 16:09 IST ó STARTED ó Codex ó Restore edge-to-edge gallery preview framing

- Task: remove the added blurred inset treatment and fill each preview tile while keeping faces in view through per-photo crop positioning.
- Intended files: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, updates.md.
- Assumption: preserve the original photo files and continuous collage slide; use CSS focal positions rather than altering source imagery.

### 2026-12-16 16:11 IST ó COMPLETED ó Codex ó Restore edge-to-edge gallery preview framing

- Changed: removed the blurred tile backdrop and contained image treatment, restored edge-to-edge image coverage and the earlier desktop collage height, and set focal positions for portrait photos so faces stay visible. Original image files and the popup viewer remain unchanged.
- Files changed: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, updates.md.
- Checks: visually reviewed the portrait-heavy collage at 390px and 1440px; browser checks confirmed all tiles use cover with the intended focal positions, the continuous slide works at 320px and 1440px, and no horizontal overflow occurs. npm run typecheck, npm run lint, and git diff --check passed; lint reported 8 existing generated .wrangler warnings. Trail refreshed after edits.
- Decision: DEC-117 supersedes DEC-115. Next: review the framing on a real phone during Phase 5 QA; unrelated launch blockers remain open.

### 2026-12-16 17:11 IST ó STARTED ó Codex ó Add progressive gallery image loading

- Task: show a tiny blurred version of each gallery photo while its full WebP loads, then sharpen smoothly in both the preview and popup viewer.
- Intended files: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, updates.md.
- Assumption: use Next.js static-image blur data for the existing WebP assets and avoid replaying the blur effect after an image has already loaded in this page session.

### 2026-12-16 17:16 IST ó COMPLETED ó Codex ó Add progressive gallery image loading

- Changed: statically imported the eight existing WebP gallery photos so Next.js embeds tiny blur placeholders. Both preview tiles and popup images show the placeholder during loading and sharpen over 420ms after the full WebP arrives. Loaded photos are remembered during the page session to avoid replaying the blur on carousel rotation.
- Files changed: components/LandingPage.tsx, app/globals.css, plan.md, decisions.md, updates.md.
- Checks: throttled-image browser checks confirmed placeholders before full loads and sharp images afterward in both preview and popup; the static export passed npm run build and showed the same behavior when served locally. npm run lint and git diff --check passed; lint reported 8 existing generated .wrangler warnings. Trail refreshed after edits.
- Decision: DEC-118. Next: verify the effect on a real mobile device during Phase 5 QA; unrelated launch blockers remain open.

### 2026-12-16 17:19 IST ó STARTED ó Codex ó Commit and push current work to main

- Task: review the current gallery, form, and documentation changes, commit them with the configured user identity, and push main to origin.
- Intended files: current tracked changes plus updates.md for the handoff record.
- Assumption: the user's explicit push request authorizes committing the current reviewed work; existing launch blockers do not prevent pushing the frontend preview.

### 2026-12-16 17:21 IST ó COMPLETED ó Codex ó Commit and push current work to main

- Changed: committed the reviewed gallery transitions, progressive image loading, photo framing, appointment form changes, and related documentation; pushed commit 0caa720 to origin/main.
- Files changed: app/globals.css, components/AppointmentForm.tsx, components/LandingPage.tsx, lib/appointment.ts, plan.md, decisions.md, updates.md.
- Checks: npm run build and npm run lint passed in the preceding implementation session; throttled gallery loading and mobile/desktop preview checks passed there. Staged git diff --check passed; origin/main matched local main after the push. Lint retains 8 existing generated .wrangler warnings.
- Decisions: DEC-109 through DEC-118. Next: complete real-device Phase 5 QA and resolve the launch blockers recorded in plan.md before publishing.

### 2026-12-25 09:42 IST ‚Äî STARTED ‚Äî Codex ‚Äî Audit Meta data sharing

- Local containment in layout, appointment form, Pixel helper and project logs. Assume no events cleared until account review.

### 2026-12-25 09:45 IST ‚Äî BLOCKED ‚Äî Codex ‚Äî Meta audit

- Removed Pixel and GTM loaders in app/layout.tsx and Lead in components/AppointmentForm.tsx and lib/meta-pixel.ts. Updated plan.md and decisions.md (DEC-119).
- Typecheck and lint passed with eight existing warnings. Trail refreshed. Mock submissions at 390 and 1440px with synthetic URL fields produced zero tracking requests.
- Next deploy containment and verify in Meta Events Manager. Account access required for custom conversions, restrictions and server events. Production still loads both scripts.

### 2026-12-25 10:09 IST ‚Äî STARTED ‚Äî Codex ‚Äî Diagnostics follow-up

- Verify DEC-119 for production, check publishing access and document the alert. Assume the clinic needs uninterrupted Make delivery.

### 2026-12-25 10:11 IST ‚Äî BLOCKED ‚Äî Codex ‚Äî Diagnostics follow-up

- Published DEC-119 to main as 7d8ec2d. Production export passed mocked form checks at 390 and 1440px with no Meta or Google tracking requests. Trail refreshed. Live page still loads both scripts.
- Cloudflare account lacks Follicare project. Next deploy main to follicare-consult, verify live and review Meta settings. See Meta-audit.md and Phase 5.

### 2026-12-25 10:43 IST ‚Äî STARTED ‚Äî Codex ‚Äî Restore measurement and publish privacy page

- Update tracking, forms, footer, styles and privacy page. Use optional visit measurement and keep medical enquiry details in the clinic workflow.

### 2026-12-25 10:52 IST ‚Äî STARTED ‚Äî Codex ‚Äî Doctor profile comparison

- Create a temporary HTML preview outside the site and save the project preference in Trail.

### 2026-12-25 10:53 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Doctor profile comparison

- Opened Follicare-Meet.html in the Windows temp folder. Verified all three options, fonts and width at 390 and 1440px. Saved preference l-07bd116c. Phase status pending selection and credential confirmation. Next apply the selected draft after approval.

### 2026-12-25 10:55 IST ‚Äî BLOCKED ‚Äî Codex ‚Äî Live measurement and privacy page

- Published e647ac1 (DEC-120) to main and verified the live privacy page and consent choices. Updated app/layout.tsx, app/globals.css, app/privacy/page.tsx, components/AppointmentForm.tsx, components/LandingPage.tsx, components/TrackingPreferences.tsx, lib/analytics.ts, decisions.md and plan.md.
- Build and lint passed with eight existing warnings. Trail refreshed. Mobile and desktop tests with intercepted requests verified GA4, Make campaign fields, consent and privacy links. Meta initialized and counted one visit internally but no outbound PageView was observed. No live records created.
- Next verify Meta Test events and review account settings for automatic matching and inferred events. Keep appointment reporting in Make pending Meta review. Confirm clinic retention and privacy contact.

### 2026-12-25 10:55 IST ‚Äî STARTED ‚Äî Codex ‚Äî Apply compact doctor profile

- Apply selected Version 1 in LandingPage.tsx and globals.css, check punctuation and push main.

### 2026-12-25 10:57 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Compact doctor profile

- Applied DEC-121 in LandingPage.tsx and globals.css, capped tablet portrait width and corrected preview punctuation. Updated plan, decisions and Trail preference. Build passed, lint had eight existing Wrangler warnings. Verified 320‚Äì1440px layouts and refreshed Trail. Next confirm credentials and verify deployment.

### 2026-12-25 11:07 IST ‚Äî STARTED ‚Äî Codex ‚Äî Center the hero portrait

- Crop a separate hero asset to 1341 √ó 1173 and update the layout and QA checks. Preserve the gallery photo.

### 2026-12-25 11:08 IST ‚Äî COMPLETED ‚Äî Codex ‚Äî Centered hero crop

- DEC-122: added public/images/dr-sushil-singh-hero.webp and updated LandingPage.tsx, globals.css, scripts/qa.mjs, plan and decisions. Build passed, Trail refreshed, browser verified 1341 √ó 1173 at six widths from 320 to 1440. Next review locally before publishing. Higher-resolution source would improve sharpness.

### 2026-12-25 11:09 IST ‚Äî STARTED ‚Äî Codex ‚Äî Publish hero crop

- Push DEC-122 to main and check production.
