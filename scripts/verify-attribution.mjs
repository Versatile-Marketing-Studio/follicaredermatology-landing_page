import assert from "node:assert/strict";
import { getAppointmentSource } from "../lib/attribution.ts";

const cases = [
  ["https://consult.follicaredermatology.com/", "website"],
  ["https://consult.follicaredermatology.com/?utm_source=google", "website"],
  ["https://consult.follicaredermatology.com/?utm_source=instagram", "instagram"],
  ["https://consult.follicaredermatology.com/?utm_source=instagram&utm_medium=organic_social", "instagram"],
  ["https://consult.follicaredermatology.com/?utm_source=instagram&utm_medium=paid_social", "instagram ads"],
  ["https://consult.follicaredermatology.com/?utm_source=instagram%20ads", "instagram ads"],
  ["https://consult.follicaredermatology.com/?utm_source=facebook&utm_medium=paid_social", "facebook ads"],
  ["https://consult.follicaredermatology.com/?utm_source=facebook%20ads", "facebook ads"],
  ["https://consult.follicaredermatology.com/?utm_source=facebook", "website"],
  ["https://consult.follicaredermatology.com/?fbclid=example", "website"],
];

for (const [url, expected] of cases) assert.equal(getAppointmentSource(url), expected, url);
console.log(`Attribution passed: ${cases.length} URL cases`);
