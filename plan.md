# Follicare appointment landing page plan

Last updated: 2026-12-12 (IST)

## Outcome

Build a fast, mobile-first landing page for Follicare Dermatology that converts Instagram and Facebook ad traffic into attributable appointment enquiries for Dr. Sushil Singh and the clinic team.

The page is not a redesign of the main website. It is a focused ad destination with one primary conversion: **Book Appointment**.

## Current commissioned delivery: frontend preview

The user selected Next.js and React. The page now routes all four form entry points through one Cloudflare Pages Function to the configured WEBHOOK (DEC-093). This extends the earlier frontend-only preview scope. Google Sheets persistence, durable deduplication, spam and rate controls, approved privacy notices, Meta Events Manager verification, WhatsApp handoff, deployment verification, and launch remain open. The site is not launch-ready.

## Inputs reviewed

- `Landing Page Spec.pdf`, two pages, supplied by Versatile Marketing Studio.
- Official website: <https://www.follicaredermatology.com/>
- Clinic Instagram supplied in `Personal notes/personalnotes.md`: <https://www.instagram.com/follicaredermatology/>
- Dr. Sushil Singh's Instagram supplied in `Personal notes/personalnotes.md`: <https://www.instagram.com/docsushilsingh/>

Instagram content was not accessible during the initial automated review. It remains a manual visual-reference task.

## Extracted fixed requirements

### Audience and conversion goal

- Visitors arrive primarily from Instagram and Facebook ads, mostly on mobile.
- The sole primary goal is appointment enquiries.
- A form must remain one tap or click away throughout the page.
- The experience must be designed mobile first and load quickly on a mobile connection.

### Four form placements

All placements must use the same component, fields, validation, endpoint, success behavior, Google Sheet, and Meta Lead event.

1. **Header CTA (A):** sticky header with a persistent **Book Appointment** button that opens the form.
2. **Triggered pop-up (B):** opens just after three seconds on each page load; appears at most once per load, with a manual form opening counting as that load’s display; has a clear close control. Desktop uses a centered dialog. Mobile uses a bottom sheet.
3. **Persistent edge CTA (C):** desktop uses a right-edge vertical **Book Appointment** tab. The PDF specifies **Book Appointment** and **WhatsApp** in the mobile bottom bar; the user's newer instruction for the preview removes WhatsApp and makes the single-action bar dismissible for the visit (DEC-026). The post-submission WhatsApp handoff remains a later-phase requirement.
4. **Embedded form (D):** full form near the bottom under **Book Your Appointment**.

### Form schema

| Field | Required behavior |
| --- | --- |
| Full name | Required; letters and spaces only; minimum 2 characters. The final implementation must support the intended real-world name character set. |
| Phone number | Required; exactly 10 digits; begins with 6, 7, 8, or 9; numbers only; strip spaces and `+91`; open the numeric keypad on mobile. |
| Concern | Required dropdown; disabled placeholder **Select your concern**; options in order: Hydrafacial, Hair fall / hair treatment, Hair transplant, PRP / GFC / Exosome, Skin concern, Other (DEC-116). |
| Preferred time | Required dropdown; placeholder **Select a time**; equal three-hour options: 11:00 am - 2:00 pm, 2:00 pm - 5:00 pm, 5:00 pm - 8:00 pm (DEC-092). These are preferences, not confirmed availability. |
| Message | Optional; maximum 300 characters. |
| Consent | Required checkbox; **I agree to be contacted by Follicare about my appointment.** |
| Attribution | Hidden values for `utm_source`, `utm_campaign`, `utm_content`, page URL, and submission time. The saved `utm_source` is exactly `website`, `instagram`, `instagram ads`, or `facebook ads` (DEC-108). The webhook receives server time as `dd/mm/yyyy hh:mm:ss AM/PM IST` in Asia/Kolkata (DEC-094). |

### Submission and success behavior

- Show specific inline errors under invalid fields and retain all entered values on error.
- Disable the submit button while a request is in flight to prevent duplicate sends.
- Save exactly one row per successful enquiry to the approved Google Sheet.
- Fire the Meta Pixel `Lead` event exactly once after a confirmed successful submission.
- Show: **Thank you. The clinic will call you soon.** and a WhatsApp button.
- Buttons and primary tap targets must be at least 48 px high.
- The mobile bottom sheet must expose all required fields without obscuring the entire screen; it may scroll internally when necessary.

### Content structure indicated by the supplied wireframe

1. Sticky header and appointment CTA.
2. Hero: hair and skin care by Dr. Sushil Singh, short clinic/treatment line, appointment CTA, and approved doctor image.
3. Services marquee: all six Hair Services and six Skin Services listed on the official clinic pages, alternating hair and skin service cards and using optimized local copies of those page images.
4. About Dr. Singh.
5. Clinic address and timings.
6. Frequently asked questions.
7. Embedded **Book Your Appointment** form.
8. Appropriate footer/legal links.

### Reference facts pending approval

These facts were found on the official website and may guide drafts, but must be confirmed before launch:

- Clinic name: Follicare Dermatology.
- Doctor: Dr. Sushil Singh; website lists MBBS, MD (DVL), consultant dermatologist, with additional fellowships and an award.
- Phone/WhatsApp: `+91 90070 74782`.
- Email: `follicareskinhairclinic@gmail.com`.
- Address: 28/1 S.N. Roy Road, Chitrakamal Apartments, Ground Floor, Kolkata 700038.
- Website positioning: ethical, evidence-based, personalized hair restoration and clinical dermatology care.
- Referenced services include hair transplant, PRP, GFC, exosome treatment, hair/scalp care, acne/scar care, pigmentation/melasma care, laser treatments, chemical peels, Hydrafacial, Botox, and other clinical/aesthetic dermatology services.
- Monday–Saturday hours are shown as 11:00 AM–8:00 PM on the main clinic website.
- **Conflict:** the contact page says Sunday is closed; a treatment page says Sunday is by appointment only. Do not publish Sunday hours until confirmed.

## Open inputs and launch blockers

- [ ] Confirm final offer and hero promise; do not infer that consultation is free or discounted.
- [ ] Substantiate the user-supplied “50+ Happy Patients” count and satisfaction wording before publication.
- [ ] Approve the final hero heading and subheading; the preview now uses a natural draft in place of Lorem Ipsum.
- [ ] Approve clinic name, doctor name/credentials, phone, WhatsApp number, email, address, and opening hours.
- [ ] Resolve the conflicting Sunday-hours information.
- [ ] Supply/approve logo, doctor photograph, clinic imagery, treatment imagery, testimonials, and consent records.
- [ ] Confirm which treatments deserve priority for the ad campaign.
- [ ] Approve final copy, FAQs, privacy notice, and consent language.
- [ ] Review the official privacy, accessibility, refund, and terms pages for this landing page; correct placeholder contact details and unrelated page titles before launch.
- [ ] Approve a landing-page privacy notice covering enquiry data, purposes, recipients, retention, withdrawal, rights, and a grievance contact before enabling lead capture.
- [ ] Approve and publish landing-page Privacy Policy and Cookie Policy on the selected subdomain; link both in the footer and link the Privacy Policy beside every live appointment form.
- [ ] Replace the preview form disclosure with an approved plain-language notice naming the data collected, why it is collected, and how the clinic uses it before enabling submission.
- [ ] Confirm the tracking choice and implement a footer control to reopen preferences before launch; Meta Pixel and GTM are now installed for the preview.
- [ ] Review the official gallery's promotional before-and-after imagery against the October 2026 NMC guidelines before directing campaign traffic to it.
- [ ] Select implementation stack, hosting, domain/path, and deployment owner.
- [ ] Supply Google Sheet destination and secure integration method.
- [ ] Supply Meta event-testing access and confirm consent/cookie requirements. Pixel ID 1863689104662624, GTM container GTM-TBFLTKJF, and GA4 stream G-XPENK5LZ0R were supplied by the user.
- [ ] Define WhatsApp destination and prefilled message.
- [ ] Decide spam protection, rate limiting, retention, access control, and lead notification behavior.
- [ ] Confirm UTM persistence rules and whether additional parameters such as `utm_term`, `fbclid`, and landing-page variant are required. The source classifier reads `utm_medium` for paid traffic, but does not send it as a separate webhook field.

## Phased delivery plan

### Phase 0 — Discovery and approval baseline

Status: **In progress**

- [x] Extract form and placement requirements from the supplied PDF.
- [x] Review the supplied website and social-profile references.
- [x] Record source conflicts and unknowns instead of making assumptions.
- [ ] Obtain answers for the open inputs and launch blockers above.
- [ ] Freeze an approved content inventory and conversion offer.

Exit criteria: business facts, offer, assets, form destination, analytics access, stack, privacy requirements, and deployment ownership are confirmed.

### Phase 1 — Information architecture, copy, and visual direction

Status: **In progress — reference-matched hero and selected site-wide typography implemented; final hero copy, imagery, and clinic facts await approval**

- [ ] Define the exact section order and mobile conversion path.
- [ ] Draft concise campaign-aligned copy without unsupported medical or outcome claims.
- [ ] Draft treatment summaries, doctor bio, trust content, FAQs, and form microcopy.
- [ ] Establish colors, typography, spacing, imagery treatment, and reusable UI states from approved references.
- [x] Build the requested dark, two-column hero preview with the supplied optimized right-side image and a mobile layout.
- [x] Replace the hero illustration with a user-supplied doctor photograph in WebP.
- [x] Add the selected clinic and doctor photos in a mobile-responsive gallery after About Us; use the high-resolution reception photo in the hero. Photos 01 and 03 were removed at the user's request.
- [x] Apply Stack Sans Text 300 to the hero heading, Stack Sans Text 400 to other headings, and Inter 400 to body and controls; update the hero pill to the user-supplied copy.
- [x] Replace sample hero copy with a draft, keep the two-tone heading and star pill, center desktop navigation, and balance hero padding.
- [x] Replace the star emoji with a transparent, tightly cropped SVG based on the user-supplied reference.
- [x] Center Dr. Singh in the 1341 x 1173 hero crop (DEC-122).
- [x] Fit the desktop hero below the header within ordinary viewport heights without clipping its image; keep mobile content scrollable.
- [x] Restore equal desktop hero columns and refine the spacing among pill, heading, supporting text, and booking button.
- [x] Verify equal header and hero outer gutters at the captured desktop viewport and device scale, with no horizontal page scroll.
- [x] Align the visible right edge of the desktop hero image with the navbar booking button and keep the fixed edge tab clear.
- [x] Center phone hero copy and CTA, simplify the phone booking bar to one action, and persist its close state for the visit.
- [x] Set navbar labels to “Our Services,” “About Us,” and “FAQs” with matching anchors.
- [x] Use Inter Medium (500) for the centered navbar links while keeping body and booking controls at 400.
- [x] Replace the numbered concern rows with responsive, swipeable photo cards and shared-form entry actions based on the supplied reference.
- [x] Remove concern-card subheadings and the divider above each “Discuss this concern” action.
- [x] Rework the FAQ section into the supplied two-column accordion layout using Follicare colors and include the exact five homepage FAQ questions and answers in the preview.
- [x] Give Services, About, Visit, FAQ, and booking headings matching section pills, with a contrasting variant on the dark doctor panel.
- [x] Match appointment, clinic contact, footer, form, and service-card action buttons to the navigation CTA's compact dimensions and corner radius.
- [x] Center service-card titles and actions and outline the action in the same color as the heading over the photo gradient.
- [x] Ease FAQ panel height, answer reveal, and arrow rotation while preserving one-open-at-a-time keyboard behavior and reduced-motion support.
- [x] Start the FAQ section with all answers collapsed.
- [x] Arrange the embedded appointment form in a rounded card beside a clinic map on desktop, with the form first on narrow screens.
- [x] Show the clinic's Google Maps marker and place panel in the booking map preview.
- [x] Show the Google Business Profile card in the mobile booking map, linked to Follicare's exact Google Maps listing.
- [x] Start loading the booking map before its section enters view while allowing the requested bottom-up reveal when visible.
- [x] Rebuild the Dr. Sushil Singh introduction as a dark photo-led panel with a transparent, higher-resolution doctor cutout from the first supplied portrait.
- [x] Make the doctor cutout visibly extend into the white space above the About panel on desktop and mobile.
- [x] Add a restrained warm-tan rounded backdrop and one dot accent behind the doctor without crowding the copy at tablet widths.
- [x] Position the doctor's dot grid across the tan backdrop's right edge, visible on both the tan and dark areas without viewport overflow.
- [x] Widen the tan doctor backdrop so the coat has visible space on both sides, with a clear responsive layout at narrow tablet widths.
- [x] Add a staged hero entrance and distinct one-time reveals for existing sections, with reduced-motion and no-JavaScript visibility.
- [x] Match the supplied hero sequence with an established image, early booking action, and progressive headline reveal.
- [x] Fade in the “50+ Happy Patients” hero pill without positional movement while retaining its early place in the sequence.
- [x] Separate the hero into a fixed pale panel and doctor-patient cutout; ease the people straight upward and align the lower crop with the panel on desktop and phone.
- [x] Seat the hero people inside the panel: no pale gaps at the right or bottom edge, rounded lower-right corner respected, and layers aligned at all hero sizes (DEC-053).
- [x] Hero people settle subtly from ~90% visible (10% offset), 1.2s soft ease-out, no overshoot (DEC-056).
- [x] Extend the people behind the panel's right and bottom edges and clip the moving layer to remove visible pale gaps.
- [x] Keep the services heading and clinic image reveal visible when scrolling or using section links.
- [x] Give the services intro the hero supporting text's fade-and-lift reveal and run the service cards as a clearly visible right-to-left marquee, retaining manual controls and reduced-motion support.
- [x] Resume the services marquee after either arrow finishes scrolling, even if the pointer or keyboard focus stays on that arrow; keep both original plain chevrons clickable beside the fixed booking tab.
- [x] Let the services card track fill the section's left and right margins at phone, tablet, and desktop widths, with both chevron icons outside the track.
- [x] Fade the services carousel in as one group without per-card rise, tilt, scale, or stagger.
- [x] Show the compact doctor profile with qualifications and areas of care (DEC-121).
- [x] Give the doctor, clinic visit, and FAQ intro text blocks the hero supporting sentence's 34px fade-and-lift reveal.
- [x] Stagger FAQ question rows upward from below; reveal the clinic photo and booking map upward without image wipes.
- [x] Reveal the embedded booking form card and adjacent map with the same bottom-up motion on desktop and phone.
- [x] Rebuild the footer from the supplied three-part reference using Follicare branding, contact/social links, section navigation, and an appointment action.
- [ ] Produce mobile and desktop wireframes covering A/B/C/D form entry points.
- [ ] Review focus order, labels, contrast, reduced-motion behavior, and keyboard interaction.

Exit criteria: approved copy deck and responsive wireframes/design direction with every form state represented.

### Phase 2 — Project foundation and reusable UI

Status: **In progress — Next.js preview implemented; checks and stakeholder review pending**

- [ ] Initialize the approved application stack and development scripts.
- [ ] Establish design tokens, layout primitives, typography, and responsive breakpoints.
- [x] Verify the frontend preview at 320×568, 360×800, 390×844, 430×932, 768×1024, 820×1180, 1024×768, 1280×800, 1440×900, 1920×1080, 2560×1440, and 3440×1440 CSS-pixel viewports; keep the 320px booking sheet close control visible and the header CTA at least 48px high.
- [ ] Build semantic page sections and optimize approved media.
- [x] Convert the clinic reception preview image to AVIF, preserve its dimensions, and update the page reference.
- [ ] Build one shared appointment form component and validation schema.
- [ ] Build accessible dialog/bottom-sheet behavior, sticky header CTA, desktop edge tab, mobile action bar, and embedded form.
- [x] Keep embedded and dialog form fields and the submit action visible without internal scrolling at 320×568, 390×844, 1024×600, and 1440×900 viewports.
- [x] Keep adjacent appointment inputs aligned and at normal height when a validation error appears beside them.
- [x] Match the gallery photo viewer arrows to the gallery controls while retaining visible 48px targets on the dark overlay.
- [x] Fade in each selected gallery viewer photo after arrow navigation, with reduced-motion preference respected.
- [x] Slide the outgoing and incoming gallery preview collages together over 650ms for arrows and automatic advances, without opacity changes and with reduced-motion support.
- [x] Fill gallery preview tiles edge to edge and set per-photo focal positions so faces stay visible without added backdrops or padding.
- [x] Display a tiny blurred version of each gallery photo while its full WebP loads, then sharpen the image in the preview and popup without replaying the effect for photos already loaded in the page session.
- [x] Offer Hydrafacial first in every appointment form and prevent selecting the concern placeholder.
- [x] Add the official Gallery link after Our Services in the existing header navigation.
- [x] Link the four official legal pages from the footer and correct the Privacy Policy URL.
- [x] Match footer section navigation to the header by adding Gallery, and enlarge footer link touch targets.
- [x] Add environment configuration examples without secrets.

Exit criteria: full responsive page renders locally; all four entry points invoke the shared form and work with keyboard and touch.

### Phase 3 — Lead capture and attribution

Status: **In progress - shared webhook endpoint implemented locally; deployment and downstream capture unverified**

- [x] Implement one server-side webhook proxy endpoint for every form placement.
- [x] Normalize and validate input on both client and server.
- [ ] Capture required UTM values, page URL, and timestamp; preserve approved attribution across the session. Exact four-label source mapping is implemented locally; session persistence remains open.
- [ ] Add in-flight protection, idempotency/deduplication, spam controls, rate limiting, and safe error handling.
- [ ] Verify the configured webhook writes one row per successful enquiry to the approved Google Sheet without exposing credentials in the browser.
- [ ] Implement consistent thank-you and WhatsApp handoff behavior.

Exit criteria: valid test enquiries create one correctly attributed Sheet row; invalid, repeated, spam, and integration-failure cases behave safely.

### Phase 4 — Analytics and campaign readiness

Status: **In progress — Meta Pixel and GTM installed; GA4 custom-event tags, consent, and live verification remain open**

- [x] Install the user-supplied Meta Pixel ID with one PageView per load.
- [ ] Confirm and implement any required consent gating before launch.
- [x] Fire one Meta `Lead` and one GTM `appointment_lead` event only after the server confirms a successful submission in browser-mocked checks.
- [x] Install supplied GTM container once; push safe section, booking, gallery, FAQ, and lead events to the data layer.
- [ ] Configure and publish GA4 event tags for the data-layer events in GTM; mark `generate_lead` as a key event.
- [ ] Prevent duplicate events across retries, reopened forms, and navigation.
- [ ] Verify UTMs and any additional approved attribution parameters end to end.
- [ ] Document test-event evidence and production configuration.

Exit criteria: browser/network checks and Meta Events Manager confirm a single Lead event with the intended attribution for each successful test lead.

### Phase 5 — Quality assurance and stakeholder acceptance

Status: **Not started**

- [ ] Test representative iOS/Android phones and desktop browsers at common viewport sizes.
- [ ] Test four-second versus 30%-scroll trigger precedence, once-per-visit behavior, dismissal, successful-submit suppression, and session reset.
- [ ] Test every validation rule, error state, dropdown, consent flow, submission state, thank-you state, and WhatsApp action.
- [ ] Test keyboard navigation, focus trapping/restoration, screen-reader labels/status messages, zoom, contrast, and reduced motion.
- [ ] Test poor/mobile network conditions, performance, image loading, layout stability, and endpoint failure/retry behavior.
- [ ] Verify content, credentials, contact details, schedule, approved images, privacy text, and medical-claim review.
- [ ] Obtain stakeholder acceptance on mobile and desktop.

Exit criteria: no unresolved critical/high issues; real-phone test passed; stakeholder sign-off recorded in `updates.md`.

### Phase 6 — Launch and post-launch verification

Status: **Not started**

- [x] Configure Next.js static export to produce the Cloudflare Pages `out` directory for the frontend preview (DEC-088).
- [ ] Configure the encrypted WEBHOOK runtime secret in Cloudflare Pages plus domain/path, HTTPS, monitoring, and rollback procedure.
- [ ] Deploy and run production smoke tests without polluting live lead data.
- [ ] Verify the live Google Sheets integration, Meta Lead event, UTMs, WhatsApp link, contact details, and all A/B/C/D entry points.
- [ ] Record release version, deployment owner, test evidence, known limitations, and rollback details.
- [ ] Monitor lead delivery, duplicate/error rates, page performance, and campaign conversion signals after launch.

Exit criteria: production is verified, monitoring ownership is clear, rollback is available, and the handoff is documented.

## Global acceptance criteria

- The primary appointment action is continuously reachable without obstructing content.
- A, B, C, and D share one form implementation and one endpoint.
- The pop-up follows exact trigger, once-per-visit, close, and post-success rules.
- Every field, validation rule, consent behavior, hidden field, and success message matches the approved specification.
- A successful enquiry creates one Sheet row and one Meta Lead event; failure creates neither.
- No secrets or private patient/lead data are exposed in client code, logs, commits, or analytics.
- The page is usable with touch, keyboard, screen reader, zoom, and reduced-motion preferences.
- Clinic facts, claims, images, testimonials, consent language, and privacy handling are explicitly approved.
- Real-device, integration, analytics, and launch checks are recorded in `updates.md`.

## Phase 5 — Meta audit override (DEC-119)

- [x] Verify zero Meta and GTM requests during local mobile and desktop mock submissions.
- [ ] Review account restrictions, automatic matching, custom conversions and server events. Verify deployed behavior in Events Manager before restoring any approved tracking.
- The earlier Pixel and GTM launch criteria are suspended pending this review.

## Phase 5 — DEC-120

- [x] Implement site-specific privacy page, form and footer links, visitor choice and direct GA4 and Meta visit measurement.
- [ ] Confirm live events in both accounts. Review automatic matching, inferred events, GA4 form measurement and Meta health restrictions before enabling conversion reporting.
- [ ] Confirm clinic retention and privacy contact.
