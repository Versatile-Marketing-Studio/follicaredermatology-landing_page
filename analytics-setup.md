# Follicare analytics setup

The landing page loads GTM container `GTM-TBFLTKJF` once. It also loads the existing Meta Pixel directly. **Do not add a second Meta Pixel tag in GTM** or duplicate PageView/Lead events will result.

The GA4 web stream is `G-XPENK5LZ0R` for `https://consult.follicaredermatology.com`. A local browser network check on 2026-12-13 found that the published GTM container already sends one `page_view` request to `G-XPENK5LZ0R`. Keep that existing Google tag; do not add another GA4 page-view tag or a direct GA4 script. Confirm the same result on the deployed `consult.follicaredermatology.com` domain.

The current published container did not forward `section_view` or `gallery_open` during the local browser check. Create **Google Analytics: GA4 Event** tags in the same GTM container, each with a **Custom Event** trigger matching the data-layer event below. Point every tag to `G-XPENK5LZ0R`.

| Data-layer event | GA4 event name | Parameters to map |
| --- | --- | --- |
| `section_view` | `section_view` | `section_id` |
| `booking_open` | `booking_open` | `placement` |
| `gallery_open` | `gallery_open` | `photo_position` |
| `gallery_navigate` | `gallery_navigate` | `direction` |
| `faq_open` | `faq_open` | `question_position` |
| `appointment_lead` | `generate_lead` | `form_placement` |

Create GTM Data Layer Variables (Version 2) for the listed parameters, then attach the relevant variable to each GA4 Event tag. Mark `generate_lead` as a **key event** in GA4. The page pushes `appointment_lead` only after `/api/appointments` returns a successful response; a rejected request must not count as a lead. The Meta Lead event uses the same success condition.

`section_view` fires once per section per page load when at least 25% enters the viewport. Sections include `hero`, `care`, `doctor`, `gallery`, `clinic`, `faq`, and `book`. `booking_open` records the CTA location without recording the selected service. `gallery_open` records only the photo position. GA4 automatically supplies device information and can collect campaign UTMs from landing URLs. The appointment webhook saves `utm_source` as exactly one of `website`, `instagram`, `instagram ads`, or `facebook ads`. Use these links: an untagged URL for website/search; `?utm_source=instagram` on the organic Instagram bio link; `?utm_source=instagram%20ads` for Instagram ads; and `?utm_source=facebook%20ads` for Facebook ads. You may add campaign-safe parameters such as `utm_campaign=follicare_trial&utm_content=creative_name`. Alternatively, `utm_source=instagram&utm_medium=paid_social` and `utm_source=facebook&utm_medium=paid_social` map to the respective ad labels. `fbclid` alone is not used because it does not reliably identify the platform or prove an ad click. An untagged Instagram in-app visit falls back to `website`, so tag the bio link. Do not put patient details or medical concerns in URLs or GTM variables.

Before launch, confirm the privacy and cookie notices and tracking-choice behavior, then use GTM Preview and GA4 Realtime/DebugView to check one page view, section and click events, and one `generate_lead` after a successful test enquiry. Confirm the downstream Google Sheet row separately. Keep enhanced measurement enabled only after checking its outgoing data for sensitive information. The browser test in this repository verifies data-layer pushes with mocked API responses; it does not prove that a GTM container has been published or that GA4 received an event.
