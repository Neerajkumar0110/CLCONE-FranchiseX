// CRM team API (management only): /api/franchisex/*
import express from "express";
import mongoose from "mongoose";
import { requireCrm } from "../middleware/auth.js";
import { REFERRAL_STATUSES, Referral } from "../models/Referral.js";
import {
  BRAND_STATUSES,
  Brand,
  CONSULTATION_STATUSES,
  Consultation,
  INVESTOR_STATUSES,
  Investor,
} from "../models/Submission.js";
import { User } from "../models/User.js";
import { escapeRegex } from "../utils/clean.js";
import { HttpError, asyncHandler, ok } from "../utils/http.js";

const router = express.Router();
router.use(requireCrm);

const KINDS = {
  investors: {
    Model: Investor,
    statuses: INVESTOR_STATUSES,
    search: ["firstName", "lastName", "email", "mobile"],
  },
  brands: {
    Model: Brand,
    statuses: BRAND_STATUSES,
    search: ["brandName", "contactName", "email", "mobile"],
  },
  consultations: {
    Model: Consultation,
    statuses: CONSULTATION_STATUSES,
    search: ["name", "email", "phone"],
  },
  referrals: {
    Model: Referral,
    statuses: REFERRAL_STATUSES,
    search: ["name", "email", "code"],
    statusOnly: true,
  },
  users: {
    Model: User,
    statuses: [],
    search: ["fullName", "email", "username"],
  },
};
const kindOf = (name) => {
  const kind = KINDS[name];
  if (!kind)
    throw new HttpError(
      404,
      "Unknown list. Use investors, brands, consultations, referrals or users.",
    );
  return kind;
};

router.get(
  "/summary",
  asyncHandler(async (req, res) => {
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const out = {};
    await Promise.all(
      Object.entries(KINDS).map(async ([name, { Model }]) => {
        const newFilter =
          name === "users"
            ? { createdAt: { $gte: weekAgo } }
            : { status: { $in: ["New", "Pending"] } };
        const [total, fresh] = await Promise.all([
          Model.countDocuments({}),
          Model.countDocuments(newFilter),
        ]);
        out[name] = { total, new: fresh };
      }),
    );
    ok(res, out);
  }),
);

router.get(
  "/:kind",
  asyncHandler(async (req, res) => {
    const { Model, statuses, search } = kindOf(req.params.kind);
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      100,
      Math.max(1, parseInt(req.query.limit, 10) || 25),
    );
    const filter = {};
    if (typeof req.query.status === "string" && req.query.status)
      filter.status = req.query.status;
    if (typeof req.query.q === "string" && req.query.q.trim()) {
      const rx = new RegExp(escapeRegex(req.query.q.trim().slice(0, 100)), "i");
      filter.$or = search.map((field) => ({ [field]: rx }));
    }
    const [items, total] = await Promise.all([
      Model.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Model.countDocuments(filter),
    ]);
    ok(res, { items, total, page, limit, statuses });
  }),
);

router.patch(
  "/:kind/:id",
  asyncHandler(async (req, res) => {
    const { Model, statuses, statusOnly } = kindOf(req.params.kind);
    if (!mongoose.isValidObjectId(req.params.id))
      throw new HttpError(404, "Record not found.");
    const body = req.body || {};
    const set = {};

    if (req.params.kind === "users") {
      if (typeof body.enabled !== "boolean")
        throw new HttpError(400, 'Send { "enabled": true | false }.');
      set.enabled = body.enabled;
    } else {
      if (body.status !== undefined) {
        if (!statuses.includes(body.status)) {
          throw new HttpError(400, "Invalid status.", {
            status: `Use one of: ${statuses.join(", ")}.`,
          });
        }
        set.status = body.status;
      }
      if (body.teamNotes !== undefined && !statusOnly) {
        set.teamNotes = String(body.teamNotes).slice(0, 2000);
      }
      if (!Object.keys(set).length)
        throw new HttpError(400, "Nothing to update.");
    }

    const doc = await Model.findByIdAndUpdate(
      req.params.id,
      { $set: set },
      { new: true, runValidators: true },
    ).lean();
    if (!doc) throw new HttpError(404, "Record not found.");
    ok(res, doc, "Updated.");
  }),
);

export default router;
