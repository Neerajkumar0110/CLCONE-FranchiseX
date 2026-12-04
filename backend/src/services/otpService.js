import crypto from "node:crypto";
import nodemailer from "nodemailer";
import { env } from "../config/env.js";

export const OTP_TTL_SECONDS = 600; // code valid 10 minutes
export const OTP_RESEND_SECONDS = env.otpResendSeconds; // OTP_RESEND_SECONDS in .env (default 15)
export const OTP_MAX_PER_WINDOW = 5; // max 5 codes per 10 minutes
export const OTP_MAX_ATTEMPTS = 5; // 5 wrong tries end a code

export const generateOtp = () =>
  String(crypto.randomInt(0, 1_000_000)).padStart(6, "0");

export const hashOtp = (email, code) =>
  crypto
    .createHmac("sha256", env.jwtSecret)
    .update(`${email}:${code}`)
    .digest("hex");

export const sameHash = (a, b) => {
  const x = Buffer.from(a, "hex");
  const y = Buffer.from(b, "hex");
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};

let transporter;
const getTransporter = () => {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.secure,
      auth: env.smtp.user
        ? { user: env.smtp.user, pass: env.smtp.pass }
        : undefined,
    });
  }
  return transporter;
};

/** Emails the code. In debug mode nothing is sent: the code is printed in the backend terminal only. */
export async function sendOtpEmail({ email, code, purpose }) {
  if (env.otpDebug) {
    const line = "=".repeat(52);
    console.log(
      `\n${line}\n  [OTP] ${purpose.toUpperCase()} code for ${email}\n  >>> ${code} <<<   (valid 10 minutes)\n${line}\n`,
    );
    return {};
  }
  if (!env.smtp.host) {
    throw new Error(
      "Email is not configured on the server (set SMTP_* in backend/.env or FRANCHISEX_OTP_DEBUG=1).",
    );
  }
  const action =
    purpose === "register" ? "complete your registration" : "sign in";
  await getTransporter().sendMail({
    from: env.smtp.from,
    to: email,
    subject: `Your FranchiseX verification code: ${code}`,
    text: `Your FranchiseX code to ${action} is ${code}. It is valid for 10 minutes. If you did not ask for it, ignore this email.`,
    html: `<div style="font-family:Arial,sans-serif"><p>Your FranchiseX code to ${action}:</p><p style="font-size:28px;letter-spacing:6px;font-weight:700">${code}</p><p>Valid for 10 minutes. If you did not ask for it, ignore this email.</p></div>`,
  });
  return {};
}
