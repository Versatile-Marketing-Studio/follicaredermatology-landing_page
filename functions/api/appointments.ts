import { formatSubmissionTime, normalizePhone, validateAppointment, type AppointmentValues } from "../../lib/appointment";
import { getAppointmentSource } from "../../lib/attribution";

type Env = { WEBHOOK?: string };
type Context = { request: Request; env: Env };

const reply = (message: string, status: number) =>
  Response.json({ message }, { status, headers: { "Cache-Control": "no-store" } });

export async function onRequestPost({ request, env }: Context): Promise<Response> {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return reply("Expected JSON.", 415);
  }

  let data: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 5000) return reply("Enquiry is too large.", 413);
    data = JSON.parse(raw);
    if (!data || typeof data !== "object" || Array.isArray(data)) return reply("Invalid enquiry.", 400);
  } catch {
    return reply("Invalid enquiry.", 400);
  }

  const fields = ["fullName", "phone", "concern", "preferredTime", "message"] as const;
  if (fields.some((field) => typeof data[field] !== "string") || typeof data.consent !== "boolean") {
    return reply("Invalid enquiry.", 400);
  }
  const values: AppointmentValues = {
    fullName: data.fullName as string,
    phone: normalizePhone(data.phone as string),
    concern: data.concern as string,
    preferredTime: data.preferredTime as string,
    message: data.message as string,
    consent: data.consent as boolean,
  };
  if (values.fullName.length > 100 || values.phone.length > 20 || Object.keys(validateAppointment(values)).length) {
    return reply("Please check your details.", 400);
  }
  const submissionId = data.submission_id;
  if (typeof submissionId !== "string" || !/^[0-9a-f-]{36}$/i.test(submissionId)) {
    return reply("Invalid enquiry.", 400);
  }
  const utm = ["utm_source", "utm_campaign", "utm_content"] as const;
  if (utm.some((field) => typeof data[field] !== "string" || (data[field] as string).length > 200)) {
    return reply("Invalid attribution.", 400);
  }
  if (typeof data.page_url !== "string" || data.page_url.length > 2048) return reply("Invalid page URL.", 400);
  try {
    const page = new URL(data.page_url);
    if (!["http:", "https:"].includes(page.protocol)) return reply("Invalid page URL.", 400);
  } catch {
    return reply("Invalid page URL.", 400);
  }
  if (!env.WEBHOOK) return reply("Enquiries are unavailable right now.", 503);
  let webhook: URL;
  try {
    webhook = new URL(env.WEBHOOK);
    if (webhook.protocol !== "https:") return reply("Enquiries are unavailable right now.", 503);
  } catch {
    return reply("Enquiries are unavailable right now.", 503);
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...values,
        utm_source: getAppointmentSource(data.page_url),
        utm_campaign: data.utm_campaign,
        utm_content: data.utm_content,
        page_url: data.page_url,
        submission_time: formatSubmissionTime(new Date()),
        submission_id: submissionId,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return reply("Enquiry could not be delivered.", 502);
  } catch {
    return reply("Enquiry could not be delivered.", 502);
  }
  return reply("Enquiry received.", 200);
}
