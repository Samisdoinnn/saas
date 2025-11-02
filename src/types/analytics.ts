export interface UserBehaviorEvent {
  id: string;
  userId: string;
  sessionId: string;
  eventType: EventType;
  timestamp: number;
  pageUrl: string;
  referrer?: string;
  metadata: EventMetadata;
}

export enum EventType {
  PAGE_VIEW = 'page_view',
  PRODUCT_VIEW = 'product_view',
  ADD_TO_CART = 'add_to_cart',
  REMOVE_FROM_CART = 'remove_from_cart',
  CHECKOUT_START = 'checkout_start',
  PURCHASE = 'purchase',
  SEARCH = 'search',
  FILTER_APPLIED = 'filter_applied',
  WISHLIST_ADD = 'wishlist_add',
  SCROLL_DEPTH = 'scroll_depth',
  TIME_ON_PAGE = 'time_on_page',
  CLICK = 'click',
  FORM_INTERACTION = 'form_interaction',
}

export interface EventMetadata {
  productId?: string;
  productName?: string;
  productPrice?: number;
  category?: string;
  quantity?: number;
  searchQuery?: string;
  scrollPercentage?: number;
  timeSpent?: number;
  elementId?: string;
  cartValue?: number;
  [key: string]: any;
}

export interface UserSession {
  id: string;
  userId: string;
  startTime: number;
  lastActivityTime: number;
  deviceType: string;
  browser: string;
  location?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  events: UserBehaviorEvent[];
  purchaseIntent?: number; // 0-100 score
  predictedValue?: number;
}

export interface PurchaseIntentPrediction {
  userId: string;
  sessionId: string;
  score: number; // 0-100
  confidence: number; // 0-1
  factors: IntentFactor[];
  recommendedActions: RecommendedAction[];
  timestamp: number;
}

export interface IntentFactor {
  name: string;
  weight: number;
  value: number;
  impact: 'positive' | 'negative' | 'neutral';
}

export interface RecommendedAction {
  type: ActionType;
  priority: 'high' | 'medium' | 'low';
  message: string;
  discountPercentage?: number;
  productIds?: string[];
  timing: 'immediate' | 'delayed';
}

export enum ActionType {
  SHOW_DISCOUNT = 'show_discount',
  RECOMMEND_PRODUCTS = 'recommend_products',
  SEND_EMAIL = 'send_email',
  SHOW_POPUP = 'show_popup',
  LIVE_CHAT = 'live_chat',
  EXIT_INTENT = 'exit_intent',
}

export interface AnalyticsDashboard {
  totalSessions: number;
  totalUsers: number;
  conversionRate: number;
  averageOrderValue: number;
  topProducts: ProductAnalytics[];
  realtimeUsers: number;
  intentDistribution: IntentDistribution;
  timeSeriesData: TimeSeriesData[];
}

export interface ProductAnalytics {
  productId: string;
  productName: string;
  views: number;
  addToCarts: number;
  purchases: number;
  conversionRate: number;
  revenue: number;
}

export interface IntentDistribution {
  high: number; // 70-100
  medium: number; // 40-69
  low: number; // 0-39
}

export interface TimeSeriesData {
  timestamp: number;
  sessions: number;
  conversions: number;
  revenue: number;
}

export interface User {
  id: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  createdAt: number;
  subscription?: Subscription;
}

export interface Subscription {
  id: string;
  userId: string;
  plan: 'free' | 'starter' | 'professional' | 'enterprise';
  status: 'active' | 'cancelled' | 'expired';
  startDate: number;
  endDate?: number;
  dodopaymentId?: string;
}
