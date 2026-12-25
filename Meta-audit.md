# Follicare appointment privacy audit

25 December 2026 · consult.follicaredermatology.com

## What happened

The clinic received your enquiry in Excel through Make. The website separately asked Meta to count a lead. Your browser can block that second request, or Meta can limit what it accepts. The alert gives 19 days before some data is blocked, around 13 January 2027 if counted from 25 December. It leaves the reason for this particular missing lead open.

Meta flagged the association with health conditions and patient relationships. Even a simple appointment signal can reveal an interest in care. The warning gives no example of a patient record being sent.

## What the numbers mean

The earlier view counted two leads across 27 November to 24 December. The 25 December view showed two page visits. Over 28 days the same Meta account counted 40 events on the clinic domain, 21 on a developer computer and six on a preview site. Those totals include visits and other activity. The screenshots cannot identify where the two leads came from.

## What changed

The old website told Meta about visits and successful enquiries. The enquiry signal included a unique reference. The form asks for a name, phone number, concern, preferred time, consent and optional message. There is no email field. The website did not explicitly attach these answers to the Meta lead signal. Tracking tools could still read the page address, including extra details in a link. The public Google setup included form tracking.

The revised site removes both Meta and Google tracking, including the backup versions. This stops website lead reporting to Meta and pauses Google Analytics. Campaigns that depend on website leads will lose that feedback. The clinic's Make delivery still uses the existing form and includes the page address and campaign information. Keep personal details out of advertising links.

## Checks and remaining work

The revised page passed phone and desktop tests with invented contact details, a health concern, a message and extra information in the link. Both showed the success message with a simulated clinic response. The browser made zero requests to Meta or Google tracking services. The test created no Excel rows.

The fix is on GitHub main, revision 7d8ec2d. The live page still loaded both trackers when checked. The connected hosting account lacked the Follicare project. The owner needs to publish this revision to follicare-consult and verify the public page. Review Meta's Review solution screen for exact restrictions, check automatic contact matching, custom counting rules and any separate connections from Make. Check Test events after publication without entering real patient details. The expected result is no new website activity from that visit. The account review remains open.
