# Follicare landing page: privacy and cookie disclosure draft

**Status:** Internal working draft, 2026-12-11. Not approved for publication. The form now posts to a Cloudflare Pages Function, which forwards valid enquiries to the configured WEBHOOK. One synthetic local delivery test succeeded; deployment, downstream storage, recipients, and retention remain unverified. Obtain clinic approval before publishing this policy text or enabling live campaign traffic.

## Appointment form data and proposed use

| Data shown in the current form | Intended use when submission is enabled |
| --- | --- |
| Full name and phone number | Identify the enquirer and contact them about an appointment request. |
| Concern selection and optional message | Route the enquiry and prepare an appropriate response. These fields may reveal health information; restrict access and never send their values to ad platforms. |
| Preferred time | Help the clinic arrange a callback or appointment. It does not confirm availability. |
| Appointment-contact consent checkbox | Record the person's choice to be contacted about this request. It is not consent for advertising or tracking. |
| `utm_source`, `utm_campaign`, `utm_content`, page URL, and submission time | Planned source attribution and duplicate handling. The form sends attribution to the Pages Function and webhook; the function assigns the final submission time. Review whether the full page URL could contain sensitive query parameters before storing or sharing it. |

**Proposed short notice near the live form, for clinic review:** "We use the details you submit to respond to your appointment enquiry and arrange a suitable time. Your concern and message may contain health information. Please avoid sharing information you do not want included in your enquiry. See our Privacy Policy for who receives your details, how long we keep them, and how to request access, correction, or deletion. Submitting this form does not confirm an appointment." The current short form disclosure is provisional; replace it with approved text and a Privacy Policy link before live campaign traffic.

## Privacy Policy sections required before live lead capture

1. Name the legal entity responsible for the landing page and give a verified privacy/grievance contact. The current official privacy page contains a placeholder email and cannot be assumed suitable for this new subdomain.
2. Itemize the data collected, including form fields, source attribution, technical/server logs, and any data from embedded services or future analytics. State each purpose in plain language.
3. Name the actual recipients and service providers after implementation: hosting, lead storage or Google Sheets, clinic staff, WhatsApp handoff, and any analytics provider. Explain any transfers outside India where applicable. Do not list an integration as active before it is connected.
4. State the lawful basis/consent process, how to withdraw consent, how to exercise applicable rights, and how to raise a grievance.
5. State retention periods or clear retention criteria for enquiries, consent records, and technical logs; document access controls and deletion procedures.
6. Explain whether any patient data is used for marketing. Appointment-contact consent must not be repurposed as marketing or Pixel consent.

## Cookie and tracking policy sections required before optional tracking

- Inventory each cookie, local/session-storage item, pixel, and third-party embed, with provider, purpose, duration, and whether it is essential. The current app uses `sessionStorage` to remember dismissal of the mobile booking bar; it does not install Meta Pixel or site analytics.
- Audit the lazy Google Maps iframe for third-party storage and requests. If needed, use a click-to-load map or consent-controlled embed.
- If optional analytics or Meta Pixel is introduced, publish the actual providers and purposes, implement an appropriate accept/reject/settings choice before loading optional tracking, and add a footer control to revisit the choice. Never send concern, message, phone, or health-revealing URLs/events to Meta.
- A cookie banner is not assumed necessary for this India-focused preview simply because a policy exists. Reassess based on the deployed technology and visitor jurisdictions.

## Approval and implementation gates

- [ ] Clinic confirms entity name, privacy/grievance contact, recipients, hosting and lead storage, retention, deletion, and access process.
- [ ] Developer inventories production cookies, storage, embeds, pixels, and server logging.
- [ ] Clinic approves final Privacy Policy, Cookie Policy, and short form notice; legal adviser reviews as needed.
- [ ] Publish approved policies on the selected subdomain, link them in the footer and beside the live form, then verify the links and consent behavior.

## Source documents

- [India's Digital Personal Data Protection Rules, 2025](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf), especially Rule 3 on notice and the provisions on contact and rights.
- [Meta advertiser data-sharing requirements](https://business.secure.facebook.com/business/data-privacy/compliance), including restrictions on health and other sensitive data.
- [UK ICO guidance on consent for storage and access technologies](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/how-do-we-manage-consent-in-practice), relevant if UK rules apply to the audience or tracking.
