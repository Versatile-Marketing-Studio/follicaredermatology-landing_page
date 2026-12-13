export type AppointmentSource = "website" | "instagram" | "instagram ads" | "facebook ads";

const paidMediums = new Set(["paid", "paid_social", "cpc", "ppc", "ads", "advertising"]);

export function getAppointmentSource(pageUrl: string): AppointmentSource {
  let params: URLSearchParams;
  try {
    params = new URL(pageUrl).searchParams;
  } catch {
    return "website";
  }

  const source = params.get("utm_source")?.trim().toLowerCase() ?? "";
  const medium = params.get("utm_medium")?.trim().toLowerCase() ?? "";

  if (source === "instagram ads") return "instagram ads";
  if (source === "facebook ads") return "facebook ads";
  if (source === "instagram" || source === "ig") {
    return paidMediums.has(medium) ? "instagram ads" : "instagram";
  }
  if ((source === "facebook" || source === "fb") && paidMediums.has(medium)) {
    return "facebook ads";
  }
  return "website";
}
