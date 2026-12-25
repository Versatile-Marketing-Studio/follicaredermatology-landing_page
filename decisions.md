# Decision log

Record durable choices here so future sessions do not repeat settled discussions. Never reuse an ID. When a decision changes, add a new entry and mark the earlier one **Superseded** with a link to the replacement ID.

### DEC-058 — Serve the clinic reception photo from an AVIF source

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user requested a more web-optimized format for the image beside “Visit Follicare in Kolkata.”
- Decision: replace the 936×806, 117,232-byte JPEG with a visually reviewed 936×806 AVIF at 29,469 bytes, keeping the original JPEG in the ignored `.tools/asset-backup` directory.
- Consequence: the page references a source asset about 75% smaller. Next.js may serve resized variants according to the visitor's browser and viewport. Image campaign-use approval remains pending.

## Open decisions

### DEC-041 — Use Google's clinic marker and place panel

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user supplied a Google Maps reference with a red clinic pin and native place panel, clarifying that the decorative pointer was not the intended result.
- Decision: embed a Google Maps search for the clinic's named listing with its native marker and open place panel. Remove the custom pointer and address overlay, and show the map in its original colors. Google's panel provides the link to open the location in Maps.
- Consequence: the location display matches the reference more closely. Confirm the listing, address, third-party map/privacy handling, and any Google-supplied listing details before publication.

### DEC-040 — Show a clinic pointer on the booking map

- Date: 2026-12-06
- Status: **Superseded** by DEC-041
- Context: the user requested a visible location pointer for the clinic on the existing booking map.
- Decision: place a decorative, brand-colored pointer at the center of the map embed, which is queried with the clinic address from the official website. Keep the address card and Google Maps directions link.
- Consequence: the clinic location is visually marked in the preview. Confirm the precise map placement and address with the clinic before publication.

### DEC-012 — Explore a modern sans-serif typography direction

- Date: 2026-12-05
- Status: **Superseded** by DEC-014
- Context: the user supplied a healthcare landing-page reference with rounded sans-serif headlines and compact sans-serif interface text, asking for Follicare's typography to be closer to it.
- Decision: propose Sora for display headings and DM Sans for body, navigation, buttons, and forms; compare Plus Jakarta Sans + DM Sans as a softer alternative. The exact pair awaits selection.
- Consequence: the current Cormorant Garamond + Montserrat implementation and DEC-009 remain in place until the new type direction is selected and visually checked.

### DEC-007 — Sunday clinic hours remain unpublished until confirmed

- Date: 2026-12-05
- Status: **Deferred**
- Context: the official Follicare contact page says Sunday is closed, while an official treatment page says Sunday is by appointment only.
- Decision: do not choose or publish either version until the clinic confirms the correct schedule.
- Consequence: copy and launch QA must treat Sunday hours as a blocker.

### DEC-006 — Technology and hosting stack are not selected yet

- Date: 2026-12-05
- Status: **Superseded** by DEC-008 for the frontend stack; hosting remains deferred.
- Context: the supplied material defines behavior but does not name a framework, backend, host, domain, or deployment owner.
- Decision: keep the delivery plan implementation-neutral until those constraints are known.
- Consequence: agents may propose options but must not lock the repository into a stack merely by assumption.

## Accepted decisions

### DEC-069 — Cover narrow phones and ultrawide displays in responsive QA

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user requested the whole landing page work across the phone, tablet, desktop, and ultrawide viewport sizes discussed. The 320px bottom sheet check found its close button beyond the right edge.
- Decision: test the twelve requested CSS-pixel viewports in browser QA. Keep the phone header booking button at least 48px tall; anchor the phone bottom sheet to the viewport and scale its title so its close control stays visible at 320px. At widths of 2200px and above, allow the hero grid, heading, lede, and image to grow while keeping the rest of the page's readable content width.
- Consequence: the frontend preview has viewport coverage from 320px to 3440px without page-wide horizontal overflow. Real-device and launch checks remain pending.

### DEC-056 — Hero people: short, subtle settle from ~90% visible

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user found DEC-055 too slow and too large (starting fully hidden). The intended animation is a small slide: the image is already about 90% visible at the start.
- Decision: start the foreground at `translate3d(0, 10%, 0)` and settle straight upward over 1200ms with `cubic-bezier(0.25, 0.6, 0.3, 1)` (soft ease-out, no overshoot) after a 100ms delay.
- Consequence: supersedes DEC-055's distance, duration and easing. Vertical-only motion, clip and reduced-motion behaviour are unchanged.

### DEC-055 — Hero people emerge from fully hidden, slowly

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user found 30% too little and asked for 110%, with a slow, smooth, very subtle rise that never feels jumpy.
- Decision: start the foreground at `translate3d(0, 110%, 0)` (fully hidden below the panel's bottom clip) and rise straight up over 2200ms with `cubic-bezier(0.33, 0, 0.15, 1)` (soft start, long gentle landing, no overshoot) after a 100ms delay; `will-change: transform` keeps it on the compositor.
- Consequence: supersedes DEC-054 (distance) and DEC-052/DEC-054's 850ms ease-out timing. Vertical-only motion, clip and reduced-motion behaviour are unchanged. The people land about 1s after the last headline word.

### DEC-054 — Deepen the hero people rise to 30% of their height

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user asked for the slide-in to start 30% further down; 28px read as too subtle.
- Decision: the foreground starts at `translate3d(0, 30%, 0)` (30% of the people layer's own height, ≈170px at 1440×900, ≈94px on a 390px phone) and rises straight up over the unchanged 850ms ease-out with 100ms delay. The panel's bottom-edge clip hides the lower part while it rises.
- Consequence: supersedes DEC-052's 28px travel distance only; vertical-only motion, clip and reduced-motion behaviour are unchanged.

### DEC-053 — Seat the hero foreground behind the panel edges

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user identified visible gaps along the patient's right edge and the people's bottom edge. The intended illusion is that the people are inside the pale box behind its boundary.
- Decision: let the foreground extend slightly past the panel's right and bottom edges, then clip it at those two edges and the rounded lower-right corner while retaining the left clipboard overlap and the bottom-to-top slide.
- Consequence: the final image fills those edges and the moving layer stays inside the box. This refines DEC-051's crop; DEC-052's vertical motion remains in use.
- Implementation (2026-12-06, Claude Code): the overhang is baked into the asset, not produced by CSS stretching. `public/images/hero-people-seated.webp` extends the figures' right and bottom edge pixels (smoothed, with the patient's shoulder tapered) past the panel's measured edges (x 1276, y 1152 of 1341×1173). The clip sits 4 artwork px outside those edges with a matching ~82px corner, so the people also cover the panel's anti-aliased rim. The hero frame is width-capped rather than height-capped, so it always keeps the artwork ratio and both layers stay pixel-aligned on short desktop viewports. The earlier `object-fit: fill` stretch distorted the people and let them spill past the panel at 1440×700.

### DEC-052 — Slide hero people straight up

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: after reviewing the layered hero, the user specified that the doctor and patient slide from bottom to top.
- Decision: remove the 10px horizontal travel from the foreground entrance. Keep the fixed panel, 28px upward travel, 850ms easing, bottom crop, and reduced-motion behavior.
- Consequence: the foreground moves only vertically. This supersedes DEC-051's motion direction; its layer and crop choices remain in use.

### DEC-051 — Separate the hero panel and people for a subtle entrance

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview; motion direction superseded by DEC-052
- Context: the user clarified that the right-side panel must stay still while the doctor and patient slide subtly into it. The flattened image left an awkward edge beneath the hand and clipboard compared with the reference.
- Decision: derive two transparent WebP layers from the supplied consultation image: a stationary pale panel and a doctor-patient foreground. Keep their final lower edges aligned, clip the moving foreground at the panel bottom, and ease the foreground 10px horizontally and 28px vertically into place over 850ms. Show the final state without motion for reduced-motion visitors.
- Consequence: the right-side hero can move independently while preserving the existing layout and headline sequence. Generated layer fidelity, depicted identities, and campaign-use consent require review before publication. This supersedes DEC-050's static-image choice only.

### DEC-050 — Build the hero headline word by word

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview; static-image choice superseded by DEC-051
- Context: the user supplied sequential frames of a healthcare hero and asked for its entrance to be closely adapted. The frames show the image in place first, with the pill and booking action becoming visible while the headline builds progressively.
- Decision: keep Follicare's current hero copy, image, and layout. Show the image from the first frame, bring in the pill and appointment button early, reveal the eight headline words in order with short fades and a slight lift, and introduce the supporting sentence last. Disable the sequence for reduced motion; keep all content visible without JavaScript.
- Consequence: the reference's pacing replaces the earlier line wipe and image entrance in DEC-047. Other section reveals from DEC-047 remain in place.

### DEC-049 — Prepare the booking map before it enters view

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user reported that the booking map takes too long to load. The Google Maps iframe was lazy-loaded and its display was also held by a one-second image wipe.
- Decision: keep the existing Google listing embed, but switch its iframe to eager loading when it comes within 1800px of the viewport. Remove the map's scroll reveal while retaining lazy loading when visitors are near the top of the page.
- Consequence: the map request begins earlier during a visit and the map can display as soon as Google supplies it. Loading still depends on Google and the visitor's connection.

### DEC-048 — Keep scroll reveal targets observable

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the services heading stayed hidden on desktop because its full clip-path prevented IntersectionObserver from treating the target as visible. Image-wipe targets used the same pattern.
- Decision: keep the observed section element unclipped and apply the visual wipe to its inner heading, text, image, or iframe. Test the completed visible state after scrolling on desktop. Preserve DEC-047 motion timing and reduced-motion behavior.
- Consequence: the services text and clinic/map imagery can reveal reliably during scrolling and anchor navigation.

### DEC-047 — Make the existing section animation more expressive

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview; hero entrance superseded by DEC-050
- Context: the user found the first calm motion pass too simple and asked for a stronger interpretation of the supplied Pinterest animation.
- Decision: keep the existing sections and interactions but use a line-wipe hero headline, a directional hero image reveal, staggered concern and FAQ items, a rising doctor portrait, alternating copy slides, and clinic/map image wipes. Use CSS with the existing IntersectionObserver, keep the final doctor overlap and booking controls intact, and preserve reduced-motion and no-JavaScript visibility.
- Consequence: motion is more varied and visible without adding medical content, dependencies, or delays to form behavior.

### DEC-046 — Adapt the Pinterest motion to existing sections

- Date: 2026-12-06
- Status: **Superseded** by DEC-047 for motion intensity and choreography
- Context: the user supplied an 18-second Pinterest healthcare-site animation video and chose a calm adaptation on existing Follicare sections, without adding the video's new content sections.
- Decision: stage the hero eyebrow, heading lines, supporting text, CTA, and image with short CSS entrance animations. Reveal existing section groups once as they enter the viewport using one IntersectionObserver and opacity/short vertical motion; fade the doctor portrait without moving its carefully positioned cutout. Keep fixed booking controls, the popup, form fields, and FAQ interaction timing independent of these reveals. Honor reduced motion and leave content visible if JavaScript is unavailable.
- Consequence: the page gains motion similar in rhythm to the reference without extra claims, media, dependencies, or delays to the appointment path.

### DEC-045 — Give the doctor cutout visible backdrop padding

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user observed that the white coat extended outside the tan rounded backdrop and requested a larger box with space on both sides, using the supplied reference again.
- Decision: widen the CSS backdrop beyond the cutout on the left and right, keeping the doctor's head above its top edge. Use responsive side spacing and stack this section through 740px so the wider backdrop does not crowd the copy. Keep the cutout, dot accent, and booking action.
- Consequence: the coat now sits inside the rounded backdrop with visible tan margins on phone, tablet, and desktop without horizontal overflow.

### DEC-044 — Add a warm rounded backdrop behind the doctor

- Date: 2026-12-06
- Status: **Superseded** by DEC-045 for backdrop width; its color, dot accent, and no-floating-words choices remain in use
- Context: the user approved borrowing the rounded backdrop and subtle decorative accent from a doctor portrait reference after discussing whether floating text would suit this appointment page.
- Decision: add a muted tan rounded panel and one small dotted accent behind the transparent doctor portrait using CSS. Keep the head crossing into the white space, leave the doctor copy and booking action unchanged, and narrow the copy at intermediate desktop widths so it stays clear of the portrait. Add no floating words.
- Consequence: the About section gains depth without adding unapproved medical or promotional copy; the decoration remains lightweight and responsive.

### DEC-043 — Make the doctor's head visibly cross the panel edge

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user clarified that the portrait rising out of the brown panel is intentional and must be visible, not merely implied by a cutout aligned near its top edge.
- Decision: size the desktop portrait from the panel height so its top extends into the white gap at every desktop width. On phones, show the portrait before the copy and pull its head above the panel with a negative top margin. Keep its lower edge seated on the brown panel.
- Consequence: the visual overlap now remains visible across responsive widths; preserve enough white gap after the concern cards for the head.

### DEC-042 — Use a transparent doctor cutout in the About section

- Date: 2026-12-06
- Status: **Superseded** by DEC-043 for portrait placement; its cutout and copy choices remain in use
- Context: the user supplied the first Dr. Sushil Singh photograph and a reference showing a compact dark doctor introduction with the portrait rising above its top edge.
- Decision: use an image-generated, higher-resolution transparent cutout of the official portrait, tightly framed around the visible doctor, in a dark brown panel with the existing doctor copy and appointment action on the left. Stack copy and portrait on narrow screens. Keep the original photograph in the repository for provenance.
- Consequence: the portrait and its identity details need the doctor's visual review, and campaign-use approval remains required before publication.

### DEC-039 — Use the reference's three-part footer in Follicare colors

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user supplied a dark footer reference with a logo column, contact/social column, navigation, a newsletter action, and a lower legal row.
- Decision: build a three-column footer with Follicare's logo and draft positioning, official-site Instagram/Facebook/YouTube links plus draft email/phone, local section navigation, and a booking action that opens the shared form. Use the existing brown, cream, and gold palette with fine dividers. Keep privacy/contact links and add a back-to-top link. A newsletter is omitted because no signup destination or consent flow is approved.
- Consequence: the footer follows the reference's hierarchy while supporting the page's appointment goal. Verify contact/social details and privacy links before publication.

### DEC-038 — Pair the embedded booking form with a clinic map

- Date: 2026-12-06
- Status: **Superseded** by DEC-041 for map presentation; the form/map layout remains in use
- Context: the user supplied a map-left/form-right booking reference and asked to apply it to the Book Your Appointment section.
- Decision: place the existing shared embedded appointment form in a warm-white rounded card to the right of a lazy-loaded Google Maps embed for the clinic's official-site address. Add a directions link and address overlay. On wider screens, pair the first two form fields and use compact empty-error spacing; on narrow screens, show the form before the map. Keep the form fields and validation unchanged.
- Consequence: the reference's composition is used without adopting unrelated fields or colors. Confirm the address and third-party map/privacy requirements before publication.

### DEC-037 — Start the FAQ accordion fully collapsed

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user requested that the first FAQ no longer be open by default.
- Decision: initialize the open FAQ state to `null`, leaving all five answers closed until selected. Keep DEC-036's easing and one-at-a-time interaction.
- Consequence: the section starts compactly and expands only when a visitor asks to read an answer.

### DEC-036 — Ease FAQ expansion and collapse

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user found the native FAQ disclosure's instant expansion abrupt and requested a restrained eased animation.
- Decision: use accessible buttons with `aria-expanded` and linked panels, keeping one item open at a time. Animate panel height and arrow rotation over 420 ms with an ease-out curve, with a subtle answer reveal. Honor the existing reduced-motion rule. Keep the five exact FAQ questions and answers from DEC-035.
- Consequence: both opening and closing have visible motion without changing the content or section palette.

### DEC-035 — Use the official homepage FAQ wording exactly

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user corrected the previous paraphrase and explicitly requested the site's exact FAQ text.
- Decision: use the five questions and answers verbatim from the linked homepage's FAQPage structured data. Keep DEC-034's accordion layout and Follicare palette.
- Consequence: the preview contains the official site's result timelines and pain-related statements. Clinic medical-content approval remains required before publication.

### DEC-034 — Use the homepage FAQ topics in a Follicare-colored accordion

- Date: 2026-12-06
- Status: **Superseded** by DEC-035 for FAQ wording; its layout and color choices remain in use
- Context: the user supplied a two-column FAQ reference and asked for all FAQs from the linked Follicare homepage. Its FAQPage structured data lists five hair-care questions.
- Decision: use all five topics in a numbered native-details accordion, with a left intro column, rounded warm-tan items, and the existing brown/cream palette. Paraphrase answers for clarity and omit fixed outcomes, timelines, and pain guarantees pending medical-content approval.
- Consequence: the section follows the reference layout without importing its colors or unverified claims. Final FAQ wording still needs clinic approval before publication.

### DEC-033 — Simplify concern card copy

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user asked to remove the divider above “Discuss this concern” and omit the subheading shown under the card title.
- Decision: show only each concern title and its appointment action on all four carousel cards; remove the action divider.
- Consequence: the cards remain consistent and continue opening the shared appointment form.

### DEC-030 — Show concerns as a photo-card carousel

- Date: 2026-12-05
- Status: **Superseded** by DEC-031 for carousel controls and edge treatment; the card direction remains in use
- Context: the user supplied a visual reference and asked for cards in place of the four-row services list beneath “The right conversation starts with your concern.”
- Decision: keep the four existing draft topics, present them as rounded photographic cards with text overlays and horizontal scroll snapping. Place one arrow at each side of the carousel, fade the track's left and right edges, and hide the scrollbar. Omit card numbers and helper text. Selecting a card opens the existing shared appointment dialog. Use generated editorial imagery in the local preview.
- Consequence: the carousel preserves the appointment path while making the section more visual. Card wording and generated imagery require review before publication.

### DEC-031 — Use plain gutter chevrons for the concern carousel

- Date: 2026-12-05
- Status: **Superseded** by DEC-032 for arrow placement; the plain chevron style remains in use
- Context: the user corrected the previous carousel controls and explicitly removed the edge fade.
- Decision: remove the carousel edge mask. Place plain arrowheads without line shafts, circles, borders, or shadows in dedicated left and right gutters beside the scrollable cards. Keep the scrollbar hidden.
- Consequence: the controls do not cover card imagery or text, and card edges remain fully opaque.

### DEC-032 — Keep cards at the section margins and arrows outside

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user clarified that the previous implementation used page width for arrow columns, making the card track narrower than intended.
- Decision: let the carousel track span the full section container, aligning its edges with the section margins. Position the plain chevrons outside that track in the blank page gutters, preserving a 48px control target.
- Consequence: the card area regains its full content width while controls stay visually separate from the cards.

### DEC-029 — Use a cropped vector star in the hero pill

- Date: 2026-12-05
- Status: **Accepted**
- Context: the user supplied a rounded yellow star reference and requested a transparent asset cropped to the visible shape for the “50+ Happy Patients” pill.
- Decision: recreate the star as a compact SVG with a tight viewBox and transparent background, replacing the emoji in the hero pill.
- Consequence: the icon renders consistently at any screen density; the “50+ Happy Patients” claim still requires substantiation before publication.

### DEC-028 — Use Inter Medium for centered navbar links

- Date: 2026-12-05
- Status: **Accepted**
- Context: the user asked for the centered navbar labels to carry more weight.
- Decision: load Inter weights 400 and 500 and use 500 only for the centered “Our Services,” “About Us,” and “FAQs” links. Keep body text and booking controls at 400.
- Consequence: the navigation is clearer while the existing two-font system and primary booking-button emphasis remain intact.

### DEC-027 — Use the requested desktop navbar labels

- Date: 2026-12-05
- Status: **Accepted**
- Context: the user requested “Our Services,” “About Us,” and “FAQs” in the navbar.
- Decision: link those labels to the care section, doctor introduction, and FAQ section respectively. Add an FAQ anchor and account for the sticky header when navigating to sections.
- Consequence: the navbar wording matches the user's latest direction and each link reaches visible content.

### DEC-026 — Simplify and dismiss the phone booking bar

- Date: 2026-12-05
- Status: **Accepted**
- Context: the user said the phone bottom bar does not need WhatsApp now, wants a top-right close control, and found the left-aligned phone hero awkward.
- Decision: show only Book Appointment in the phone bar, add a 48px close target that stays dismissed for the browser session, and center phone hero copy and CTA with the image. Reduce the smallest phone heading size so the final word does not sit alone. This supersedes the PDF's WhatsApp instruction for the preview's persistent mobile bar only.
- Consequence: the future successful-submission WhatsApp handoff remains in scope; the local preview's mobile bar is simpler and can be dismissed.

### DEC-025 — Align the visible hero image with the header booking button

- Date: 2026-12-05
- Status: **Accepted**
- Context: the supplied hero image contains 64 transparent pixels on its right, making the visible photograph stop short of the header booking button despite the shared container edge.
- Decision: position the desktop image's bitmap against the right side of its frame and shift it 2rem to compensate for that transparent padding. Use 3.5rem outer desktop gutters so the image and header action align while the fixed edge booking tab stays clear. Keep the mobile image position unchanged.
- Consequence: the visible image right edge and header button right edge differ by only about 2px at the matching captured viewport; no horizontal page scrolling occurs.

### DEC-024 — Keep the shared header and hero gutters

- Date: 2026-12-05
- Status: **Superseded** by DEC-025 for the desktop gutter size; the shared-container alignment remains in use
- Context: a screenshot with the Pixel Measurement overlay showed the page content clipped on the left while the fixed booking tab stayed anchored to the right.
- Decision: retain the shared centered `.container` layout. At a matching 1397px CSS viewport with 1.25 device scale, automated inspection found 24px left and right gutters for both header and hero and 0px horizontal scroll. Add this viewport to QA rather than offsetting the site to match an overlay-shifted capture.
- Consequence: margin regressions at this size are now checked; an extension-free reproduction is needed before changing the page layout for the captured shift.

### DEC-023 — Restore equal hero columns and refine text spacing

- Date: 2026-12-05
- Status: **Accepted**
- Context: the user rejected the tighter 45/55 image-to-text layout and requested a more professional overall hero rhythm.
- Decision: restore the equal desktop columns and 2rem gap from before DEC-022. On desktop, keep the pill close to the heading and allow more space between the heading, supporting text, and booking button. Preserve the viewport-height image treatment and mobile layout.
- Consequence: the image returns to its earlier size and position while the text block balances more evenly against it.

### DEC-022 — Tighten desktop hero text-to-image spacing

- Date: 2026-12-05
- Status: **Superseded** by DEC-023
- Context: the user supplied a reference showing the consultation image closer to the hero text.
- Decision: use a 45/55 desktop hero column split with a 1rem grid gap. Keep the viewport-height image cap and the stacked mobile layout.
- Consequence: the image sits closer to the headline without horizontal overflow or losing the visible space above and below it.

### DEC-021 — Capitalize the hero pill as “50+ Happy Patients”

- Date: 2026-12-05
- Status: **Accepted** for the preview
- Context: the user specified the exact capitalization for the existing hero pill.
- Decision: display “⭐ 50+ Happy Patients” in the hero and use the same capitalization in current design and launch notes.
- Consequence: the wording is visually final for the preview; the count and satisfaction basis still need substantiation before publication.

### DEC-020 — Keep the desktop hero within the first viewport

- Date: 2026-12-05
- Status: **Accepted**
- Context: the user said the hero extended below their viewport and supplied a reference showing the dark section and image ending at the screen edge.
- Decision: size the desktop hero to at least the viewport height remaining below the 92px header, and cap the image height to preserve space above and below it. Keep the mobile hero naturally scrollable. At unusually short desktop heights, allow content to determine height rather than clipping it.
- Consequence: the next section begins below the first viewport on ordinary desktop sizes. QA checks three desktop heights in addition to the existing width coverage.

### DEC-019 — Use Stack Sans Text weight 300 for the hero heading

- Date: 2026-12-05
- Status: **Accepted**
- Context: the user requested weight 300 after reviewing the 200-weight hero heading.
- Decision: load Stack Sans Text weights 300 and 400; apply 300 to the hero H1 and keep 400 for other headings. Inter remains weight 400 for body and controls.
- Consequence: the 200-weight font is no longer loaded; the two-font system remains in place.

### DEC-018 — Use Stack Sans Text Light for the hero heading

- Date: 2026-12-05
- Status: **Superseded** by DEC-019
- Context: after confirming the hero heading used Stack Sans Text Regular, the user requested weight 200.
- Decision: load Stack Sans Text weights 200 and 400; apply 200 to the hero H1 and keep 400 for other headings. Inter remains weight 400 for body and controls.
- Consequence: the hero heading appears lighter while the two-font system and other heading weights stay as selected.

### DEC-017 — Use warm white for the hero subheading

- Date: 2026-12-05
- Status: **Accepted**
- Context: the user specified `#FFFDFB` for the current hero subheading.
- Decision: apply the existing `--color-paper` token (`#FFFDFB`) to `.hero-lede`. The heading weight was later changed by DEC-018.
- Consequence: the subheading has stronger contrast on the dark hero; the final wording and patient-count claim still need approval.

### DEC-016 — Use a borderless pill and natural hero draft in the preview

- Date: 2026-12-05
- Status: **Accepted** for the preview; copy approval pending
- Context: the user clarified that the pill needs no white border and the reference's Lorem Ipsum was only a visual guide. They requested humanized headline and subheading options.
- Decision: remove the pill border and use “Hair or skin concern? Let’s talk about it.” with “Tell us what’s on your mind. Ask about an appointment with Dr. Sushil Singh at Follicare Dermatology.” as the current two-tone hero draft. Offer alternate pairs for selection.
- Consequence: the visible hero no longer contains placeholder copy. The final wording and the “50+ Happy patients” claim require approval before publication; other DEC-015 layout choices remain in place.

### DEC-015 — Match the supplied hero reference copy and spacing in the preview

- Date: 2026-12-05
- Status: **Superseded** by DEC-016 for the pill border and placeholder copy; layout choices remain in use
- Context: the user corrected the hero reference: the pill requires the ⭐ emoji, the sample heading and subheading must match the reference characters, the heading is two-tone, desktop navigation is centered, and the hero needs visible top and bottom padding.
- Decision: use the reference's Lorem Ipsum heading and subheading verbatim in the frontend preview, color the second heading phrase pale peach, center the nav link group within the header, and pad both edges of the hero around the supplied image. Keep DEC-014's two-font system and DEC-013's optimized image.
- Consequence: the placeholder hero copy must be replaced with approved clinic copy before publication. The “50+ Happy patients” claim still requires substantiation.

### DEC-014 — Stack Sans Text Regular and Inter Regular are the site-wide fonts

- Date: 2026-12-05
- Status: **Superseded** by DEC-018 for the hero heading weight; its two-font choice remains in use
- Context: after reviewing font options and the revised hero, the user explicitly chose Stack Sans Text Regular and Inter Regular throughout the site and supplied the hero-pill text “50+ Happy patients” with a star.
- Decision: load only weight 400 of Stack Sans Text for headings and Inter for body, controls, and navigation. Disable synthetic bold. Show the requested star and exact pill copy in the preview. Keep the existing palette, logo, and image provenance from DEC-009 where unaffected.
- Consequence: Cormorant Garamond and Montserrat are no longer loaded. The numeric patient-satisfaction claim needs substantiation before publication.

### DEC-013 — Use the supplied dark hero and consultation image in the preview

- Date: 2026-12-05
- Status: **Superseded** by DEC-015 for hero copy and spacing; its image and palette choices remain in use.
- Context: the user supplied a specific dark, two-column hero reference and a separate doctor-and-patient image, and requested an optimized right-side hero asset.
- Decision: use the reference's dark brown panel, cream sans-serif heading and booking button, compact eyebrow, and right-aligned supplied image in the hero. Keep existing draft copy and form behavior. Convert the supplied PNG to transparent WebP for the preview. This overrides DEC-009's hero imagery and layout direction only; the rest of that decision remains in effect.
- Consequence: the image is used in the local preview. Confirm the depicted people and campaign-use consent before publication. DEC-012 remains Proposed for the site-wide font choice.

### DEC-011 — Lenis provides global smooth scrolling

- Date: 2026-12-05
- Status: **Accepted**
- Context: the user requested Lenis smooth scrolling on the landing page.
- Decision: wrap the app in `ReactLenis` (from `lenis/react`, v1.3.30) via `components/SmoothScroll.tsx`, mounted in `app/layout.tsx`, with `lerp: 0.1`, `smoothWheel`, `anchors: true`, and `respectReducedMotion: true`. Lenis drives native scroll, so the existing `window.scrollY` popup trigger and anchor links keep working.
- Consequence: smooth scroll is enabled on wheel and anchor navigation and is automatically disabled when the user prefers reduced motion.

### DEC-010 — Frontend forms must not imply a lead was captured

- Date: 2026-12-05
- Status: **Accepted**
- Context: the user requested frontend work only, while the PDF's thank-you and Meta event depend on a confirmed submission.
- Decision: implement the same visible form, validation, and A/B/C/D entry points now; a valid preview submission explicitly says no enquiry was sent. Add real success, Google Sheets delivery, and Meta Lead tracking only with the later endpoint.
- Consequence: no fake success state or analytics conversion can occur in this phase.

### DEC-009 — Translate the official brand into a refined ad page

- Date: 2026-12-05
- Status: **Superseded** by DEC-013 for the hero and DEC-014 for typography; its palette and official-reference provenance remain in use.
- Context: the user chose a refined match to the official site and approved official-site imagery for the preview.
- Decision: use the site's brown, tan, peach, Cormorant Garamond display type, and official logo/doctor/clinic photographs. Use Montserrat, also declared on the site, for body text while Futura rights are unconfirmed. Keep source values and provenance in `.hallmark/brand-spec.md` and `design.md`.
- Consequence: campaign use of the images and clinic facts still requires approval before publication.

### DEC-008 — Next.js frontend with local Hallmark tooling

- Date: 2026-12-05
- Status: **Accepted**
- Context: the user selected Next.js and React and required the Hallmark repository locally for design work.
- Decision: use Next.js App Router, React, TypeScript, and CSS tokens. Keep a pinned Hallmark clone at `.tools/hallmark`, ignored by Git and reproducible from `README.md`. Hosting is undecided.
- Consequence: Phase 2 frontend work may proceed without backend or deployment decisions.

### DEC-001 — `AGENTS.md` is the canonical cross-agent instruction file

- Date: 2026-12-05
- Status: **Accepted**
- Context: Claude Code and Codex need one shared workflow to avoid divergent instructions.
- Decision: keep repository rules in `AGENTS.md`; `CLAUDE.md` imports and points to it.
- Consequence: workflow changes are made once in `AGENTS.md` and logged in `updates.md`.

### DEC-002 — Persistent project state lives in three root documents

- Date: 2026-12-05
- Status: **Accepted**
- Context: work may pause, resume in another session, or move between agents.
- Decision: `plan.md` holds scope/phases/status, `updates.md` holds append-only chronological handoffs, and `decisions.md` holds durable choices and rationale.
- Consequence: every material work session must update the relevant documents before handoff.

### DEC-003 — The PDF controls lead-form behavior

- Date: 2026-12-05
- Status: **Accepted**
- Context: the client supplied a dedicated two-page landing-page form specification.
- Decision: treat `Landing Page Spec.pdf` as authoritative for form positions, triggers, fields, validation, submission behavior, and conversion-related acceptance criteria unless the user explicitly changes it.
- Consequence: design freedom is allowed, but it cannot remove or weaken the A/B/C/D form requirements.

### DEC-004 — All four placements share one form system

- Date: 2026-12-05
- Status: **Accepted**
- Context: duplicated forms drift and create inconsistent validation, tracking, and maintenance.
- Decision: A/B/C/D must use one shared form component, one validation definition, one endpoint, one success contract, one Google Sheet destination, and one Meta Lead event rule.
- Consequence: placement changes presentation only, not data or business logic.

### DEC-005 — Official web content is reference material, not automatic approval

- Date: 2026-12-05
- Status: **Accepted**
- Context: the official site provides useful clinic facts and positioning, but it contains conflicting hours and may include copy or claims not approved for this campaign.
- Decision: use the official website and supplied social accounts to inform drafts; require explicit approval for facts, credentials, claims, images, testimonials, prices/offers, contact details, and hours before launch.
- Consequence: uncertain content stays marked as pending and no medical results or promotional offers are invented.

### DEC-057 — Fade in the services intro and continuously loop its cards

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user asked for the services intro text to animate like the hero supporting sentence and for service cards to move smoothly from right to left in a loop.
- Decision: reveal the intro heading and paragraph with the hero lede's short fade-and-lift timing when the section enters view. Scroll the service cards continuously at a restrained speed, wrapping across repeated card sets without a visible reset. Keep the existing arrows, touch scrolling, card appointment actions, and a single accessible set of cards. Pause automatic movement during hover, focus, or direct touch interaction and when the carousel is offscreen or reduced motion is requested.
- Consequence: the services section remains usable manually while it gains ambient movement. The text remains visible without JavaScript, and the animation is disabled for reduced-motion visitors.

### DEC-059 — Make the services loop read as a marquee

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user clarified that the services cards should look like a marquee. The first continuous loop moved at 35 px/s and was too subtle.
- Decision: move the cards at a constant 80 px/s from right to left, preserving the seamless wrap, card actions, manual arrows/touch controls, interaction pauses, and reduced-motion behavior from DEC-057.
- Consequence: the automatic movement is noticeable at both phone and desktop widths while remaining steady.

### DEC-060 — Resume the services marquee after arrow scrolling

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: clicking an arrow left its pointer hover and keyboard focus inside the carousel, which held the marquee's pause flag indefinitely.
- Decision: pause automatic movement briefly while an arrow's smooth scroll runs, then resume automatically even if the arrow remains hovered or focused. Restrict interaction-based pauses to the card track itself. Preserve card actions, manual touch movement, seamless looping, and reduced-motion behavior.
- Consequence: arrows temporarily take control of position and the marquee continues once each arrow movement ends.
- Implementation: the desktop/tablet right arrow sits inside the carousel edge with a pale circular background, clear of the fixed booking tab; the phone arrow placement is unchanged.
- Visual refinement: both desktop/tablet arrows use matching pale circular controls for contrast; only the right arrow moves inward.

### DEC-061 — Fade in the services carousel as one group

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user asked for a smoother, sleeker entrance for the marquee and did not want the cards' conspicuous appear animation.
- Decision: replace each card's staggered rise, tilt, and scale entrance with a single 900 ms opacity fade on the carousel container. Keep the marquee movement, arrows, reduced-motion behavior, and the separate FAQ animation unchanged.
- Consequence: the moving cards become visible gently as a group without disturbing their positions.

### DEC-062 — Match the doctor, clinic, and FAQ copy motion to the hero sentence

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user asked for the doctor introduction, clinic visit information, and FAQ intro text blocks to use the same animation as the hero supporting sentence.
- Decision: reveal each complete text block with a 34px upward fade over 720 ms using the hero's ease-out curve when it enters view. Replace the earlier left/right slides and remove the clinic copy's extra 120 ms delay. Keep reduced-motion and no-JavaScript visibility.
- Consequence: headings, paragraphs, and their actions enter together with the requested motion without changing their content or layout.

### DEC-063 — Restore the plain carousel chevrons

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user objected to the circular backgrounds and shadows added during the arrow interaction fix. Those visual additions were not requested.
- Decision: restore the original transparent, borderless chevrons. On desktop and tablet, reserve a narrow right gutter for the original right-arrow position so the fixed booking tab cannot cover it. Keep DEC-060's marquee-resume behavior. This supersedes only DEC-060's circular-control visual notes.
- Consequence: the arrows return to their original look and remain clickable.

### DEC-064 — Keep service cards at both section margins and arrows outside

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user clarified with a screenshot that the 48px right gutter introduced in DEC-063 shortened the carousel. The cards must reach both section margins while the plain arrows sit beyond them.
- Decision: remove the reserved right gutter. Keep the card track aligned to both sides of the section container, and position the chevron icons outside the track on all responsive widths. Let the right arrow receive clicks if it temporarily overlaps the fixed booking tab during scrolling; keep the marquee-resume behavior. This supersedes DEC-063's gutter choice, while retaining its plain chevron styling.
- Consequence: the carousel regains its full width and both arrows remain outside the cards.
- Positioning note: the fixed booking tab now sits at 30% of viewport height, above the carousel arrows in the supplied desktop/tablet viewing position, instead of covering the right control.

### DEC-065 — Let the doctor dot grid cross the tan backdrop edge

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user asked to move the existing dotted grid right so part remains over the tan rounded backdrop and part extends outside it into the dark panel.
- Decision: shift the dot pseudo-element right at desktop, tablet, and phone widths so it straddles the tan edge. At tablet widths, move the portrait 1rem left and use a slightly narrower dot grid to keep the entire motif within the viewport and clear of the copy. Keep the backdrop, portrait image, colors, and section content.
- Consequence: the dots visibly bridge the two backgrounds at responsive sizes without horizontal page overflow.

### DEC-066 — Reveal FAQ questions and media from below

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user rejected the FAQ questions' rightward entrance and requested a staggered bottom-up animation. The same upward appearance should apply to the Visit Follicare photo and booking map.
- Decision: reveal FAQ rows individually from 42px below with 110 ms between rows, with no sideways travel. Reveal the clinic photo and map wrappers from 38px below using the existing section rise timing; remove the clinic image wipe. Keep map iframe loading early within 1800px of the viewport, independent of its visual reveal. Preserve reduced-motion, no-JavaScript visibility, and FAQ accordion interaction.
- Consequence: this supersedes DEC-047's FAQ direction and clinic image wipe and DEC-049's no-reveal display choice for the map. DEC-049's early loading behavior remains in use.

### DEC-067 — Match the booking form card to the map rise

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user asked for the booking map and form to share the same bottom-up appearance. The map already rose from below, but the form card still entered sideways.
- Decision: use the existing 38px upward fade on the whole embedded booking form card, matching the map wrapper's duration and easing. Preserve the shared form component, validation, placement, and map preloading.
- Consequence: the two booking panels have matching motion on desktop and the same motion when reached separately on phone.

### DEC-068 — Fade in the hero patient-count pill without movement

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user requested a fade-in animation for the “50+ Happy Patients” pill. It previously shared the hero text's fade-and-lift motion.
- Decision: animate only the pill's opacity from 0 to 1 over 720 ms, starting 100 ms into the existing hero sequence. Keep the star, copy, visual styling, other hero motion, and reduced-motion behavior.
- Consequence: the pill appears softly in place while the rest of the sequence keeps its timing.

### DEC-070 — Repeat the FAQ pill across content sections

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user requested a pill for each section matching the FAQ label.
- Decision: use one section-pill style for Services, About Us, Visit the Clinic, FAQs, and the embedded booking heading. Use a light, translucent variant on the dark doctor panel. Keep the separate patient-count pill in the hero.
- Consequence: section headings now share a consistent visual cue across light and dark surfaces.


### DEC-071 — Standardize action button geometry

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user asked for all action buttons to match the top navigation Book Appointment button in corner shape, width, and height.
- Decision: use a shared 12rem width, 48px minimum height, and existing 0.25rem corner radius for appointment, contact, submit, footer, and service-card action treatments. Use light and dark color variants for contrast. Keep purpose-specific carousel, FAQ, close, and fixed vertical controls functional.
- Consequence: calls to action now have consistent geometry across the page, with compact labels that fit the shared width.


### DEC-072 — Center service card content and outline its action

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user wanted the title and action centered in each service card and suggested an outlined button.
- Decision: center the card content horizontally and use a cream outline with transparent fill for the action. Add a light translucent hover and keyboard-focus treatment while keeping the entire card as the interactive target.
- Consequence: the photo remains visible through the action and the card hierarchy is symmetrical.


### DEC-073 — Match service action outlines to their headings

- Date: 2026-12-06
- Status: **Accepted** for the frontend preview
- Context: the user asked for card button outlines to have the same color as each card heading.
- Decision: let the action text inherit the card heading color and draw its border using currentColor; use the same inherited color for its hover fill.
- Consequence: the title, action label, and outline resolve to #FFFDFB on phone and desktop.



### DEC-074 � Reduce the navbar logo size

- Date: 2026-12-08
- Status: **Accepted** for the frontend preview
- Context: the user asked to make the navbar logo 10% smaller.
- Decision: reduce the navbar brand container and logo width from 140px to 126px; retain automatic image height so the logo keeps its aspect ratio.
- Consequence: the navbar logo renders at 90% of its previous width.



### DEC-075 � Reduce the navbar logo another 10%

- Date: 2026-12-08
- Status: **Accepted** for the frontend preview
- Context: following DEC-074, the user asked for the logo to be 10% smaller again.
- Decision: reduce the desktop width cap from 126px to 113.4px and the mobile width cap from 104px to 93.6px. Keep image height automatic to preserve the aspect ratio.
- Consequence: both responsive logo sizes render at 90% of their previous dimensions.


### DEC-076 � Rename the navbar and sticky CTA labels

- Date: 2026-12-08
- Status: **Accepted** for the frontend preview
- Context: the user requested �Get Consultation� on the navbar top-right button and �Enquire Now� on the right sticky button.
- Decision: update only those two labels; preserve their existing dialog actions and leave other appointment buttons unchanged.
- Consequence: the two requested entry points use the new copy while continuing to open the same appointment form.

### DEC-077 � Center the right-edge sticky CTA vertically

- Date: 2026-12-08
- Status: **Accepted** for the frontend preview
- Context: the user clarified that the Enquire Now button should sit in the middle of the viewport.
- Decision: position the sticky CTA at 50% viewport height and translate it upward by 50% of its own height.
- Consequence: the button is vertically centered while remaining fixed to the right edge.

### DEC-078 � Open the appointment form from the clinic section

- Date: 2026-12-08
- Status: **Accepted** for the frontend preview
- Context: the user requested an Enquire Now button for �Visit Follicare in Kolkata� that opens a form.
- Decision: replace the clinic section�s external contact-page link with an Enquire Now button connected to the shared appointment dialog.
- Consequence: visitors can enquire from the clinic section without leaving the landing page.

### DEC-079 � Lock background scrolling and show the popup on each load

- Date: 2026-12-08
- Status: **Accepted** for the frontend preview
- Context: the user reported that scrolling the form also scrolled the page and requested the form popup after four seconds on every new page load.
- Decision: lock document and body overflow while the modal dialog is open; contain overscroll within the dialog form area. Trigger the automatic popup four seconds after each page load, at most once per load; a manual form opening counts as that load�s display.
- Consequence: form scrolling stays within the dialog, and a fresh page load gets a fresh four-second popup timer.

### DEC-080 � Let the appointment form scroll natively under Lenis

- Date: 2026-12-08
- Status: **Accepted** for the frontend preview
- Context: the user reported that Lenis still moved the page behind the form instead of scrolling the form.
- Decision: mark the dialog scroll container with Lenis�s `data-lenis-prevent` attribute so wheel and touch scroll stay native inside the form; retain the document scroll lock and overscroll containment.
- Consequence: Lenis leaves dialog scroll gestures to the form�s own scroll container while the background remains locked.

### DEC-081 � Point the navbar logo to the hero with header-matched offset

- Date: 2026-12-08
- Status: **Accepted** for the frontend preview
- Context: the navbar logo targeted the whole `main#top` wrapper rather than the hero, and the shared section offset did not match the sticky header height.
- Decision: give the hero its own `#hero` anchor, point the navbar logo there, and set its scroll margin to the sticky header heights: 92px desktop/tablet and 74px mobile.
- Consequence: clicking the navbar logo targets the hero directly and places it just below the sticky header.

### DEC-082 � Set the automatic form popup delay to three seconds

- Date: 2026-12-08
- Status: **Accepted** for the frontend preview
- Context: the user changed the requested popup delay from four seconds to just after three seconds.
- Decision: use a 3000ms delay on each page load while retaining DEC-079�s once-per-load and manual-open behavior.
- Consequence: the automatic appointment form appears just after three seconds on a fresh page load.
- Supersedes: DEC-079 popup timing only; its scroll-lock behavior remains in effect.

### DEC-083 � Alternate all listed hair and skin services in the marquee

- Date: 2026-12-08
- Status: **Accepted** for the frontend preview
- Context: the user requested replacing the current four concern cards with every service on Follicare�s Hair Services and Skin Services pages, alternating categories and using the images shown on those pages.
- Decision: use this sequence: Hair Transplant, Acne & Scar Treatment, PRP Therapy, Melasma Treatment, GFC Therapy, Laser Treatment, Mesotherapy, Chemical Peel, LLL Therapy, Hydrafacial, Alopecia Areata Treatment, Botox. Download the corresponding official page images into `public/images/services/` and convert them to AVIF at quality 62, with a maximum 1440px dimension and no enlargement. Preserve the existing CTA and carousel behavior, and update loop checks to the new 12-card group.
- Sources: https://www.follicaredermatology.com/hair-services and https://www.follicaredermatology.com/skin-services
- Consequence: the carousel represents the full service list in hair/skin order, serves local optimized assets, and loops the twelve unique cards seamlessly.

### DEC-084 � Resume the marquee after pointer-activated service enquiries

- Date: 2026-12-08
- Status: **Accepted** for the frontend preview
- Context: clicking a service card opens the appointment dialog, and closing it restores focus to that card; the focus pause could leave the marquee static.
- Decision: detect pointer/touch activation on a service card and resume marquee motion after the dialog's native close event. Ignore the restored opener focus until the pointer moves again; retain keyboard focus and hover pause behavior for keyboard navigation and active pointer movement.
- Consequence: pointer-initiated service enquiries return to a moving carousel after close without weakening keyboard interaction behavior.

### DEC-085 — Open the Google place panel in the booking map

- Date: 2026-12-08
- Status: **Accepted** for the frontend preview
- Context: Google's map embed omits its business place panel at narrow mobile widths, even while showing the clinic marker. The previous `iwloc=addr` setting also selected the address rather than the business.
- Decision: keep `iwloc=near` for the clinic marker and add a compact mobile Google Business Profile card over the map. Link the card to the verified Follicare listing at `https://www.google.com/maps?cid=3911074273886274012`. Keep the responsive map and loading behavior.
- Consequence: mobile visitors can identify the Follicare listing directly in the map area and open its Google Business Profile. The card uses only the listing name and a direct profile link.

### DEC-086 — Fit appointment forms in one view

- Date: 2026-12-08
- Status: **Accepted** for the frontend preview
- Context: the user asked for popup and other appointment forms to show their contents and submit action without requiring a scroll, on both small and large screens.
- Decision: compact embedded and dialog forms into a two-column layout for name, phone, concern, and preferred time; shorten the message area and dialog spacing; preserve all fields, disclosure, inline validation, and 48px controls. Give the dialog up to 94dvh.
- Consequence: the complete default forms and submit buttons fit within one viewport at the tested 320×568, 390×844, 1024×600, and 1440×900 viewports.

### DEC-087 — Add Gallery link to header navigation

- Date: 2026-12-11
- Status: **Accepted** for the frontend preview
- Context: the user approved adding the official Follicare gallery URL to the landing-page navbar after reviewing the gallery-content concern.
- Decision: place a Gallery text link immediately after Our Services in the existing header navigation. Link to `https://www.follicaredermatology.com/gallery` using normal same-tab navigation. Keep the existing responsive header behavior.
- Consequence: the Gallery link appears wherever the existing header navigation is shown; that navigation is hidden at widths of 900px or less. The destination gallery's promotional before-and-after material still requires clinic review before launch.

### DEC-088 - Export the frontend preview for Cloudflare Pages

- Date: 2026-12-12
- Status: **Accepted** for the frontend preview
- Context: Cloudflare Pages runs `npx next build` and expects `out`, but the previous build produced only `.next`.
- Decision: set Next.js `output: export` and disable runtime image optimization so the build emits static files in `out`. Keep the form as its existing validation-only preview.
- Consequence: Cloudflare Pages can deploy the preview from `out`; lead capture and launch checks remain pending.

### DEC-089 — Link the official legal pages in the footer

- Date: 2026-12-11
- Status: **Accepted** for the frontend preview
- Context: the user asked to add the legal links from Follicare's official website. The current privacy-policy footer URL returns 404; the live site links to `/english-privacy-policy`.
- Decision: link Privacy Policy, Accessibility Statement, Refund Policy, and Terms & Conditions to their verified official-site URLs in the existing footer legal group. Retain Contact and the current new-tab external-link behavior. Do not copy policy text into the landing page.
- Consequence: visitors can reach all four official documents from the footer. Before launch, the clinic must review the documents for applicability to this landing page; the live privacy page contains `info@mysite.com`, and the refund and terms pages have `T. Garcia` browser titles.


### DEC-090 — Complete footer navigation and improve link targets

- Date: 2026-12-11
- Status: **Accepted** for the frontend preview
- Context: the footer lacked the Gallery destination already present in the header; footer legal links had small touch targets.
- Decision: add the official Gallery URL after Our Services in footer navigation and give footer navigation, legal, and scroll-to-top links 48px minimum height. Keep the existing official legal destinations. Add no placeholder legal or tracking-preference link before an approved destination and mechanism exist.
- Consequence: header and footer section navigation match. Landing-page-specific DPDP notice, tracking controls if Pixel is enabled, manual accessibility QA, and medical-advertising review remain launch gates.


### DEC-091 — Draft subdomain privacy and cookie disclosures before publication

- Date: 2026-12-11
- Status: **Accepted** as a launch requirement; policy content pending clinic approval
- Context: the user requested Privacy Policy, Cookie Policy, and clear disclosure of appointment-form data, purpose, and use for the planned subdomain landing page. The current form is a non-submitting preview, and data recipients, retention, grievance contact, and tracking choices are not yet confirmed.
- Decision: maintain an internal source-backed draft in privacy-and-cookies-draft.md; do not publish unverified handling claims. Before enabling live submissions, approve and publish both policies, place links in the footer, and place a short data-use notice plus Privacy Policy link beside each form. Implement cookie preferences if optional tracking is deployed.
- Consequence: the implementation has a concrete content checklist without asserting that planned integrations already operate or that the clinic has approved retention and sharing terms.


### DEC-092 - Divide preferred time into three equal slots

- Date: 2026-12-12
- Status: **Accepted**
- Context: the user replaced the generic Morning, Afternoon, Evening choices with equal slots spanning 11 am to 8 pm.
- Decision: offer 11:00 am - 2:00 pm, 2:00 pm - 5:00 pm, and 5:00 pm - 8:00 pm in the shared form and validation definition.
- Consequence: each preference covers three hours; selection does not promise clinic availability.

### DEC-093 - Route appointment enquiries through a Cloudflare Pages Function

- Date: 2026-12-12
- Status: **Accepted** for implementation; deployment pending
- Context: the user asked to connect all forms to the WEBHOOK value in the ignored .env file. The Next.js site is a static export, so it cannot host a dynamic Next route.
- Decision: all form placements POST to /api/appointments; the Pages Function validates data and forwards JSON to WEBHOOK from a runtime secret. The browser never receives the webhook URL. A successful webhook HTTP response enables the thank-you state; failures remain retryable.
- Consequence: Cloudflare Pages needs an encrypted WEBHOOK secret. A 2xx webhook response does not prove one Google Sheet row; durable deduplication, spam controls, rate limits, approved privacy text, Pixel, and WhatsApp handoff remain launch tasks.

### DEC-094 - Format submitted time in Asia/Kolkata

- Date: 2026-12-12
- Status: **Accepted**
- Context: the user requested the submitted timestamp as day/month/year followed by a space and 12-hour Kolkata time.
- Decision: use a shared formatter to produce `dd/mm/yyyy hh:mm:ss AM/PM IST` in Asia/Kolkata. The Pages Function generates the authoritative value for the webhook, and the form hidden field uses the same format.
- Consequence: server timezone and visitor timezone do not alter the submitted time; seconds and AM/PM disambiguate each value.

### DEC-095 - Use the supplied conference photograph in the hero

- Date: 2026-12-13
- Status: **Accepted** for the frontend preview
- Context: the user supplied a photograph of Dr. Sushil Singh speaking at a dermatology conference and requested it in the hero as WebP without reducing quality.
- Decision: convert the 1440x1080 JPEG to lossless WebP as dr-sushil-singh-conference.webp, replace the two-layer hero artwork with this photograph, and remove the original JPEG.
- Consequence: the hero uses the supplied image at its native aspect ratio; image publication approval remains part of the project launch review.

### DEC-096 - Show supplied photos in a gallery and change the hero

- Date: 2026-12-13
- Status: **Accepted** for the frontend preview
- Context: the user supplied ten Google-hosted photos, requested a mobile-responsive gallery after About Us, and selected the last image for the hero.
- Decision: store the ten supplied WebP files locally, show them in a swipeable scroll-snap gallery with previous/next controls, and use photo 10 in the hero. Avoid captions that claim awards, outcomes, or credentials.
- Consequence: visitors can browse the supplied clinic and doctor photos without relying on remote image delivery. This supersedes the DEC-095 hero image choice; publication approval remains a launch gate.

### DEC-097 - Preserve the newly supplied hero image resolution

- Date: 2026-12-13
- Status: **Accepted** for the frontend preview
- Context: the user supplied the reception image again and asked to use it in the hero without losing quality.
- Decision: request the source image at its full available 1575x856 resolution and store the original JPEG bytes locally. Use its native aspect ratio in the hero without recompression or enlargement.
- Consequence: the hero uses the highest resolution supplied by this image URL; the ten-photo gallery remains available. This refines DEC-096.

### DEC-098 - Dark full-image gallery with automatic advance

- Date: 2026-12-13
- Status: **Accepted** for the frontend preview
- Context: the user requested a gallery without a white backdrop, full uncropped images, and automatic changes.
- Decision: use the dark brand background, contain each image within its slide, and advance the gallery every 3.5 seconds while visible. Pause automatic movement on hover, keyboard focus, background tabs, and reduced-motion preference; keep swipe and arrows.
- Consequence: all ten images remain fully visible and the gallery moves without user input where motion is allowed.

### DEC-099 - Remove gallery photo 01

- Date: 2026-12-13
- Status: **Accepted** for the frontend preview
- Context: the user identified follicare-01.webp as unnecessary.
- Decision: remove photo 01 from the gallery and local assets; retain photos 02 through 10 in their existing order.
- Consequence: the gallery displays nine images and no longer serves the removed file.

### DEC-100 - Use a single-stage gallery for mixed image ratios

- Date: 2026-12-13
- Status: **Accepted** for the frontend preview
- Context: the user found the mixed portrait and landscape carousel awkward and requested a distinct layout that fits a screen on mobile and desktop, taking the supplied reference site as inspiration.
- Decision: use one contained main image with a compact thumbnail strip, previous/next controls, and automatic advance. Cap the main image height by viewport, reduce mobile section padding, and retain full image visibility and reduced-motion behavior.
- Consequence: portrait and landscape images share a stable viewing area without cropping or stretching; gallery selection remains available on phones and laptops.

### DEC-101 - Replace gallery viewer with a responsive photo collage

- Date: 2026-12-13
- Status: **Accepted** for the frontend preview
- Context: the user rejected the fixed single-image viewer and supplied a screenshot of the Sumeet Urban Nest gallery with one large tile and four smaller tiles.
- Decision: display five images at a time in a responsive collage, with the lead tile spanning two columns and rows on desktop and a full-width lead tile above paired tiles on mobile. Keep arrows and automatic image changes.
- Consequence: the gallery maintains a stable section footprint and a more editorial arrangement; images fill their tiles and may be cropped at the edges. This supersedes DEC-100.

### DEC-102 - Remove the portrait that crops poorly in the collage

- Date: 2026-12-13
- Status: **Accepted** for the frontend preview
- Context: the user reported that follicare-03.webp looked over-zoomed in the landscape collage.
- Decision: remove photo 03 from the gallery and local assets. Use landscape photos as the rotating lead images, with the full-resolution reception image leading the first view.
- Consequence: the reported portrait no longer appears and the large collage tile always starts with a landscape image.

### DEC-103 - Open collage images in a photo viewer

- Date: 2026-12-13
- Status: **Accepted** for the frontend preview
- Context: the user requested clickable gallery images with a popup on mobile and laptop, then requested a gallery background other than brown.
- Decision: make every collage tile a button opening its full image in a native modal dialog, with close and previous/next controls, keyboard arrows, Escape, and a cool pale blue gallery background.
- Consequence: visitors can inspect uncropped photos at either viewport size while the collage retains its existing rotation and layout.

### DEC-104 - Track PageView and confirmed appointment leads with supplied Meta Pixel

- Date: 2026-12-13
- Status: **Accepted** for implementation; production verification pending
- Context: the user supplied Meta Pixel ID 1863689104662624 and requested Lead tracking for every appointment form submission.
- Decision: initialize the Pixel once in the root layout and send one PageView per page load. The shared form sends a Lead only after /api/appointments returns a successful response. Use the submission ID as the event ID to avoid duplicate browser events; send no form fields as Pixel parameters. Include the supplied no-JavaScript PageView image.
- Consequence: every form entry point shares the same Lead rule. Browser-mocked responses verify success and failure behavior; live Meta Events Manager verification, consent/cookie decisions, approved notices, and downstream Google Sheet confirmation remain launch gates.

### DEC-105 - Add GTM and safe landing-page interaction events

- Date: 2026-12-13
- Status: **Accepted** for implementation; GA4 custom-event setup pending
- Context: the user supplied GTM-TBFLTKJF and GA4 web stream G-XPENK5LZ0R and requested section, booking, gallery, and lead measurement for Meta-ad traffic.
- Decision: install the GTM container once with its standard data layer. Push `section_view`, `booking_open`, `gallery_open`, `gallery_navigate`, `faq_open`, and `appointment_lead` with only coarse placement and numeric position parameters. A section counts once when at least 25% enters the viewport. Push the lead event only after the shared endpoint returns success. Retain the existing direct Meta Pixel and do not add another Meta tag in GTM.
- Consequence: local browser checks confirm the published GTM container sends `page_view` to G-XPENK5LZ0R. It does not yet forward the custom section/gallery events; matching GA4 Event tags must be configured and published in GTM. No personal or medical form values are placed in these custom event payloads. Live domain, privacy, and consent verification remain launch gates.

### DEC-106 - Suppress document-root hydration warning from Tag Assistant

- Date: 2026-12-13
- Status: **Accepted**
- Context: Google Tag Assistant adds data-tag-assistant attributes to the html element before React hydrates, producing an attribute-only mismatch warning.
- Decision: set suppressHydrationWarning on the root html element only. Keep all nested content and analytics behavior unchanged.
- Consequence: Tag Assistant's injected root attributes no longer cause the reported warning; unrelated hydration mismatches deeper in the page remain visible.

### DEC-107 - Use the newly supplied Facebook page in the footer

- Date: 2026-12-13
- Status: **Accepted**
- Context: the user supplied https://www.facebook.com/people/Follicare-Dermatology/61597110760828/ as the new Facebook page.
- Decision: replace the footer Facebook icon destination with the supplied URL, preserving its accessible label and external-link behavior.
- Consequence: footer visitors reach the newly supplied page. Facebook blocked automated page inspection, so its page content was not independently verified.

### DEC-108 - Save canonical appointment source labels

- Date: 2026-12-13
- Status: **Accepted**
- Context: the user requested exact `utm_source` values for untagged/search, organic Instagram, Instagram ads, and Facebook ads.
- Decision: save only `website`, `instagram`, `instagram ads`, or `facebook ads`. Both the shared form and Pages Function derive the label from the landing URL. `utm_source=instagram` without a paid medium maps to organic Instagram; `utm_source=instagram ads` or Instagram plus `utm_medium=paid_social` maps to Instagram ads; the equivalent Facebook values map to Facebook ads. Untagged, Google/search, and unsupported sources map to website. The server recomputes the label from `page_url` before forwarding to the webhook.
- Consequence: the downstream source field has exact, consistent labels even if a client submits a different source value. Instagram bio and Meta ad links need explicit URL tags; `fbclid` alone is not used to infer the source.

### DEC-109 - Fade between gallery viewer selections

- Date: 2026-12-16
- Status: **Accepted** for the frontend preview
- Context: the user found the photo viewer's instant arrow navigation visually abrupt.
- Decision: fade each newly selected viewer photo in over 360ms; use the existing reduced-motion rule to make the change effectively instant when reduced motion is requested.
- Consequence: arrow and keyboard navigation keep their current behavior while photo changes appear softer.

### DEC-110 - Fade gallery preview changes

- Date: 2026-12-16
- Status: **Superseded** for the frontend preview
- Context: the user clarified that the instant change also affects the five-photo gallery preview.
- Decision: remount all five preview tiles on every gallery index change and apply the same 360ms fade as the photo viewer. The existing reduced-motion rule makes the fade effectively instant when requested.
- Consequence: arrow clicks and automatic preview advances share the softer transition; tile click behavior and rotation timing stay the same.

### DEC-111 - Add a short directional slide to preview transitions

- Date: 2026-12-16
- Status: **Superseded** for the frontend preview
- Context: the user asked whether a slide-in would improve the gallery preview after the fade was added.
- Decision: move newly rendered preview tiles 14px into place while they fade over 360ms. Next and automatic advances enter from the right; Previous enters from the left. Respect reduced-motion preference.
- Consequence: the collage gains directional feedback without moving its container or changing navigation behavior.

### DEC-112 - Remove opacity fade from gallery preview

- Date: 2026-12-16
- Status: **Superseded** for the frontend preview
- Context: the user clarified that the fade-in makes the preview appear to flash and does not fit the site's aesthetic.
- Decision: keep the 14px direction-aware slide for preview tile changes but animate no opacity. Preserve the popup photo viewer fade, which the user previously accepted.
- Consequence: preview tiles stay fully visible throughout their short slide; reduced-motion preference still makes the movement effectively instant.
- Supersedes: DEC-110 and DEC-111 for the gallery preview animation.

### DEC-113 - Slow the gallery preview slide

- Date: 2026-12-16
- Status: **Superseded** for the frontend preview
- Context: the user found the 360ms preview slide too quick after the fade was removed.
- Decision: animate the same 14px preview slide over 650ms with ease-in-out timing. Keep tiles fully opaque and leave the popup viewer fade at 360ms.
- Consequence: the preview motion is more noticeable without reintroducing the opacity flash; reduced-motion preference still makes the slide effectively instant.

### DEC-114 - Slide complete gallery collages between previews

- Date: 2026-12-16
- Status: **Accepted** for the frontend preview
- Context: the small per-tile slide still looked like an instant replacement to the user.
- Decision: keep the outgoing five-photo collage visible while the incoming collage slides alongside it over 650ms. Next and automatic advances move left; Previous moves right. Keep both collages fully opaque, and use an instant change for reduced-motion users.
- Consequence: the preview has continuous movement instead of a disappearing collage. While a slide runs, its tiles are temporarily inert; gallery arrows resume after it completes. The popup viewer retains its separate fade.
- Supersedes: DEC-112 and DEC-113 for preview animation.

### DEC-115 - Show full photos in gallery preview tiles

- Date: 2026-12-16
- Status: **Superseded** for the frontend preview
- Context: the user reported portrait photos being cut off in the preview collage.
- Decision: fit the complete image within every preview tile using object-fit: contain. Fill unused tile space with a subdued blurred copy of that same local photo. Shorten the desktop collage height to reduce empty space around landscape lead photos while retaining the mobile grid and the continuous slide.
- Consequence: people and other photo content remain visible in the preview without changing the popup's full-image display or gallery navigation.

### DEC-116 - Add Hydrafacial to the concern dropdown

- Date: 2026-12-16
- Status: **Accepted**
- Context: the user requested Hydrafacial at the top of the concern list and reported that the placeholder could be selected again.
- Decision: put Hydrafacial first in the shared concern definition and disable the empty Select your concern option in the shared form. The empty value remains the initial display and is invalid on submission.
- Consequence: all four form entry points show the same order, and both client and server validation accept Hydrafacial while rejecting the empty placeholder. This updates the PDF's earlier option list by explicit user instruction.

### DEC-117 - Frame original gallery photos edge to edge

- Date: 2026-12-16
- Status: **Accepted** for the frontend preview
- Context: the user clarified that the contained preview images and blurred filler were not the intended fix; tiles should remain fully filled while faces stay visible.
- Decision: restore object-fit: cover, remove the generated-looking tile backdrop and shortened desktop collage, and set focal positions for portrait photos using CSS. Keep source image files and the popup viewer unchanged.
- Consequence: each preview tile is filled edge to edge with original photo content, and the portrait crops prioritize faces. Some lower-body or background content may still fall outside the tile because source and tile aspect ratios differ.
- Supersedes: DEC-115.

### DEC-118 - Show progressive gallery image placeholders

- Date: 2026-12-16
- Status: **Accepted** for the frontend preview
- Context: the user requested a low-quality version to appear if gallery WebP images load slowly, then develop into the full-quality photo.
- Decision: statically import the eight existing WebP files so Next.js embeds tiny blur placeholders, show those placeholders in both preview tiles and the popup, and animate the loaded image from blurred to sharp over 420ms. Remember loaded photo sources during the page session so the blur does not replay on cached gallery rotations. Keep the static export and original WebP assets.
- Consequence: delayed gallery requests show recognizable image content rather than an empty tile, while full-resolution photos sharpen when ready. The full WebP remains the served asset; this does not add responsive file sizes.

### DEC-119 — Pause browser tracking pending Meta review

- Date: 2026-12-25
- Status: Accepted for local build
- The privacy audit supersedes prior Pixel and GTM requirements. Remove both loaders and Meta Lead including no-script tracking. GTM-based GA4 pauses too. Revisit after account restrictions, consent and tag behavior are verified.

### DEC-122 - Center Dr. Singh in the hero photograph

- Status: **Accepted**
- Decision: use a separate 1341 x 1173 crop of gallery photo 10 for the hero. The available 680 x 370 source requires enlargement. Retain the original gallery framing.

### DEC-121 - Use the compact doctor profile

- Status: **Accepted**
- Decision: use Version 1 with peach credentials below the name and a short introduction covering the medical team role and areas of care. Stack qualifications on narrow screens.
- Source: clinic website for degrees and leadership. Clinic confirmation remains pending.

### DEC-120 — Restore optional measurement and publish consultation privacy notice

- Date: 2026-12-25
- Status: Accepted. Supersedes DEC-119 for visits and engagement.
- Use direct GA4 and Meta PageView after opt-in. Disable Meta automatic setup. Keep medical enquiries in Make pending review of restrictions. Preserve original address for the form and remove query and fragment before analytics starts. Use the existing clinic contact for privacy requests.
