type MetaPixel = (command: "track", event: "Lead", parameters: Record<string, never>, options: { eventID: string }) => void;

const trackedSubmissions = new Set<string>();

export function trackLead(submissionId: string) {
  if (trackedSubmissions.has(submissionId) || typeof window === "undefined") return;
  const fbq = (window as Window & { fbq?: MetaPixel }).fbq;
  if (!fbq) return;
  fbq("track", "Lead", {}, { eventID: submissionId });
  trackedSubmissions.add(submissionId);
}
