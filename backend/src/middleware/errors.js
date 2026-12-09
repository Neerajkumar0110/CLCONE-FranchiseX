import { isProd } from "../config/env.js";
import { HttpError } from "../utils/http.js";

export const notFound = (req, res) =>
  res.status(404).json({ success: false, message: "Route not found." });

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  const send = (status, message, errors) =>
    res
      .status(status)
      .json({ success: false, message, ...(errors ? { errors } : {}) });

  if (err instanceof HttpError)
    return send(err.status, err.message, err.errors);
  if (err.type === "entity.parse.failed")
    return send(400, "Request body is not valid JSON.");
  if (err.type === "entity.too.large")
    return send(413, "Request body is too large.");

  if (err.code === 11000) {
    const field =
      Object.keys(err.keyPattern || err.keyValue || {})[0] || "value";
    return send(
      409,
      `That ${field} is already registered. Please log in instead.`,
    );
  }
  if (err.name === "ValidationError") {
    const errors = {};
    for (const [path, detail] of Object.entries(err.errors || {}))
      errors[path] = detail.message;
    return send(400, "Please correct the highlighted fields.", errors);
  }
  if (err.name === "CastError") return send(400, "Invalid value sent.");

  console.error("[error]", err);
  return send(
    500,
    isProd
      ? "Something went wrong on the server."
      : `Server error: ${err.message}`,
  );
}
