import {
  UserSession,
  PurchaseIntentPrediction,
  IntentFactor,
  RecommendedAction,
  ActionType,
  EventType,
} from '@/types/analytics';
import { INTENT_SCORING, INTENT_THRESHOLDS } from '@/lib/constants';

/**
 * ML-based Purchase Intent Prediction Engine
 * Analyzes user behavior patterns to predict purchase likelihood
 */
export class PurchaseIntentEngine {
  /**
   * Calculate purchase intent score based on user session data
   */
  static calculateIntentScore(session: UserSession): PurchaseIntentPrediction {
    const factors: IntentFactor[] = [];
    let totalScore = 0;

    // Factor 1: Product View Depth
    const productViews = session.events.filter(
      (e) => e.eventType === EventType.PRODUCT_VIEW
    ).length;
    const productViewScore = Math.min(
      productViews * INTENT_SCORING.PRODUCT_VIEW_POINTS_PER_VIEW,
      INTENT_SCORING.PRODUCT_VIEW_MAX_POINTS
    );
    factors.push({
      name: 'Product View Depth',
      weight: 0.2,
      value: productViewScore,
      impact: productViewScore > 10 ? 'positive' : 'neutral',
    });
    totalScore += productViewScore;

    // Factor 2: Cart Activity
    const addToCartEvents = session.events.filter(
      (e) => e.eventType === EventType.ADD_TO_CART
    ).length;
    const cartScore = Math.min(
      addToCartEvents * INTENT_SCORING.CART_POINTS_PER_ACTION,
      INTENT_SCORING.CART_MAX_POINTS
    );
    factors.push({
      name: 'Cart Activity',
      weight: 0.25,
      value: cartScore,
      impact: cartScore > 12 ? 'positive' : 'neutral',
    });
    totalScore += cartScore;

    // Factor 3: Time on Site
    const sessionDuration = session.lastActivityTime - session.startTime;
    const minutesOnSite = sessionDuration / (1000 * 60);
    const timeScore = Math.min(
      minutesOnSite * INTENT_SCORING.TIME_POINTS_PER_MINUTE,
      INTENT_SCORING.TIME_MAX_POINTS
    );
    factors.push({
      name: 'Time on Site',
      weight: 0.15,
      value: timeScore,
      impact: timeScore > 7 ? 'positive' : 'neutral',
    });
    totalScore += timeScore;

    // Factor 4: Checkout Initiation
    const checkoutStarted = session.events.some(
      (e) => e.eventType === EventType.CHECKOUT_START
    );
    const checkoutScore = checkoutStarted ? INTENT_SCORING.CHECKOUT_POINTS : 0;
    factors.push({
      name: 'Checkout Initiation',
      weight: 0.3,
      value: checkoutScore,
      impact: checkoutStarted ? 'positive' : 'negative',
    });
    totalScore += checkoutScore;

    // Factor 5: Search Activity
    const searchEvents = session.events.filter(
      (e) => e.eventType === EventType.SEARCH
    ).length;
    const searchScore = Math.min(
      searchEvents * INTENT_SCORING.SEARCH_POINTS_PER_QUERY,
      INTENT_SCORING.SEARCH_MAX_POINTS
    );
    factors.push({
      name: 'Search Activity',
      weight: 0.1,
      value: searchScore,
      impact: searchScore > 5 ? 'positive' : 'neutral',
    });
    totalScore += searchScore;

    // Normalize score to 0-100
    const normalizedScore = Math.min(totalScore, 100);

    // Calculate confidence based on data points
    const totalEvents = session.events.length;
    const confidence = Math.min(
      totalEvents / INTENT_SCORING.CONFIDENCE_EVENTS_THRESHOLD,
      1
    );

    // Generate recommended actions
    const recommendedActions = this.generateRecommendedActions(
      normalizedScore,
      session,
      factors
    );

    return {
      userId: session.userId,
      sessionId: session.id,
      score: normalizedScore,
      confidence,
      factors,
      recommendedActions,
      timestamp: Date.now(),
    };
  }

  /**
   * Generate personalized recommended actions based on intent score
   */
  private static generateRecommendedActions(
    score: number,
    session: UserSession,
    factors: IntentFactor[]
  ): RecommendedAction[] {
    const actions: RecommendedAction[] = [];

    // High Intent: Aggressive conversion tactics
    if (score >= INTENT_THRESHOLDS.HIGH) {
      const checkoutFactor = factors.find((f) => f.name === 'Checkout Initiation');
      const hasCheckout = checkoutFactor ? checkoutFactor.value > 0 : false;
      
      if (hasCheckout) {
        actions.push({
          type: ActionType.SHOW_DISCOUNT,
          priority: 'high',
          message: 'Complete your purchase now and save 10%!',
          discountPercentage: 10,
          timing: 'immediate',
        });
      } else {
        actions.push({
          type: ActionType.SHOW_POPUP,
          priority: 'high',
          message: 'Limited time offer: Free shipping on orders over $50!',
          timing: 'immediate',
        });
      }

      actions.push({
        type: ActionType.LIVE_CHAT,
        priority: 'medium',
        message: 'Need help deciding? Chat with our experts!',
        timing: 'delayed',
      });
    }

    // Medium Intent: Nurture and engage
    else if (score >= INTENT_THRESHOLDS.MEDIUM) {
      const cartActivity = factors.find((f) => f.name === 'Cart Activity')?.value || 0;
      
      if (cartActivity > 0) {
        actions.push({
          type: ActionType.RECOMMEND_PRODUCTS,
          priority: 'high',
          message: 'Customers who bought this also loved...',
          timing: 'immediate',
        });
      }

      actions.push({
        type: ActionType.EXIT_INTENT,
        priority: 'medium',
        message: 'Wait! Get 5% off your first order',
        discountPercentage: 5,
        timing: 'delayed',
      });
    }

    // Low Intent (0-39): Build interest
    else {
      actions.push({
        type: ActionType.RECOMMEND_PRODUCTS,
        priority: 'low',
        message: 'Discover our bestsellers',
        timing: 'delayed',
      });

      actions.push({
        type: ActionType.SEND_EMAIL,
        priority: 'low',
        message: 'Follow-up email with personalized recommendations',
        timing: 'delayed',
      });
    }

    return actions;
  }

  /**
   * Predict cart abandonment risk
   */
  static predictAbandonmentRisk(session: UserSession): number {
    const hasCart = session.events.some(
      (e) => e.eventType === EventType.ADD_TO_CART
    );
    
    if (!hasCart) return 0;

    const lastActivity = Date.now() - session.lastActivityTime;
    const minutesSinceActivity = lastActivity / (1000 * 60);

    // Risk increases with time since last activity
    if (minutesSinceActivity > 10) return 90;
    if (minutesSinceActivity > 5) return 60;
    if (minutesSinceActivity > 2) return 30;
    
    return 10;
  }

  /**
   * Calculate predicted customer lifetime value
   */
  static predictLifetimeValue(session: UserSession): number {
    const cartEvents = session.events.filter(
      (e) => e.eventType === EventType.ADD_TO_CART
    );
    
    let totalValue = 0;
    cartEvents.forEach((event) => {
      const price = event.metadata.productPrice || 0;
      const quantity = event.metadata.quantity || 1;
      totalValue += price * quantity;
    });

    // Apply multiplier based on engagement
    const engagementMultiplier = session.events.length / 10;
    return totalValue * Math.max(engagementMultiplier, 1);
  }
}
