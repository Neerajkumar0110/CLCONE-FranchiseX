import rateLimit from "express-rate-limit";

const make = (windowMs, limit) =>
  rateLimit({
    windowMs,
    limit,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) =>
      res.status(429).json({
        success: false,
        message: "Too many requests. Please wait a few minutes and try again.",
      }),
  });

const TEN_MIN = 10 * 60 * 1000;

export const globalLimiter = make(60 * 1000, 240); // everything: 240 / minute / IP
export const authLimiter = make(TEN_MIN, 20); // OTP send + verify: 20 / 10 min / IP
export const formLimiter = make(TEN_MIN, 15); // forms + new referrals: 15 / 10 min / IP
