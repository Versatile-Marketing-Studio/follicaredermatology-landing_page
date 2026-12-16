"use client";

import { useId, useRef, useState } from "react";
import {
  concerns,
  emptyAppointment,
  formatSubmissionTime,
  normalizePhone,
  preferredTimes,
  validateAppointment,
  type AppointmentErrors,
  type AppointmentField,
  type AppointmentValues,
} from "@/lib/appointment";
import { trackLead } from "@/lib/meta-pixel";
import { trackAppointmentLead } from "@/lib/analytics";
import { getAppointmentSource } from "@/lib/attribution";

export default function AppointmentForm({ placement }: { placement: "embedded" | "dialog" }) {
  const formRef = useRef<HTMLFormElement>(null);
  const prefix = useId().replaceAll(":", "");
  const [values, setValues] = useState<AppointmentValues>(emptyAppointment);
  const [errors, setErrors] = useState<AppointmentErrors>({});
  const [touched, setTouched] = useState<Partial<Record<AppointmentField, boolean>>>({});
  const [checked, setChecked] = useState(false);
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const submittingRef = useRef(false);
  const submissionIdRef = useRef<string | null>(null);
  function update<K extends AppointmentField>(field: K, value: AppointmentValues[K]) {
    if (submitted) {
      setSubmitted(false);
      submissionIdRef.current = null;
    }
    const next = { ...values, [field]: value };
    setValues(next);
    setStatus("");
    if (touched[field] || checked) {
      setErrors((current) => ({ ...current, [field]: validateAppointment(next)[field] }));
    }
  }

  function blur(field: AppointmentField) {
    const next = field === "phone" ? { ...values, phone: normalizePhone(values.phone) } : values;
    if (field === "phone") setValues(next);
    setTouched((current) => ({ ...current, [field]: true }));
    setErrors((current) => ({ ...current, [field]: validateAppointment(next)[field] }));
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current || submitted) return;
    const normalized = { ...values, phone: normalizePhone(values.phone) };
    const nextErrors = validateAppointment(normalized);
    setValues(normalized);
    setErrors(nextErrors);
    setChecked(true);
    setStatus("");
    if (Object.keys(nextErrors).length) {
      const firstField = Object.keys(nextErrors)[0];
      formRef.current?.querySelector<HTMLElement>(`[data-field="${firstField}"]`)?.focus();
      return;
    }
    const params = new URLSearchParams(window.location.search);
    const attribution = {
      utm_source: getAppointmentSource(window.location.href),
      utm_campaign: params.get("utm_campaign") ?? "",
      utm_content: params.get("utm_content") ?? "",
      page_url: window.location.href,
      submission_time: formatSubmissionTime(new Date()),
    };
    for (const [name, value] of Object.entries(attribution)) {
      const input = formRef.current?.elements.namedItem(name);
      if (input instanceof HTMLInputElement) input.value = value;
    }
    submittingRef.current = true;
    setIsSubmitting(true);
    submissionIdRef.current ??= crypto.randomUUID();
    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...normalized, ...attribution, submission_id: submissionIdRef.current }),
      });
      if (!response.ok) throw new Error("Submission failed");
      trackLead(submissionIdRef.current);
      trackAppointmentLead(submissionIdRef.current, placement);
      setSubmitted(true);
      setStatus("Thank you. The clinic will call you soon.");
    } catch {
      setStatus("We could not send your enquiry. Please try again.");
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  function fieldProps(field: AppointmentField) {
    const error = errors[field];
    return {
      id: `${prefix}-${field}`,
      name: field,
      "data-field": field,
      "aria-invalid": error ? (true as const) : undefined,
      "aria-describedby": error ? `${prefix}-${field}-error` : undefined,
      onBlur: () => blur(field),
    };
  }

  function errorFor(field: AppointmentField) {
    return <span className="field-error" id={`${prefix}-${field}-error`} aria-live="polite">{errors[field] ?? ""}</span>;
  }

  return (
    <form ref={formRef} className="appointment-form" onSubmit={submit} noValidate data-placement={placement}>
      <div className="form-row">
        <label htmlFor={`${prefix}-fullName`}>Full name <span className="required">Required</span></label>
        <input {...fieldProps("fullName")} value={values.fullName} onChange={(event) => update("fullName", event.target.value)} type="text" autoComplete="name" required />
        {errorFor("fullName")}
      </div>
      <div className="form-row">
        <label htmlFor={`${prefix}-phone`}>Phone number <span className="required">Required</span></label>
        <input {...fieldProps("phone")} value={values.phone} onChange={(event) => update("phone", event.target.value)} type="tel" inputMode="numeric" autoComplete="tel-national" required />
        {errorFor("phone")}
      </div>
      <div className="form-pair">
        <div className="form-row">
          <label htmlFor={`${prefix}-concern`}>Concern <span className="required">Required</span></label>
          <select {...fieldProps("concern")} value={values.concern} onChange={(event) => update("concern", event.target.value)} required>
            <option value="" disabled>Select your concern</option>
            {concerns.map((concern) => <option key={concern} value={concern}>{concern}</option>)}
          </select>
          {errorFor("concern")}
        </div>
        <div className="form-row">
          <label htmlFor={`${prefix}-preferredTime`}>Preferred time <span className="required">Required</span></label>
          <select {...fieldProps("preferredTime")} value={values.preferredTime} onChange={(event) => update("preferredTime", event.target.value)} required>
            <option value="">Select a time</option>
            {preferredTimes.map((time) => <option key={time} value={time}>{time}</option>)}
          </select>
          {errorFor("preferredTime")}
        </div>
      </div>
      <div className="form-row">
        <label htmlFor={`${prefix}-message`}>Message <span className="optional">Optional</span></label>
        <textarea {...fieldProps("message")} value={values.message} onChange={(event) => update("message", event.target.value)} maxLength={300} rows={3} />
        <span className="field-meta">{values.message.length}/300 characters</span>
        {errorFor("message")}
      </div>
      <div className="consent-row">
        <input {...fieldProps("consent")} checked={values.consent} onChange={(event) => update("consent", event.target.checked)} type="checkbox" required />
        <label htmlFor={`${prefix}-consent`}>I agree to be contacted by Follicare about my appointment.</label>
      </div>
      {errorFor("consent")}
      <input type="hidden" name="utm_source" />
      <input type="hidden" name="utm_campaign" />
      <input type="hidden" name="utm_content" />
      <input type="hidden" name="page_url" />
      <input type="hidden" name="submission_time" />
      <button className="button button-primary submit-button" type="submit" disabled={isSubmitting || submitted}>{isSubmitting ? "Sending..." : submitted ? "Enquiry sent" : "Submit appointment enquiry"}</button>
      <p className="form-disclosure">We use your details to respond to your appointment enquiry. Submitting does not confirm an appointment.</p>
      <p className="form-status" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
