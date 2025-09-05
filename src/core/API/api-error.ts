export const CustomError = {
  BAD_REQUEST: {
    type: "BAD_REQUEST",
    statusCode: 400,
    defaultMessage: "Bad Request",
  },
  UNAUTHORIZED: {
    type: "UNAUTHORIZED",
    statusCode: 401,
    defaultMessage: "Unauthorized",
  },
  FORBIDDEN: {
    type: "FORBIDDEN",
    statusCode: 403,
    defaultMessage: "Forbidden",
  },
  NOT_FOUND: {
    type: "NOT_FOUND",
    statusCode: 404,
    defaultMessage: "Not Found",
  },
  INTERNAL_ERROR: {
    type: "INTERNAL_ERROR",
    statusCode: 500,
    defaultMessage: "Internal Server Error",
  },
  INVALID_TOKEN: {
    type: "INVALID_TOKEN",
    statusCode: 401,
    defaultMessage: "Invalid Token",
  },
  TOO_MANY_REQUESTS: {
    type: "TOO_MANY_REQUESTS",
    statusCode: 429,
    defaultMessage: "Too Many Requests",
  },
  VALIDATION_ERROR: {
    type: "VALIDATION_ERROR",
    statusCode: 400,
    defaultMessage: "Validation Failed",
  },
  GATEWAY_ERROR: {
    type: "GATEWAY_ERROR",
    statusCode: 504,
    defaultMessage: "Gateway Timeout",
  },
} as const;

export type CustomErrorType = keyof typeof CustomError;

export class ApiError extends Error {
  constructor(
    public type: CustomErrorType,
    public message: string,
    public statusCode: number,
    public errors: unknown[] = [],
    public stack: string = "",
  ) {
    super(message);
    Object.setPrototypeOf(this, ApiError.prototype);
    // If your tsconfig.json has target < ES2015,
    // now natively it does same thing as TS emits code so that subclasses of built-ins don’t automatically get a correct prototype link

    this.errors = errors;
    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}
