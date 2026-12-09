// Website API: /api/franchisex-public/*
import crypto from "node:crypto";
import express from "express";
import mongoose from "mongoose";
import {
  optionalUser,
  requireUser,
  signUserToken,
} from "../middleware/auth.js";
import { authLimiter, formLimiter } from "../middleware/limits.js";
import { Brand, Consultation, Investor } from "../models/Submission.js";
import {
  REFERRAL_PORTALS,
  REFERRAL_STATUSES,
  Referral,
} from "../models/Referral.js";
import { Otp } from "../models/Otp.js";
import { User } from "../models/User.js";
import {
  OTP_MAX_ATTEMPTS,
  OTP_MAX_PER_WINDOW,
  OTP_RESEND_SECONDS,
  OTP_TTL_SECONDS,
  generateOtp,
  hashOtp,
  sameHash,
  sendOtpEmail,
} from "../services/otpService.js";
import { cleanData, isEmail, requireFields } from "../utils/clean.js";
import { HttpError, asyncHandler, ok } from "../utils/http.js";

const router = express.Router();
const str = (value) => (typeof value === "string" ? value.trim() : "");
const ACCOUNT_TYPES = ["franchisor", "franchisee"];

// ---------------------------------------------------------------- ping
router.get("/ping", (req, res) => ok(res, { t: new Date().toISOString() }));

// ---------------------------------------------------------------- auth (email OTP, no passwords)
const otpResult = (extra = {}) => ({
  sent: true,
  expiresInSeconds: OTP_TTL_SECONDS,
  resendAfterSeconds: OTP_RESEND_SECONDS,
  ...extra,
});

/** Creates/refreshes the code for (email, purpose) with the 60 s / 5-per-10-min rules, then emails it. */
async function issueOtp({ email, purpose, payload = null }) {
  const now = Date.now();
  const existing = await Otp.findOne({ email, purpose });
  let sentCount = 1;
  if (existing) {
    const wait = Math.ceil(
      (existing.lastSentAt.getTime() + OTP_RESEND_SECONDS * 1000 - now) / 1000,
    );
    if (wait > 0) {
      throw new HttpError(
        429,
        `Please wait ${wait} seconds before asking for a new code.`,
        {
          retryAfterSeconds: wait,
        },
      );
    }
    const windowStart = existing.windowStartedAt?.getTime() || 0;
    const inWindow = now - windowStart < OTP_TTL_SECONDS * 1000;
    sentCount = inWindow ? (existing.sentCount || 1) + 1 : 1;
    if (inWindow && sentCount > OTP_MAX_PER_WINDOW) {
      throw new HttpError(
        429,
        "Too many codes requested. Please try again in a few minutes.",
      );
    }
  }
  const code = generateOtp();
  const doc = await Otp.findOneAndUpdate(
    { email, purpose },
    {
      codeHash: hashOtp(email, code),
      payload,
      attempts: 0,
      lastSentAt: new Date(now),
      expiresAt: new Date(now + OTP_TTL_SECONDS * 1000),
      sentCount,
      windowStartedAt:
        existing && sentCount > 1 ? existing.windowStartedAt : new Date(now),
    },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  );
  try {
    return await sendOtpEmail({ email, code, purpose });
  } catch (error) {
    await Otp.deleteOne({ _id: doc._id });
    console.error("[otp] email failed:", error.message);
    throw new HttpError(
      502,
      "We could not send the code right now. Please try again in a moment.",
    );
  }
}

/** Checks the code. Throws on wrong/expired/too many tries; deletes the code when right (single use). */
async function consumeOtp({ email, purpose, otp }) {
  const record = await Otp.findOne({ email, purpose });
  if (!record || record.expiresAt.getTime() < Date.now()) {
    throw new HttpError(
      400,
      "This code has expired. Please ask for a new code.",
    );
  }
  if (record.attempts >= OTP_MAX_ATTEMPTS) {
    await Otp.deleteOne({ _id: record._id });
    throw new HttpError(
      429,
      "Too many wrong codes. Please ask for a new code.",
    );
  }
  const code = str(String(otp ?? ""));
  if (
    !/^\d{6}$/.test(code) ||
    !sameHash(record.codeHash, hashOtp(email, code))
  ) {
    record.attempts += 1;
    await record.save();
    const left = OTP_MAX_ATTEMPTS - record.attempts;
    if (left <= 0) {
      await Otp.deleteOne({ _id: record._id });
      throw new HttpError(
        429,
        "Too many wrong codes. Please ask for a new code.",
      );
    }
    throw new HttpError(
      400,
      `Wrong code. ${left} ${left === 1 ? "try" : "tries"} left.`,
      {
        otp: "The code is not correct.",
      },
    );
  }
  await Otp.deleteOne({ _id: record._id });
  return record;
}

// 1) Register - send OTP (nothing is created yet)
router.post(
  "/auth/register/send-otp",
  authLimiter,
  asyncHandler(async (req, res) => {
    const body = req.body || {};
    const fullName = str(body.fullName);
    const email = str(body.email).toLowerCase();
    const username = str(body.username).toLowerCase();
    const accountType = str(body.accountType) || "franchisee";
    const phone = str(body.phone).slice(0, 30);
    const location = str(body.location).slice(0, 200);

    const errors = {};
    if (!fullName) errors.fullName = "Full name is required.";
    if (!isEmail(email)) errors.email = "Enter a valid email address.";
    if (phone && !/^[+()\d\s-]{7,30}$/.test(phone))
      errors.phone = "Enter a valid phone number.";
    if (username && !/^[a-z0-9._-]{3,40}$/.test(username)) {
      errors.username =
        "Username must be 3-40 letters, numbers, dots, dashes or underscores.";
    }
    if (!ACCOUNT_TYPES.includes(accountType))
      errors.accountType = "Choose franchisor or franchisee.";
    if (Object.keys(errors).length) {
      throw new HttpError(
        400,
        "Please correct the highlighted fields.",
        errors,
      );
    }

    if (await User.exists({ email })) {
      throw new HttpError(
        409,
        "An account with this email already exists. Please log in.",
      );
    }
    if (username && (await User.exists({ username }))) {
      throw new HttpError(
        409,
        "That username is already taken. Please choose another or log in.",
      );
    }

    const extra = await issueOtp({
      email,
      purpose: "register",
      payload: { fullName, username, accountType, phone, location },
    });
    ok(
      res,
      otpResult({ email, ...extra }),
      "We sent a 6-digit code to your email.",
    );
  }),
);

// 2) Register - verify OTP -> creates the account and signs in
router.post(
  "/auth/register/verify-otp",
  authLimiter,
  asyncHandler(async (req, res) => {
    const email = str(req.body?.email).toLowerCase();
    if (!isEmail(email))
      throw new HttpError(400, "Enter a valid email address.", {
        email: "Enter a valid email address.",
      });

    const record = await consumeOtp({
      email,
      purpose: "register",
      otp: req.body?.otp,
    });
    const details = record.payload || {};
    if (await User.exists({ email })) {
      throw new HttpError(
        409,
        "An account with this email already exists. Please log in.",
      );
    }
    let user;
    try {
      user = await User.create({
        fullName: details.fullName,
        email,
        username: details.username || undefined,
        accountType: details.accountType || "franchisee",
        phone: details.phone || "",
        location: details.location || "",
        emailVerified: true,
      });
    } catch (error) {
      if (error?.code === 11000) {
        throw new HttpError(
          409,
          "An account with this email or username already exists. Please log in.",
        );
      }
      throw error;
    }
    ok(
      res,
      { token: signUserToken(user), user: user.toPublic() },
      "Account created.",
    );
  }),
);

const findLoginUser = async (identity) =>
  User.findOne({ $or: [{ email: identity }, { username: identity }] });

// 3) Login - send OTP
router.post(
  "/auth/login/send-otp",
  authLimiter,
  asyncHandler(async (req, res) => {
    const identity = str(req.body?.identity).toLowerCase();
    const accountType = str(req.body?.accountType);
    if (!identity) {
      throw new HttpError(400, "Enter your email or username.", {
        identity: "This field is required.",
      });
    }
    const user = await findLoginUser(identity);
    if (!user)
      throw new HttpError(404, "No account found. Please register first.");
    if (!user.enabled)
      throw new HttpError(
        403,
        "This account has been disabled. Please contact support.",
      );
    if (
      accountType &&
      ACCOUNT_TYPES.includes(accountType) &&
      accountType !== user.accountType
    ) {
      throw new HttpError(
        400,
        `This is a ${user.accountType} account. Please choose the ${
          user.accountType === "franchisor" ? "Franchisor" : "Franchisee"
        } tab and sign in again.`,
      );
    }
    const extra = await issueOtp({ email: user.email, purpose: "login" });
    ok(
      res,
      otpResult({ email: user.email, ...extra }),
      "We sent a 6-digit code to your email.",
    );
  }),
);

// 4) Login - verify OTP -> { token, user }
router.post(
  "/auth/login/verify-otp",
  authLimiter,
  asyncHandler(async (req, res) => {
    const identity = str(req.body?.identity).toLowerCase();
    if (!identity) {
      throw new HttpError(400, "Enter your email or username.", {
        identity: "This field is required.",
      });
    }
    const user = await findLoginUser(identity);
    if (!user)
      throw new HttpError(404, "No account found. Please register first.");
    if (!user.enabled)
      throw new HttpError(
        403,
        "This account has been disabled. Please contact support.",
      );
    await consumeOtp({
      email: user.email,
      purpose: "login",
      otp: req.body?.otp,
    });
    if (!user.emailVerified) {
      user.emailVerified = true;
      await user.save();
    }
    ok(
      res,
      { token: signUserToken(user), user: user.toPublic() },
      "Signed in.",
    );
  }),
);

// ---------------------------------------------------------------- my account
router.get("/me", requireUser, (req, res) => ok(res, req.user.toPublic()));

router.patch(
  "/me",
  requireUser,
  asyncHandler(async (req, res) => {
    const body = req.body || {};
    const errors = {};
    if (body.fullName !== undefined) {
      if (!str(body.fullName)) errors.fullName = "Full name cannot be empty.";
      else req.user.fullName = str(body.fullName).slice(0, 120);
    }
    if (body.phone !== undefined) req.user.phone = str(body.phone).slice(0, 30);
    if (body.location !== undefined)
      req.user.location = str(body.location).slice(0, 200);
    if (body.bio !== undefined) req.user.bio = str(body.bio).slice(0, 1000);
    if (Object.keys(errors).length)
      throw new HttpError(
        400,
        "Please correct the highlighted fields.",
        errors,
      );
    await req.user.save();
    ok(res, req.user.toPublic(), "Profile updated.");
  }),
);

router.get(
  "/me/submissions",
  requireUser,
  asyncHandler(async (req, res) => {
    const filter = {
      $or: [{ userId: req.user._id }, { email: req.user.email }],
    };
    const find = (Model) =>
      Model.find(filter)
        .select("-teamNotes -__v")
        .sort({ createdAt: -1 })
        .lean();
    const [investor, brand, consultation] = await Promise.all([
      find(Investor),
      find(Brand),
      find(Consultation),
    ]);
    ok(res, { investor, brand, consultation });
  }),
);

// ---------------------------------------------------------------- forms (token optional)
function formRoute(path, Model, required) {
  router.post(
    path,
    formLimiter,
    optionalUser,
    asyncHandler(async (req, res) => {
      const data = cleanData(req.body);
      requireFields(data, required);
      const doc = await Model.create({
        ...data,
        email: data.email.toLowerCase(),
        userId: req.user?._id || null,
      });
      ok(
        res,
        { id: String(doc._id), status: doc.status },
        "Thank you! Your details were received.",
      );
    }),
  );
}
formRoute("/forms/investor", Investor, ["firstName", "email", "mobile"]);
formRoute("/forms/brand", Brand, ["brandName", "email", "mobile"]);
formRoute("/forms/consultation", Consultation, ["name", "email", "phone"]);

// ---------------------------------------------------------------- referrals
const newCode = () =>
  `CL${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
const asId = (id) => {
  if (!mongoose.isValidObjectId(id))
    throw new HttpError(404, "Referral not found.");
  return id;
};

router.post(
  "/referrals",
  formLimiter,
  requireUser,
  asyncHandler(async (req, res) => {
    const data = cleanData(req.body);
    requireFields(data, ["name"], { emailFields: [] });
    const errors = {};
    if (data.email && !isEmail(data.email))
      errors.email = "Enter a valid email address.";
    const opportunity = data.opportunity || "internship";
    if (!REFERRAL_PORTALS[opportunity])
      errors.opportunity = "Unknown opportunity.";
    if (Object.keys(errors).length)
      throw new HttpError(
        400,
        "Please correct the highlighted fields.",
        errors,
      );

    const portal = REFERRAL_PORTALS[opportunity];
    let referral;
    for (let attempt = 0; attempt < 5 && !referral; attempt += 1) {
      try {
        referral = await Referral.create({
          user: req.user._id,
          code: newCode(),
          name: data.name,
          email: data.email || "",
          phone: data.phone || "",
          audience: data.audience || portal.audience,
          opportunity,
          destination: portal.url,
          notes: data.notes || "",
        });
      } catch (error) {
        if (error.code !== 11000) throw error; // code collision -> try another code
      }
    }
    if (!referral)
      throw new HttpError(
        500,
        "Could not generate a referral code. Please try again.",
      );
    ok(res, referral.toPublic(), "Referral created.");
  }),
);

router.get(
  "/referrals",
  requireUser,
  asyncHandler(async (req, res) => {
    const items = await Referral.find({ user: req.user._id }).sort({
      createdAt: -1,
    });
    ok(
      res,
      items.map((item) => item.toPublic()),
    );
  }),
);

router.patch(
  "/referrals/:id",
  requireUser,
  asyncHandler(async (req, res) => {
    const referral = await Referral.findOne({
      _id: asId(req.params.id),
      user: req.user._id,
    });
    if (!referral) throw new HttpError(404, "Referral not found.");
    const { status, notes } = req.body || {};
    if (status === undefined && notes === undefined) {
      throw new HttpError(400, "Send a status and/or notes to update.");
    }
    if (status !== undefined) {
      if (!REFERRAL_STATUSES.includes(status)) {
        throw new HttpError(400, "Invalid status.", {
          status: `Use one of: ${REFERRAL_STATUSES.join(", ")}.`,
        });
      }
      referral.status = status;
    }
    if (notes !== undefined) referral.notes = str(notes).slice(0, 1000);
    await referral.save();
    ok(res, referral.toPublic(), "Referral updated.");
  }),
);

router.delete(
  "/referrals/:id",
  requireUser,
  asyncHandler(async (req, res) => {
    const removed = await Referral.findOneAndDelete({
      _id: asId(req.params.id),
      user: req.user._id,
    });
    if (!removed) throw new HttpError(404, "Referral not found.");
    ok(res, { id: String(removed._id) }, "Referral deleted.");
  }),
);

// Public link click: POST /r/:code  -> +1 click, returns where to send the visitor
router.post(
  "/r/:code",
  asyncHandler(async (req, res) => {
    const code = String(req.params.code || "").toUpperCase();
    if (!/^[A-Z0-9_-]{4,40}$/.test(code))
      throw new HttpError(404, "Referral link not found.");
    const referral = await Referral.findOneAndUpdate(
      { code },
      { $inc: { clicks: 1 } },
      { new: true },
    );
    if (!referral) throw new HttpError(404, "Referral link not found.");
    ok(res, {
      destination: referral.destination,
      name: referral.name,
      opportunity: referral.opportunity,
    });
  }),
);

export default router;
