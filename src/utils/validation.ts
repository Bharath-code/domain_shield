import type { ValidationError } from '../types';

/**
 * Real-time email validation with comprehensive checks
 */
export function validateEmailRealtime(email: string): {
  isValid: boolean;
  errors: ValidationError[];
  suggestions?: string[];
} {
  const errors: ValidationError[] = [];
  const suggestions: string[] = [];

  // Basic presence check
  if (!email || typeof email !== 'string') {
    errors.push({
      field: 'email',
      message: 'Email is required',
      code: 'REQUIRED',
    });
    return { isValid: false, errors };
  }

  const trimmedEmail = email.trim();

  // Empty check
  if (trimmedEmail.length === 0) {
    errors.push({
      field: 'email',
      message: 'Email cannot be empty',
      code: 'EMPTY',
    });
    return { isValid: false, errors };
  }

  // Length check
  if (trimmedEmail.length > 254) {
    errors.push({
      field: 'email',
      message: 'Email is too long (max 254 characters)',
      code: 'TOO_LONG',
    });
  }

  // Basic format check
  if (!trimmedEmail.includes('@')) {
    errors.push({
      field: 'email',
      message: 'Email must contain @ symbol',
      code: 'MISSING_AT',
    });
    return { isValid: false, errors, suggestions };
  }

  const parts = trimmedEmail.split('@');
  if (parts.length !== 2) {
    errors.push({
      field: 'email',
      message: 'Email must contain exactly one @ symbol',
      code: 'INVALID_AT',
    });
    return { isValid: false, errors, suggestions };
  }

  const [localPart, domain] = parts;

  // Local part validation
  if (localPart.length === 0) {
    errors.push({
      field: 'email',
      message: 'Email must have text before @ symbol',
      code: 'EMPTY_LOCAL',
    });
  }

  if (localPart.length > 64) {
    errors.push({
      field: 'email',
      message: 'Text before @ is too long (max 64 characters)',
      code: 'LOCAL_TOO_LONG',
    });
  }

  // Domain validation
  if (domain.length === 0) {
    errors.push({
      field: 'email',
      message: 'Email must have a domain after @ symbol',
      code: 'EMPTY_DOMAIN',
    });
    return { isValid: false, errors, suggestions };
  }

  if (domain.length > 253) {
    errors.push({
      field: 'email',
      message: 'Domain is too long (max 253 characters)',
      code: 'DOMAIN_TOO_LONG',
    });
  }

  // Domain format check
  if (!domain.includes('.')) {
    errors.push({
      field: 'email',
      message: 'Domain must contain at least one dot',
      code: 'INVALID_DOMAIN',
    });

    // Suggest common domains
    const commonDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com'];
    suggestions.push(...commonDomains.map((d) => `${localPart}@${d}`));
  }

  // RFC 5322 compliant regex check
  const emailRegex =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

  if (!emailRegex.test(trimmedEmail)) {
    errors.push({
      field: 'email',
      message: 'Please enter a valid email address',
      code: 'INVALID_FORMAT',
    });
  }

  // Check for common domain typos and suggest corrections
  const domainTypos = [
    { wrong: 'gmail.co', correct: 'gmail.com' },
    { wrong: 'gmail.cm', correct: 'gmail.com' },
    { wrong: 'gmial.com', correct: 'gmail.com' },
    { wrong: 'yahoo.co', correct: 'yahoo.com' },
    { wrong: 'yahoo.cm', correct: 'yahoo.com' },
    { wrong: 'yaho.com', correct: 'yahoo.com' },
    { wrong: 'hotmail.co', correct: 'hotmail.com' },
    { wrong: 'hotmail.cm', correct: 'hotmail.com' },
    { wrong: 'hotmial.com', correct: 'hotmail.com' },
    { wrong: 'outlook.co', correct: 'outlook.com' },
    { wrong: 'outlook.cm', correct: 'outlook.com' },
    { wrong: 'outlok.com', correct: 'outlook.com' },
  ];

  const typo = domainTypos.find((t) => domain.toLowerCase() === t.wrong);
  if (typo) {
    errors.push({
      field: 'email',
      message: `Did you mean ${localPart}@${typo.correct}?`,
      code: 'DOMAIN_TYPO',
    });
    suggestions.push(`${localPart}@${typo.correct}`);
  }

  // Check for suspicious patterns
  if (domain.includes('..')) {
    errors.push({
      field: 'email',
      message: 'Domain cannot contain consecutive dots',
      code: 'CONSECUTIVE_DOTS',
    });
  }

  if (domain.startsWith('.') || domain.endsWith('.')) {
    errors.push({
      field: 'email',
      message: 'Domain cannot start or end with a dot',
      code: 'INVALID_DOMAIN_DOTS',
    });
  }

  // Check for valid TLD
  const tld = domain.split('.').pop()?.toLowerCase();
  if (tld && tld.length < 2) {
    errors.push({
      field: 'email',
      message: 'Domain extension must be at least 2 characters',
      code: 'INVALID_TLD',
    });
  }

  return {
    isValid: errors.length === 0,
    errors,
    suggestions: suggestions.length > 0 ? suggestions : undefined,
  };
}

/**
 * Simple email validation for quick checks
 */
export function isValidEmail(email: string): boolean {
  return validateEmailRealtime(email).isValid;
}

/**
 * Get user-friendly error message from validation result
 */
export function getEmailErrorMessage(email: string): string | null {
  const result = validateEmailRealtime(email);
  if (result.isValid) return null;

  // Return the first error message, prioritizing certain types
  const priorityOrder = ['REQUIRED', 'EMPTY', 'DOMAIN_TYPO', 'INVALID_FORMAT'];

  for (const priority of priorityOrder) {
    const error = result.errors.find((e) => e.code === priority);
    if (error) return error.message;
  }

  return result.errors[0]?.message || 'Invalid email address';
}

/**
 * Get email suggestions for typos
 */
export function getEmailSuggestions(email: string): string[] {
  const result = validateEmailRealtime(email);
  return result.suggestions || [];
}

/**
 * Validate email on input change (debounced validation)
 */
export function createEmailValidator(
  onValidation: (isValid: boolean, message?: string, suggestions?: string[]) => void,
  debounceMs: number = 300
) {
  let timeoutId: NodeJS.Timeout;

  return (email: string) => {
    clearTimeout(timeoutId);

    timeoutId = setTimeout(() => {
      const result = validateEmailRealtime(email);
      const message = result.errors[0]?.message;
      onValidation(result.isValid, message, result.suggestions);
    }, debounceMs);
  };
}

/**
 * Domain validation for domain checker feature
 */
export function validateDomain(domain: string): {
  isValid: boolean;
  error?: string;
  normalizedDomain?: string;
} {
  if (!domain || typeof domain !== 'string') {
    return { isValid: false, error: 'Domain is required' };
  }

  let normalizedDomain = domain.trim().toLowerCase();

  // Remove protocol if present
  normalizedDomain = normalizedDomain.replace(/^https?:\/\//, '');

  // Remove www. if present
  normalizedDomain = normalizedDomain.replace(/^www\./, '');

  // Remove trailing slash
  normalizedDomain = normalizedDomain.replace(/\/$/, '');

  // Basic domain format validation
  const domainRegex =
    /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

  if (!domainRegex.test(normalizedDomain)) {
    return { isValid: false, error: 'Please enter a valid domain name' };
  }

  // Must contain at least one dot
  if (!normalizedDomain.includes('.')) {
    return { isValid: false, error: 'Domain must include an extension (e.g., .com)' };
  }

  // Check TLD
  const tld = normalizedDomain.split('.').pop();
  if (!tld || tld.length < 2) {
    return { isValid: false, error: 'Domain extension must be at least 2 characters' };
  }

  return { isValid: true, normalizedDomain };
}
