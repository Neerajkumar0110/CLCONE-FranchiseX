import mongoose from "mongoose";

// The three website forms store the whole form body (strict:false) plus
// server-controlled fields. Required fields are enforced in the route.
function formModel(name, collection, statuses) {
  const schema = new mongoose.Schema(
    {
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null,
        index: true,
      },
      email: { type: String, lowercase: true, trim: true, index: true },
      status: { type: String, enum: statuses, default: statuses[0] },
      teamNotes: { type: String, default: "" },
    },
    { strict: false, timestamps: true, collection },
  );
  return mongoose.model(name, schema);
}

export const INVESTOR_STATUSES = [
  "New",
  "Contacted",
  "Qualified",
  "Matched",
  "Closed",
  "Rejected",
];
export const BRAND_STATUSES = [
  "New",
  "Under Review",
  "Approved",
  "Listed",
  "Rejected",
];
export const CONSULTATION_STATUSES = ["New", "Contacted", "Closed"];

export const Investor = formModel("Investor", "investors", INVESTOR_STATUSES);
export const Brand = formModel("Brand", "brands", BRAND_STATUSES);
export const Consultation = formModel(
  "Consultation",
  "consultations",
  CONSULTATION_STATUSES,
);
