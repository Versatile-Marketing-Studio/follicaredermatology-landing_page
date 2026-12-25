import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy Policy | Follicare Dermatology" };

export default function PrivacyPage() {
  return (
    <main className="privacy-page">
      <Link href="/">← Back to appointment enquiries</Link>
      <h1>Privacy Policy</h1>
      <p>Follicare Dermatology · consult.follicaredermatology.com</p>
      <h2>Your appointment enquiry</h2>
      <p>We use your name, phone number, selected concern, preferred time and any message you include to respond and arrange your appointment. Your concern and message may contain health information. Please share only what we need to contact you.</p>
      <p>We record your permission to contact you, the time of your request, a reference number, the page address and any campaign details in the link. These help us handle requests and understand how people found us. Avoid putting personal details in links.</p>
      <h2>Who handles your information</h2>
      <p>Cloudflare hosts the site. Make passes enquiries to the clinic’s spreadsheet for follow-up. If you choose to contact us through WhatsApp or another external service, that service applies its own privacy policy.</p>
      <h2>Cookies and visit measurement</h2>
      <p>We save your cookie choice and use temporary browser storage to remember whether you dismissed a booking prompt. You can submit an enquiry without optional tracking.</p>
      <p>If you allow measurement, Google Analytics measures visits and interactions such as gallery use. Meta may count a page visit. These services can receive browser and device information, your IP address and cookie identifiers. We keep appointment answers and booking confirmations out of our advertising events.</p>
      <p>Use Cookie settings in the appointment page footer to change your choice. Declining stops future measurement on this browser. You can remove existing cookies in your browser settings.</p>
      <h2>Access, corrections and deletion</h2>
      <p>To ask how long we keep your information, request a copy, correct or delete it, withdraw permission to contact you or raise a privacy concern, email <a href="mailto:follicareskinhairclinic@gmail.com">follicareskinhairclinic@gmail.com</a>. Please avoid including medical details in your request.</p>
    </main>
  );
}
