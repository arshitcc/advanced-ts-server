import { ErrorRequestHandler } from "express";
import { ApiError, CustomError } from "../../../core/API/api-error";
import mongoose from "mongoose";
import { NODE_ENV } from "../../../utils/env";
import logger from "../../../core/logger/winston";

const errorHandler: ErrorRequestHandler = (err, req, res) => {
  let error = err;

  if (!(err instanceof ApiError)) {
    const statusCode =
      error.statusCode || error instanceof mongoose.Error ? 400 : 500;
    const message = error.message || "Something went wrong";
    error = new ApiError(
      CustomError.INTERNAL_ERROR.type,
      message,
      statusCode,
      error?.errors[0] || [],
      err.stack,
    );
  }

  const response = {
    ...error,
    message: error.message,
    ...(NODE_ENV === "development" ? { stack: error.stack } : {}), // Error stack traces should be visible in development for debugging
  };

  logger.error(`${error.message}`, { stack: error.stack, private: true });

  return res.status(error.statusCode).json(response);
};

export { errorHandler };
