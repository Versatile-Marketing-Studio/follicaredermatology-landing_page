type AnalyticsEvent =
  | { event: "section_view"; section_id: string }
  | { event: "booking_open"; placement: string }
  | { event: "gallery_open"; photo_position: number }
  | { event: "gallery_navigate"; direction: "previous" | "next" }
  | { event: "faq_open"; question_position: number }
  | { event: "appointment_lead"; form_placement: "embedded" | "dialog" };

const trackedLeads = new Set<string>();

function pushEvent(event: AnalyticsEvent) {
  if (typeof window === "undefined") return;
  const analyticsWindow = window as Window & { dataLayer?: AnalyticsEvent[] };
  analyticsWindow.dataLayer ??= [];
  analyticsWindow.dataLayer.push(event);
}

export function trackSectionView(sectionId: string) {
  pushEvent({ event: "section_view", section_id: sectionId });
}

export function trackBookingOpen(placement: string) {
  pushEvent({ event: "booking_open", placement });
}

export function trackGalleryOpen(photoPosition: number) {
  pushEvent({ event: "gallery_open", photo_position: photoPosition });
}

export function trackGalleryNavigate(direction: "previous" | "next") {
  pushEvent({ event: "gallery_navigate", direction });
}

export function trackFaqOpen(questionPosition: number) {
  pushEvent({ event: "faq_open", question_position: questionPosition });
}

export function trackAppointmentLead(submissionId: string, placement: "embedded" | "dialog") {
  if (trackedLeads.has(submissionId)) return;
  pushEvent({ event: "appointment_lead", form_placement: placement });
  trackedLeads.add(submissionId);
}
