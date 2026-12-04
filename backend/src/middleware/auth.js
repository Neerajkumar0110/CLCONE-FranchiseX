import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { User } from "../models/User.js";
import { HttpError } from "../utils/http.js";

const bearer = (req) => {
  const header = req.headers.authorization || "";
  return header.startsWith("Bearer ") ? header.slice(7).trim() : "";
};

export const signUserToken = (user) =>
  jwt.sign({ sub: String(user._id), typ: "fx" }, env.jwtSecret, {
    expiresIn: "30d",
  });

async function loadUser(token) {
  let payload;
  try {
    payload = jwt.verify(token, env.jwtSecret);
  } catch {
    throw new HttpError(401, "Your session has expired. Please sign in again.");
  }
  // Only FranchiseX website tokens are accepted (never a CRM token).
  if (payload.typ !== "fx") throw new HttpError(401, "Invalid token.");
  const user = await User.findById(payload.sub);
  if (!user)
    throw new HttpError(401, "Account not found. Please sign in again.");
  if (!user.enabled)
    throw new HttpError(
      403,
      "This account has been disabled. Please contact support.",
    );
  return user;
}

/** Login required. Sets req.user. */
export async function requireUser(req, res, next) {
  try {
    const token = bearer(req);
    if (!token) throw new HttpError(401, "Please sign in to continue.");
    req.user = await loadUser(token);
    next();
  } catch (error) {
    next(error);
  }
}

/** Token optional (forms): sets req.user only when a valid token is sent. */
export async function optionalUser(req, res, next) {
  try {
    const token = bearer(req);
    if (token) {
      try {
        req.user = await loadUser(token);
      } catch {
        req.user = undefined; // an invalid token must not block a public form
      }
    }
    next();
  } catch (error) {
    next(error);
  }
}

/** CRM team only: token signed by the CRM with CRM_JWT_SECRET and an allowed role. */
export function requireCrm(req, res, next) {
  try {
    if (!env.crmJwtSecret) {
      throw new HttpError(
        503,
        "CRM access is not configured on this server (set CRM_JWT_SECRET).",
      );
    }
    const token = bearer(req);
    if (!token) throw new HttpError(401, "CRM login token required.");
    let payload;
    try {
      payload = jwt.verify(token, env.crmJwtSecret);
    } catch {
      throw new HttpError(401, "Invalid or expired CRM token.");
    }
    const role = String(payload.role || payload.user?.role || "").toLowerCase();
    if (!env.crmRoles.includes(role))
      throw new HttpError(403, "Your role cannot use the CRM team APIs.");
    req.crm = payload;
    next();
  } catch (error) {
    next(error);
  }
}
