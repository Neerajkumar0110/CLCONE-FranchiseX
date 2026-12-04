import { HttpError } from "./http.js";

const RESERVED = new Set([
  "_id",
  "id",
  "__v",
  "userId",
  "status",
  "teamNotes",
  "createdAt",
  "updatedAt",
]);

const UNSAFE = new Set(["__proto__", "constructor", "prototype"]);

/**
 * Keep only plain values from a form body (string / number / boolean / array of
 * strings). Objects are dropped so MongoDB operators ({ "$gt": "" }) can never
 * reach the database, and server-controlled fields cannot be set by the client.
 */
export function cleanData(input, { maxString = 3000 } = {}) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new HttpError(400, "Send the form data as a JSON object.");
  }
  const out = {};
  for (const [key, value] of Object.entries(input)) {
    if (
      RESERVED.has(key) ||
      UNSAFE.has(key) ||
      key.startsWith("$") ||
      key.includes(".")
    )
      continue;
    if (typeof value === "string") out[key] = value.trim().slice(0, maxString);
    else if (typeof value === "number" && Number.isFinite(value))
      out[key] = value;
    else if (typeof value === "boolean") out[key] = value;
    else if (Array.isArray(value)) {
      out[key] = value
        .filter((v) => typeof v === "string" || typeof v === "number")
        .slice(0, 50)
        .map((v) => (typeof v === "string" ? v.trim().slice(0, 200) : v));
    }
  }
  return out;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const isEmail = (value) =>
  typeof value === "string" && EMAIL_RE.test(value) && value.length <= 254;

/** Throws a 400 with { errors: { field: message } } when a required field is missing. */
export function requireFields(data, fields, { emailFields = ["email"] } = {}) {
  const errors = {};
  for (const field of fields) {
    if (
      data[field] === undefined ||
      data[field] === null ||
      String(data[field]).trim() === ""
    ) {
      errors[field] = "This field is required.";
    }
  }
  for (const field of emailFields) {
    if (data[field] && !isEmail(data[field]))
      errors[field] = "Enter a valid email address.";
  }
  if (Object.keys(errors).length) {
    throw new HttpError(400, "Please correct the highlighted fields.", errors);
  }
}

export const escapeRegex = (value) =>
  String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
