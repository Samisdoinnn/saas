/**
 * Application Constants
 * Centralized configuration values
 */

// Analytics Configuration
export const ANALYTICS_CONFIG = {
  FLUSH_INTERVAL_MS: 10000, // 10 seconds
  SESSION_STORAGE_KEY: 'analytics_session_id',
  MAX_EVENTS_PER_BATCH: 100,
  REALTIME_WINDOW_MS: 5 * 60 * 1000, // 5 minutes
} as const;

// Purchase Intent Thresholds
export const INTENT_THRESHOLDS = {
  HIGH: 70,
  MEDIUM: 40,
  LOW: 0,
} as const;

// Purchase Intent Weights
export const INTENT_WEIGHTS = {
  PRODUCT_VIEW_DEPTH: 0.2,
  CART_ACTIVITY: 0.25,
  TIME_ON_SITE: 0.15,
  CHECKOUT_INITIATION: 0.3,
  SEARCH_ACTIVITY: 0.1,
} as const;

// Purchase Intent Scoring
export const INTENT_SCORING = {
  PRODUCT_VIEW_POINTS_PER_VIEW: 4,
  PRODUCT_VIEW_MAX_POINTS: 20,
  CART_POINTS_PER_ACTION: 12.5,
  CART_MAX_POINTS: 25,
  TIME_POINTS_PER_MINUTE: 2,
  TIME_MAX_POINTS: 15,
  CHECKOUT_POINTS: 30,
  SEARCH_POINTS_PER_QUERY: 5,
  SEARCH_MAX_POINTS: 10,
  CONFIDENCE_EVENTS_THRESHOLD: 20,
} as const;

// Time Ranges
export const TIME_RANGES = {
  '1d': 24 * 60 * 60 * 1000,
  '7d': 7 * 24 * 60 * 60 * 1000,
  '30d': 30 * 24 * 60 * 60 * 1000,
  '90d': 90 * 24 * 60 * 60 * 1000,
} as const;

// API Routes
export const API_ROUTES = {
  ANALYTICS_TRACK: '/api/analytics/track',
  ANALYTICS_DASHBOARD: '/api/analytics/dashboard',
  AUTH_LOGIN: '/api/auth/login',
  PAYMENTS_CREATE_SUBSCRIPTION: '/api/payments/create-subscription',
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  TRACKER_NOT_INITIALIZED: 'BehaviorTracker not initialized. Call initialize() first.',
  UNAUTHORIZED: 'Unauthorized access',
  INVALID_TOKEN: 'Invalid authentication token',
  MISSING_REQUIRED_FIELD: 'Missing required field',
  FAILED_TO_FETCH: 'Failed to fetch data',
  NETWORK_ERROR: 'Network error occurred',
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  EVENTS_TRACKED: 'Events tracked successfully',
  SUBSCRIPTION_CREATED: 'Subscription created successfully',
  LOGIN_SUCCESS: 'Login successful',
} as const;
