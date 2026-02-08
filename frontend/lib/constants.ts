// API Constants
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

// Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'todo_app_auth_token',
  USER_DATA: 'todo_app_user',
};

// Validation Constants
export const VALIDATION_RULES = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PASSWORD_MIN_LENGTH: 6,
  TITLE_MAX_LENGTH: 255,
  DESCRIPTION_MAX_LENGTH: 1000,
};

// UI Constants
export const UI_CONSTANTS = {
  DEBOUNCE_DELAY: 300,
  PAGE_SIZE: 10,
  TOAST_DURATION: 3000,
};

// Error Messages
export const ERROR_MESSAGES = {
  REQUIRED_FIELD: 'This field is required',
  INVALID_EMAIL: 'Please enter a valid email address',
  WEAK_PASSWORD: `Password must be at least ${VALIDATION_RULES.PASSWORD_MIN_LENGTH} characters`,
  TITLE_TOO_LONG: `Title must be ${VALIDATION_RULES.TITLE_MAX_LENGTH} characters or less`,
  DESCRIPTION_TOO_LONG: `Description must be ${VALIDATION_RULES.DESCRIPTION_MAX_LENGTH} characters or less`,
};

// Status Codes
export enum STATUS_CODES {
  SUCCESS = 200,
  CREATED = 201,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  SERVER_ERROR = 500,
}