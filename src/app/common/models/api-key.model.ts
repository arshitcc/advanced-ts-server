import mongoose from "mongoose";

const apiKeySchema = new mongoose.Schema<ApiKey>(
  {
    key: {
      type: String,
      required: true,
    },
    revokedAt: {
      type: Date,
      default: null,
    },
    permissions: [
      {
        type: String,
        required: true,
        enum: [],
      },
    ],
    version: {
      type: Number,
      required: true,
      min: 1,
      max: 100,
    },
    revokedStatus: {
      type: Boolean,
      default: false,
    },
    dailyUsage: {
      type: Number,
      default: 0,
    },
    maxUsage: {
      type: Number,
      default: null,
    },
    lastUsedAt: {
      type: Date,
      default: null,
    },
    expiresAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);

export const ApiKey = mongoose.model("ApiKey", apiKeySchema, "api_keys");
