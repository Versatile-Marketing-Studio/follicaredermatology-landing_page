export const concerns = [
  "Hair fall / hair treatment",
  "Hair transplant",
  "PRP / GFC / Exosome",
  "Skin concern",
  "Other",
] as const;

export const preferredTimes = ["Morning", "Afternoon", "Evening"] as const;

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
