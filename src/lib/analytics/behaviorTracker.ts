import { UserBehaviorEvent, EventType, EventMetadata } from '@/types/analytics';
import { ANALYTICS_CONFIG, API_ROUTES, ERROR_MESSAGES } from '@/lib/constants';

/**
 * Generate a UUID v4
 */
function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

/**
 * Client-side behavior tracking utility
 */
export class BehaviorTracker {
  private static sessionId: string | null = null;
  private static userId: string | null = null;
  private static eventQueue: UserBehaviorEvent[] = [];
  private static flushInterval: ReturnType<typeof setInterval> | null = null;

  /**
   * Initialize the tracker with user and session info
   */
  static initialize(userId: string) {
    this.userId = userId;
    this.sessionId = this.getOrCreateSessionId();
    this.startAutoFlush();
  }

  /**
   * Get or create a session ID
   */
  private static getOrCreateSessionId(): string {
    if (typeof window === 'undefined') return generateUUID();
    
    let sessionId = sessionStorage.getItem(ANALYTICS_CONFIG.SESSION_STORAGE_KEY);
    if (!sessionId) {
      sessionId = generateUUID();
      sessionStorage.setItem(ANALYTICS_CONFIG.SESSION_STORAGE_KEY, sessionId);
    }
    return sessionId;
  }

  /**
   * Track a behavior event
   */
  static track(eventType: EventType, metadata: EventMetadata = {}) {
    if (!this.userId || !this.sessionId) {
      console.warn(ERROR_MESSAGES.TRACKER_NOT_INITIALIZED);
      return;
    }

    const event: UserBehaviorEvent = {
      id: generateUUID(),
      userId: this.userId,
      sessionId: this.sessionId,
      eventType,
      timestamp: Date.now(),
      pageUrl: typeof window !== 'undefined' ? window.location.href : '',
      referrer: typeof window !== 'undefined' ? document.referrer : undefined,
      metadata,
    };

    this.eventQueue.push(event);

    // Flush immediately for critical events
    if (this.isCriticalEvent(eventType)) {
      this.flush();
    }
  }

  /**
   * Check if event is critical and should be flushed immediately
   */
  private static isCriticalEvent(eventType: EventType): boolean {
    return [
      EventType.ADD_TO_CART,
      EventType.CHECKOUT_START,
      EventType.PURCHASE,
    ].includes(eventType);
  }

  /**
   * Flush events to the server
   */
  static async flush() {
    if (this.eventQueue.length === 0) return;

    const eventsToSend = [...this.eventQueue];
    this.eventQueue = [];

    try {
      const response = await fetch(API_ROUTES.ANALYTICS_TRACK, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ events: eventsToSend }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error('Failed to send analytics events:', error);
      // Re-add events to queue on failure
      this.eventQueue.unshift(...eventsToSend);
    }
  }

  /**
   * Start auto-flush interval
   */
  private static startAutoFlush() {
    if (this.flushInterval) return;
    
    // Flush periodically
    this.flushInterval = setInterval(() => {
      this.flush();
    }, ANALYTICS_CONFIG.FLUSH_INTERVAL_MS);

    // Flush on page unload
    if (typeof window !== 'undefined') {
      window.addEventListener('beforeunload', () => {
        this.flush();
      });
    }
  }

  /**
   * Track page view
   */
  static trackPageView() {
    this.track(EventType.PAGE_VIEW);
  }

  /**
   * Track product view
   */
  static trackProductView(productId: string, productName: string, price: number) {
    this.track(EventType.PRODUCT_VIEW, {
      productId,
      productName,
      productPrice: price,
    });
  }

  /**
   * Track add to cart
   */
  static trackAddToCart(
    productId: string,
    productName: string,
    price: number,
    quantity: number = 1
  ) {
    this.track(EventType.ADD_TO_CART, {
      productId,
      productName,
      productPrice: price,
      quantity,
    });
  }

  /**
   * Track checkout start
   */
  static trackCheckoutStart(cartValue: number) {
    this.track(EventType.CHECKOUT_START, {
      cartValue,
    });
  }

  /**
   * Track purchase
   */
  static trackPurchase(orderId: string, totalValue: number, items: any[]) {
    this.track(EventType.PURCHASE, {
      orderId,
      totalValue,
      items,
    });
  }

  /**
   * Track search
   */
  static trackSearch(query: string) {
    this.track(EventType.SEARCH, {
      searchQuery: query,
    });
  }

  /**
   * Track scroll depth
   */
  static trackScrollDepth(percentage: number) {
    this.track(EventType.SCROLL_DEPTH, {
      scrollPercentage: percentage,
    });
  }

  /**
   * Cleanup
   */
  static destroy() {
    if (this.flushInterval) {
      clearInterval(this.flushInterval);
      this.flushInterval = null;
    }
    this.flush();
  }
}
