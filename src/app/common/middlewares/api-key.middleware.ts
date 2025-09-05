import { Request, Response, NextFunction } from "express";
import { ApiKey } from "../models/api-key.model";

export const authenticateApiKey = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const api_key = req.headers["x-api-key"];

    if (!api_key) {
      // treat the user as guest
    } else {
      const apiKey = await ApiKey.findOne({
        key: api_key,
        revokedStatus: false,
      });

      if (!apiKey) {
        return res.status(401).json({ message: "Invalid API key" });
      }

      // check if api key expired or not
      // check if api-key revoked or not

      apiKey.dailyUsage += 1;
      await apiKey.save({ validateBeforeSave: false });

      req.apiKey = apiKey;
      next();
    }
  },
);
