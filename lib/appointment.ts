export const concerns = [
  "Hydrafacial",
  "Hair fall / hair treatment",
  "Hair transplant",
  "PRP / GFC / Exosome",
  "Skin concern",
  "Other",
] as const;

export const preferredTimes = ["11:00 am - 2:00 pm", "2:00 pm - 5:00 pm", "5:00 pm - 8:00 pm"] as const;

export type AppointmentValues = {
  fullName: string;
  phone: string;
  concern: string;
  preferredTime: string;
  message: string;
  consent: boolean;
};

export type AppointmentField = keyof AppointmentValues;
export type AppointmentErrors = Partial<Record<AppointmentField, string>>;

export const emptyAppointment: AppointmentValues = {
  fullName: "",
  phone: "",
  concern: "",
  preferredTime: "",
  message: "",
  consent: false,
};

export function normalizePhone(value: string): string {
  return value.trim().replace(/^\+91\s*/, "").replace(/\s+/g, "");
}

export function formatSubmissionTime(date: Date): string {
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h12",
  }).formatToParts(date).map(({ type, value }) => [type, value]));
  return `${parts.day}/${parts.month}/${parts.year} ${parts.hour}:${parts.minute}:${parts.second} ${parts.dayPeriod.toUpperCase()} IST`;
}

export function validateAppointment(values: AppointmentValues): AppointmentErrors {
  const errors: AppointmentErrors = {};
  const name = values.fullName.trim().replace(/\s+/g, " ");
  const phone = normalizePhone(values.phone);

  if (!name || [...name.matchAll(/[\p{L}]/gu)].length < 2 || !/^[\p{L}\p{M} ]+$/u.test(name)) {
    errors.fullName = "Enter your full name using at least two letters and spaces only.";
  }
  if (!/^[6-9]\d{9}$/.test(phone)) {
    errors.phone = "Enter a 10-digit mobile number starting with 6, 7, 8, or 9.";
  }
  if (!concerns.some((concern) => concern === values.concern)) {
    errors.concern = "Select your concern.";
  }
  if (!preferredTimes.some((time) => time === values.preferredTime)) {
    errors.preferredTime = "Select a preferred time.";
  }
  if (values.message.length > 300) {
    errors.message = "Keep your message within 300 characters.";
  }
  if (!values.consent) {
    errors.consent = "Please agree to be contacted about your appointment.";
  }
  return errors;
}
