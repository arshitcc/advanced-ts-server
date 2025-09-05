import { ApiError, CustomError } from "./api-error";

export class BadRequestError extends ApiError {
  constructor(
    message: string = CustomError.BAD_REQUEST.defaultMessage,
    errors: unknown[],
  ) {
    super(
      CustomError.BAD_REQUEST.type,
      message,
      CustomError.BAD_REQUEST.statusCode,
      errors,
    );
  }
}

export class UnauthorizedError extends ApiError {
  constructor(
    message: string = CustomError.UNAUTHORIZED.defaultMessage,
    errors: unknown[],
  ) {
    super(
      CustomError.UNAUTHORIZED.type,
      message,
      CustomError.UNAUTHORIZED.statusCode,
      errors,
    );
  }
}

export class ForbiddenError extends ApiError {
  constructor(
    message: string = CustomError.FORBIDDEN.defaultMessage,
    errors: unknown[],
  ) {
    super(
      CustomError.FORBIDDEN.type,
      message,
      CustomError.FORBIDDEN.statusCode,
      errors,
    );
  }
}

export class NotFoundError extends ApiError {
  constructor(
    message: string = CustomError.NOT_FOUND.defaultMessage,
    errors: unknown[],
  ) {
    super(
      CustomError.NOT_FOUND.type,
      message,
      CustomError.NOT_FOUND.statusCode,
      errors,
    );
  }
}

export class InternalError extends ApiError {
  constructor(
    message: string = CustomError.INTERNAL_ERROR.defaultMessage,
    errors: unknown[],
  ) {
    super(
      CustomError.INTERNAL_ERROR.type,
      message,
      CustomError.INTERNAL_ERROR.statusCode,
      errors,
    );
  }
}

export class InvalidTokenError extends ApiError {
  constructor(
    message: string = CustomError.INVALID_TOKEN.defaultMessage,
    errors: unknown[],
  ) {
    super(
      CustomError.INVALID_TOKEN.type,
      message,
      CustomError.INVALID_TOKEN.statusCode,
      errors,
    );
  }
}

export class TooManyRequests extends ApiError {
  constructor(
    message: string = CustomError.TOO_MANY_REQUESTS.defaultMessage,
    errors: unknown[],
  ) {
    super(
      CustomError.TOO_MANY_REQUESTS.type,
      message,
      CustomError.TOO_MANY_REQUESTS.statusCode,
      errors,
    );
  }
}

export class ValidationError extends ApiError {
  constructor(
    message: string = CustomError.VALIDATION_ERROR.defaultMessage,
    errors: unknown[],
  ) {
    super(
      CustomError.VALIDATION_ERROR.type,
      message,
      CustomError.VALIDATION_ERROR.statusCode,
      errors,
    );
  }
}

export class GatewayError extends ApiError {
  constructor(
    message: string = CustomError.GATEWAY_ERROR.defaultMessage,
    errors: unknown[],
  ) {
    super(
      CustomError.GATEWAY_ERROR.type,
      message,
      CustomError.GATEWAY_ERROR.statusCode,
      errors,
    );
  }
}
