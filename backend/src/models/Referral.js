import mongoose from "mongoose";

export const REFERRAL_PORTALS = {
  internship: {
    audience: "Student",
    url: "https://www.careerlabconsulting.com/internship",
  },
  freelance: {
    audience: "Freelancer",
    url: "https://www.careerlabconsulting.com/freelancex",
  },
  jobs: {
    audience: "Job Seeker",
    url: "https://www.careerlabconsulting.com/hirex",
  },
  products: {
    audience: "Business Owner",
    url: "https://www.careerlabconsulting.com/product",
  },
  franchise: {
    audience: "Entrepreneur",
    url: "https://www.careerlabconsulting.com/FranchiseX",
  },
  "ai-development": {
    audience: "Business Owner",
    url: "https://www.careerlabconsulting.com/",
  },
};

export const REFERRAL_STATUSES = [
  "Pending",
  "Contacted",
  "Registered",
  "Converted",
];

const referralSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    code: { type: String, required: true, unique: true },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, default: "", lowercase: true, trim: true },
    phone: { type: String, default: "", trim: true, maxlength: 30 },
    audience: { type: String, default: "Student", trim: true, maxlength: 60 },
    opportunity: {
      type: String,
      enum: Object.keys(REFERRAL_PORTALS),
      default: "internship",
    },
    destination: { type: String, required: true },
    notes: { type: String, default: "", trim: true, maxlength: 1000 },
    status: { type: String, enum: REFERRAL_STATUSES, default: "Pending" },
    clicks: { type: Number, default: 0 },
    teamNotes: { type: String, default: "" },
  },
  { timestamps: true, collection: "referrals" },
);

referralSchema.methods.toPublic = function toPublic() {
  return {
    id: String(this._id),
    code: this.code,
    name: this.name,
    email: this.email,
    phone: this.phone,
    audience: this.audience,
    opportunity: this.opportunity,
    destination: this.destination,
    notes: this.notes,
    status: this.status,
    clicks: this.clicks,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
  };
};

export const Referral = mongoose.model("Referral", referralSchema);
