import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    username: {
      type: String,
      lowercase: true,
      trim: true,
      unique: true,
      sparse: true,
    },
    emailVerified: { type: Boolean, default: false },
    accountType: {
      type: String,
      enum: ["franchisor", "franchisee"],
      default: "franchisee",
    },
    role: { type: String, default: "User" },
    phone: { type: String, default: "", trim: true, maxlength: 30 },
    location: { type: String, default: "", trim: true, maxlength: 200 },
    bio: { type: String, default: "", trim: true, maxlength: 1000 },
    enabled: { type: Boolean, default: true },
  },
  { timestamps: true, collection: "users" },
);

userSchema.methods.toPublic = function toPublic() {
  return {
    id: String(this._id),
    fullName: this.fullName,
    username: this.username || "",
    email: this.email,
    phone: this.phone || "",
    accountType: this.accountType,
    role: this.role,
    location: this.location || "",
    bio: this.bio || "",
    joinedAt: this.createdAt,
  };
};

export const User = mongoose.model("User", userSchema);
