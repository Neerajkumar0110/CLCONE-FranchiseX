import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

// Always load backend/.env, whatever folder the server is started from.
dotenv.config({ path: fileURLToPath(new URL("../../.env", import.meta.url)) });

const list = (value) =>
  String(value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

export const env = {
  port: Number(process.env.PORT) || 8888,
  nodeEnv: process.env.NODE_ENV || "development",
  mongoUri: process.env.MONGO_URI || "mongodb://127.0.0.1:27017/FranchiseX",
  clientUrls: list(process.env.CLIENT_URL || "http://localhost:5173"),
  jwtSecret: process.env.JWT_SECRET || "",
  // OTP / email. OTP_DEBUG=1 -> no email is sent, the code is returned as `devOtp` (local testing only).
  otpResendSeconds: Math.max(5, Number(process.env.OTP_RESEND_SECONDS) || 15),
  otpDebug: ["1", "true", "yes"].includes(
    String(process.env.FRANCHISEX_OTP_DEBUG || "").toLowerCase(),
  ),
  smtp: {
    host: process.env.SMTP_HOST || "",
    port: Number(process.env.SMTP_PORT) || 587,
    secure: String(process.env.SMTP_SECURE || "").toLowerCase() === "true",
    user: process.env.SMTP_USER || "",
    pass: process.env.SMTP_PASS || "",
    from:
      process.env.MAIL_FROM ||
      process.env.SMTP_USER ||
      "FranchiseX <no-reply@franchisex.local>",
  },
  crmJwtSecret: process.env.CRM_JWT_SECRET || "",
  crmRoles: list(
    process.env.CRM_ROLES || "admin,superadmin,manager,management",
  ).map((r) => r.toLowerCase()),
};

export const isProd = env.nodeEnv === "production";

if (!env.jwtSecret) {
  if (isProd) {
    throw new Error("JWT_SECRET is required in production.");
  }
  env.jwtSecret = "dev-only-insecure-secret";
  console.warn(
    "[env] JWT_SECRET is not set - using an insecure development secret.",
  );
}

if (isProd && env.otpDebug) {
  console.warn(
    "[env] FRANCHISEX_OTP_DEBUG is on in production - codes are returned in the API response!",
  );
}
