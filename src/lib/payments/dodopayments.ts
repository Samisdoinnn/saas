/**
 * Dodopayments Integration
 * Handles subscription management and payments
 */

export interface DodoSubscription {
  id: string;
  customerId: string;
  planId: string;
  status: 'active' | 'cancelled' | 'expired' | 'past_due';
  currentPeriodStart: number;
  currentPeriodEnd: number;
  cancelAtPeriodEnd: boolean;
}

export interface DodoPaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: string;
  clientSecret: string;
}

export class DodopaymentsClient {
  private apiKey: string;
  private baseUrl = 'https://api.dodopayments.com/v1';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  /**
   * Create a new customer
   */
  async createCustomer(email: string, name?: string): Promise<any> {
    return this.request('/customers', 'POST', {
      email,
      name,
    });
  }

  /**
   * Create a subscription
   */
  async createSubscription(
    customerId: string,
    planId: string
  ): Promise<DodoSubscription> {
    return this.request('/subscriptions', 'POST', {
      customer_id: customerId,
      plan_id: planId,
    });
  }

  /**
   * Get subscription details
   */
  async getSubscription(subscriptionId: string): Promise<DodoSubscription> {
    return this.request(`/subscriptions/${subscriptionId}`, 'GET');
  }

  /**
   * Cancel a subscription
   */
  async cancelSubscription(
    subscriptionId: string,
    cancelAtPeriodEnd: boolean = true
  ): Promise<DodoSubscription> {
    return this.request(`/subscriptions/${subscriptionId}/cancel`, 'POST', {
      cancel_at_period_end: cancelAtPeriodEnd,
    });
  }

  /**
   * Create a payment intent
   */
  async createPaymentIntent(
    amount: number,
    currency: string = 'usd',
    customerId?: string
  ): Promise<DodoPaymentIntent> {
    return this.request('/payment_intents', 'POST', {
      amount,
      currency,
      customer_id: customerId,
    });
  }

  /**
   * List customer subscriptions
   */
  async listCustomerSubscriptions(customerId: string): Promise<DodoSubscription[]> {
    return this.request(`/customers/${customerId}/subscriptions`, 'GET');
  }

  /**
   * Make HTTP request to Dodopayments API
   */
  private async request(
    endpoint: string,
    method: string,
    body?: any
  ): Promise<any> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const options: RequestInit = {
      method,
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
    };

    if (body && (method === 'POST' || method === 'PUT')) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(url, options);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Dodopayments API Error: ${error.message || response.statusText}`);
    }

    return response.json();
  }
}

/**
 * Subscription plans
 */
export const SUBSCRIPTION_PLANS = {
  FREE: {
    id: 'free',
    name: 'Free',
    price: 0,
    features: [
      '1,000 events/month',
      'Basic analytics',
      '7-day data retention',
      'Email support',
    ],
  },
  STARTER: {
    id: 'starter',
    name: 'Starter',
    price: 29,
    priceId: 'price_starter_monthly', // Replace with actual Dodopayments price ID
    features: [
      '10,000 events/month',
      'Advanced analytics',
      '30-day data retention',
      'Purchase intent predictions',
      'Email support',
    ],
  },
  PROFESSIONAL: {
    id: 'professional',
    name: 'Professional',
    price: 99,
    priceId: 'price_professional_monthly', // Replace with actual Dodopayments price ID
    features: [
      '100,000 events/month',
      'Advanced analytics',
      '90-day data retention',
      'Purchase intent predictions',
      'Automated interventions',
      'Priority support',
      'Custom integrations',
    ],
  },
  ENTERPRISE: {
    id: 'enterprise',
    name: 'Enterprise',
    price: 299,
    priceId: 'price_enterprise_monthly', // Replace with actual Dodopayments price ID
    features: [
      'Unlimited events',
      'Advanced analytics',
      'Unlimited data retention',
      'Purchase intent predictions',
      'Automated interventions',
      '24/7 support',
      'Custom integrations',
      'Dedicated account manager',
      'SLA guarantee',
    ],
  },
};

/**
 * Get Dodopayments client instance
 */
export function getDodopaymentsClient(): DodopaymentsClient {
  const apiKey = process.env.DODOPAYMENTS_API_KEY;
  
  if (!apiKey) {
    throw new Error('DODOPAYMENTS_API_KEY environment variable is not set');
  }

  return new DodopaymentsClient(apiKey);
}
