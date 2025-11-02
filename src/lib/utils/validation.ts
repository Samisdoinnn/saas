/**
 * Input Validation Utilities
 * Validate user inputs and data
 */

import { EventType, EventMetadata } from '@/types/analytics';
import { ValidationError } from './errorHandler';

/**
 * Validate email format
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate event data
 */
export function validateEventData(
  eventType: EventType,
  metadata: EventMetadata
): void {
  // Validate event type
  if (!Object.values(EventType).includes(eventType)) {
    throw new ValidationError(`Invalid event type: ${eventType}`);
  }

  // Validate metadata based on event type
  switch (eventType) {
    case EventType.PRODUCT_VIEW:
    case EventType.ADD_TO_CART:
      if (!metadata.productId || !metadata.productName) {
        throw new ValidationError(
          'Product events require productId and productName'
        );
      }
      if (typeof metadata.productPrice !== 'number' || metadata.productPrice < 0) {
        throw new ValidationError('Invalid product price');
      }
      break;

    case EventType.CHECKOUT_START:
      if (typeof metadata.cartValue !== 'number' || metadata.cartValue < 0) {
        throw new ValidationError('Invalid cart value');
      }
      break;

    case EventType.PURCHASE:
      if (!metadata.orderId) {
        throw new ValidationError('Purchase events require orderId');
      }
      if (typeof metadata.totalValue !== 'number' || metadata.totalValue < 0) {
        throw new ValidationError('Invalid total value');
      }
      break;

    case EventType.SEARCH:
      if (!metadata.searchQuery || typeof metadata.searchQuery !== 'string') {
        throw new ValidationError('Search events require searchQuery');
      }
      break;
  }
}

/**
 * Validate user ID
 */
export function validateUserId(userId: string): void {
  if (!userId || typeof userId !== 'string' || userId.trim().length === 0) {
    throw new ValidationError('Invalid user ID');
  }
}

/**
 * Validate session ID
 */
export function validateSessionId(sessionId: string): void {
  if (!sessionId || typeof sessionId !== 'string' || sessionId.trim().length === 0) {
    throw new ValidationError('Invalid session ID');
  }
}

/**
 * Sanitize string input
 */
export function sanitizeString(input: string, maxLength: number = 255): string {
  if (typeof input !== 'string') {
    return '';
  }
  return input.trim().slice(0, maxLength);
}

/**
 * Validate time range
 */
export function validateTimeRange(timeRange: string): boolean {
  const validRanges = ['1d', '7d', '30d', '90d'];
  return validRanges.includes(timeRange);
}

/**
 * Validate pagination parameters
 */
export function validatePagination(page: number, limit: number): void {
  if (!Number.isInteger(page) || page < 1) {
    throw new ValidationError('Invalid page number');
  }
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
    throw new ValidationError('Invalid limit (must be between 1 and 100)');
  }
}
