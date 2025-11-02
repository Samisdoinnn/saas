/**
 * Error Handling Utilities
 * Centralized error handling and logging
 */

export class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number = 500,
    public code?: string
  ) {
    super(message);
    this.name = 'AppError';
    Error.captureStackTrace(this, this.constructor);
  }
}

export class ValidationError extends AppError {
  constructor(message: string) {
    super(message, 400, 'VALIDATION_ERROR');
    this.name = 'ValidationError';
  }
}

export class AuthenticationError extends AppError {
  constructor(message: string = 'Authentication failed') {
    super(message, 401, 'AUTHENTICATION_ERROR');
    this.name = 'AuthenticationError';
  }
}

export class NotFoundError extends AppError {
  constructor(message: string = 'Resource not found') {
    super(message, 404, 'NOT_FOUND_ERROR');
    this.name = 'NotFoundError';
  }
}

/**
 * Handle errors in API routes
 */
export function handleApiError(error: unknown): {
  message: string;
  statusCode: number;
  code?: string;
} {
  // Log error for debugging
  console.error('API Error:', error);

  if (error instanceof AppError) {
    return {
      message: error.message,
      statusCode: error.statusCode,
      code: error.code,
    };
  }

  if (error instanceof Error) {
    return {
      message: error.message,
      statusCode: 500,
      code: 'INTERNAL_ERROR',
    };
  }

  return {
    message: 'An unexpected error occurred',
    statusCode: 500,
    code: 'UNKNOWN_ERROR',
  };
}

/**
 * Async error wrapper for API routes
 */
export function asyncHandler(
  fn: (req: any, res: any) => Promise<any>
) {
  return async (req: any, res: any) => {
    try {
      return await fn(req, res);
    } catch (error) {
      const errorResponse = handleApiError(error);
      return res.status(errorResponse.statusCode).json({
        error: errorResponse.message,
        code: errorResponse.code,
      });
    }
  };
}
