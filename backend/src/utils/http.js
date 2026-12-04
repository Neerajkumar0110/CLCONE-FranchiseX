// Every API answers { success, result, message }.
// Errors: { success:false, message, errors?: { field: "what is wrong" } }

export const ok = (res, result = null, message = "ok") =>
  res.json({ success: true, result, message });

export class HttpError extends Error {
  constructor(status, message, errors = null) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);
