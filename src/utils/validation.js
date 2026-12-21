export const REGEX_RULES = {
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
    message: 'Please enter a valid email address (e.g. alex@example.com).',
  },
  password: {
    pattern: /^(?=.*[A-Za-z])(?=.*\d).{6,}$/,
    message: 'Password must be at least 6 characters and include 1 letter and 1 number.',
  },
  fullName: {
    pattern: /^[A-Za-z][A-Za-z\s.'-]{1,49}$/,
    message: 'Enter a valid full name (letters and spaces only, min 2 characters).',
  },
  subject: {
    pattern: /^.{3,80}$/,
    message: 'Subject must be between 3 and 80 characters.',
  },
  message: {
    pattern: /^[\s\S]{10,1000}$/,
    message: 'Please enter at least 10 characters so our team can help.',
  },
  address: {
    pattern: /^[A-Za-z0-9\s,.'#-]{5,120}$/,
    message: 'Enter a valid street address (at least 5 characters).',
  },
  city: {
    pattern: /^[A-Za-z\s.'-]{2,50}$/,
    message: 'Enter a valid city name (letters only).',
  },
  postalCode: {
    pattern: /^[A-Za-z0-9][A-Za-z0-9\s-]{3,9}$/,
    message: 'Enter a valid ZIP / postal code (4–10 letters or digits).',
  },
  cardDetails: {
    pattern: /^(?:\d{4}[\s-]?){3}\d{4}$/,
    message: 'Enter a 16-digit card number (e.g. 4242 4242 4242 4242).',
  },
};

/**
 * Validate a single form field against REGEX_RULES or confirmPassword matching.
 * Returns an empty string when valid, or a user-facing error message.
 */
export function validateFormField(name, rawValue, allValues = {}) {
  const value = String(rawValue ?? '').trim();

  if (name === 'confirmPassword') {
    const passwordValue = String(allValues.password ?? '').trim();
    if (value === '') return 'Please confirm your password.';
    if (value !== passwordValue) return 'Passwords do not match.';
    return '';
  }

  const rule = REGEX_RULES[name];
  if (!rule) return '';
  if (value === '') return 'This field is required.';
  if (!rule.pattern.test(value)) return rule.message;
  return '';
}

/**
 * Format raw input into groups of 4 digits up to 16 digits for card numbers.
 */
export function formatCardNumber(rawValue) {
  const digitsOnly = String(rawValue ?? '').replace(/\D/g, '').slice(0, 16);
  return digitsOnly.replace(/(\d{4})(?=\d)/g, '$1 ');
}
