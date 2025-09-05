import mongoose from "mongoose";

const tokenSchema = new mongoose.Schema(
  {
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    accessToken: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    refreshToken: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    status: {
      type: String,
      enum: ["ACTIVE", "EXPIRED", "INACTIVE"],
      default: "ACTIVE",
    },
  },
  { timestamps: true, versionKey: false },
);

tokenSchema.index({ client: 1, primaryKey: 1, secondaryKey: 1 });

export const Token = mongoose.model("Token", tokenSchema, "tokens");
