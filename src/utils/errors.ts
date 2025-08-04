import type { ApiError, ValidationError } from '../types';

/**
 * Error codes for different types of errors
 */
export const ERROR_CODES = {
  // Validation errors
  INVALID_EMAIL: 'INVALID_EMAIL',
  EMAIL_REQUIRED: 'EMAIL_REQUIRED',
  EMAIL_TOO_LONG: 'EMAIL_TOO_LONG',
  DOMAIN_TYPO: 'DOMAIN_TYPO',

  // Database errors
  EMAIL_EXISTS: 'EMAIL_EXISTS',
  DATABASE_ERROR: 'DATABASE_ERROR',
  INSERT_ERROR: 'INSERT_ERROR',
  CONNECTION_ERROR: 'CONNECTION_ERROR',

  // Network errors
  NETWORK_ERROR: 'NETWORK_ERROR',
  TIMEOUT_ERROR: 'TIMEOUT_ERROR',
  RATE_LIMITED: 'RATE_LIMITED',

  // Analytics errors
  ANALYTICS_ERROR: 'ANALYTICS_ERROR',
  TRACKING_DISABLED: 'TRACKING_DISABLED',

  // Generic errors
  UNKNOWN_ERROR: 'UNKNOWN_ERROR',
  CONFIGURATION_ERROR: 'CONFIGURATION_ERROR',
} as const;

/**
 * User-friendly error messages
 */
export const ERROR_MESSAGES: Record<string, string> = {
  [ERROR_CODES.INVALID_EMAIL]: 'Please enter a valid email address',
  [ERROR_CODES.EMAIL_REQUIRED]: 'Email address is required',
  [ERROR_CODES.EMAIL_TOO_LONG]: 'Email address is too long',
  [ERROR_CODES.DOMAIN_TYPO]: 'Please check your email domain for typos',

  [ERROR_CODES.EMAIL_EXISTS]:
    'This email is already on our waitlist! Check your inbox for updates.',
  [ERROR_CODES.DATABASE_ERROR]: 'Unable to save your email right now. Please try again.',
  [ERROR_CODES.INSERT_ERROR]: 'Failed to add you to the waitlist. Please try again.',
  [ERROR_CODES.CONNECTION_ERROR]: 'Connection problem. Please check your internet and try again.',

  [ERROR_CODES.NETWORK_ERROR]: 'Network error. Please try again.',
  [ERROR_CODES.TIMEOUT_ERROR]: 'Request timed out. Please try again.',
  [ERROR_CODES.RATE_LIMITED]: 'Too many attempts. Please wait a moment before trying again.',

  [ERROR_CODES.ANALYTICS_ERROR]: "Analytics tracking failed (this won't affect your signup)",
  [ERROR_CODES.TRACKING_DISABLED]: 'Analytics tracking is disabled',

  [ERROR_CODES.UNKNOWN_ERROR]: 'Something went wrong. Please try again.',
  [ERROR_CODES.CONFIGURATION_ERROR]: 'Service configuration error. Please contact support.',
};

/**
 * Create a standardized API error
 */
export function createApiError(
  code: keyof typeof ERROR_CODES,
  message?: string,
  details?: any
): ApiError {
  return {
    code,
    message: message || ERROR_MESSAGES[code] || 'An error occurred',
    details,
  };
}

/**
 * Create a validation error
 */
export function createValidationError(
  field: string,
  code: string,
  message?: string
): ValidationError {
  return {
    field,
    code,
    message: message || ERROR_MESSAGES[code] || 'Validation failed',
  };
}

/**
 * Handle Supabase errors and convert to user-friendly messages
 */
export function handleSupabaseError(error: any): ApiError {
  // Unique constraint violation (duplicate email)
  if (error.code === '23505') {
    return createApiError('EMAIL_EXISTS');
  }

  // Connection errors
  if (error.message?.includes('Failed to fetch') || error.message?.includes('NetworkError')) {
    return createApiError('CONNECTION_ERROR');
  }

  // Timeout errors
  if (error.message?.includes('timeout') || error.code === 'PGRST301') {
    return createApiError('TIMEOUT_ERROR');
  }

  // Rate limiting
  if (error.status === 429 || error.code === 'PGRST119') {
    return createApiError('RATE_LIMITED');
  }

  // Generic database error
  if (error.code?.startsWith('PG') || error.code?.startsWith('PGRST')) {
    return createApiError('DATABASE_ERROR', undefined, error);
  }

  // Unknown error
  return createApiError('UNKNOWN_ERROR', error.message, error);
}

/**
 * Handle PostHog/Analytics errors
 */
export function handleAnalyticsError(error: any): ApiError {
  if (error.message?.includes('PostHog') || error.message?.includes('analytics')) {
    return createApiError('ANALYTICS_ERROR', undefined, error);
  }

  return createApiError('UNKNOWN_ERROR', error.message, error);
}

/**
 * Error boundary helper for React/Svelte components
 */
export class ErrorHandler {
  private static instance: ErrorHandler;
  private errorCallbacks: Array<(error: Error, errorInfo?: any) => void> = [];

  static getInstance(): ErrorHandler {
    if (!ErrorHandler.instance) {
      ErrorHandler.instance = new ErrorHandler();
    }
    return ErrorHandler.instance;
  }

  /**
   * Add error callback
   */
  onError(callback: (error: Error, errorInfo?: any) => void): void {
    this.errorCallbacks.push(callback);
  }

  /**
   * Handle error and notify callbacks
   */
  handleError(error: Error, errorInfo?: any): void {
    console.error('Application error:', error, errorInfo);

    this.errorCallbacks.forEach((callback) => {
      try {
        callback(error, errorInfo);
      } catch (callbackError) {
        console.error('Error in error callback:', callbackError);
      }
    });
  }

  /**
   * Wrap async function with error handling
   */
  wrapAsync<T extends any[], R>(
    fn: (...args: T) => Promise<R>,
    fallback?: R
  ): (...args: T) => Promise<R | undefined> {
    return async (...args: T) => {
      try {
        return await fn(...args);
      } catch (error) {
        this.handleError(error as Error);
        return fallback;
      }
    };
  }

  /**
   * Wrap sync function with error handling
   */
  wrapSync<T extends any[], R>(fn: (...args: T) => R, fallback?: R): (...args: T) => R | undefined {
    return (...args: T) => {
      try {
        return fn(...args);
      } catch (error) {
        this.handleError(error as Error);
        return fallback;
      }
    };
  }
}

/**
 * Retry mechanism for failed operations
 */
export async function retryOperation<T>(
  operation: () => Promise<T>,
  maxRetries: number = 3,
  delayMs: number = 1000,
  backoffMultiplier: number = 2
): Promise<T> {
  let lastError: Error;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error as Error;

      if (attempt === maxRetries) {
        throw lastError;
      }

      // Wait before retrying with exponential backoff
      const delay = delayMs * backoffMultiplier ** (attempt - 1);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  throw lastError!;
}

/**
 * Circuit breaker pattern for external services
 */
export class CircuitBreaker {
  private failures = 0;
  private lastFailureTime = 0;
  private state: 'CLOSED' | 'OPEN' | 'HALF_OPEN' = 'CLOSED';

  constructor(
    private maxFailures: number = 5,
    private resetTimeoutMs: number = 60000
  ) {}

  async execute<T>(operation: () => Promise<T>): Promise<T> {
    if (this.state === 'OPEN') {
      if (Date.now() - this.lastFailureTime > this.resetTimeoutMs) {
        this.state = 'HALF_OPEN';
      } else {
        throw createApiError('CONNECTION_ERROR', 'Service temporarily unavailable');
      }
    }

    try {
      const result = await operation();
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure();
      throw error;
    }
  }

  private onSuccess(): void {
    this.failures = 0;
    this.state = 'CLOSED';
  }

  private onFailure(): void {
    this.failures++;
    this.lastFailureTime = Date.now();

    if (this.failures >= this.maxFailures) {
      this.state = 'OPEN';
    }
  }

  getState(): string {
    return this.state;
  }
}

/**
 * Global error handler instance
 */
export const errorHandler = ErrorHandler.getInstance();

/**
 * Utility to check if error is retryable
 */
export function isRetryableError(error: ApiError): boolean {
  const retryableCodes = [
    ERROR_CODES.NETWORK_ERROR,
    ERROR_CODES.TIMEOUT_ERROR,
    ERROR_CODES.CONNECTION_ERROR,
    ERROR_CODES.DATABASE_ERROR,
  ];

  return retryableCodes.includes(error.code as any);
}

/**
 * Format error for user display
 */
export function formatErrorForUser(error: ApiError | Error): string {
  if ('code' in error) {
    return error.message;
  }

  // Generic error fallback
  return 'Something went wrong. Please try again.';
}
