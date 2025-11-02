// User Types
export interface User {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  role: 'customer' | 'admin' | 'seller';
  createdAt: Date;
  updatedAt: Date;
}

// Product Types
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'men' | 'women' | 'accessories' | 'sale';
  images: string[];
  sizes: ProductSize[];
  colors: ProductColor[];
  inventory: number;
  sku: string;
  tags: string[];
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
  specifications?: string;
  careInstructions?: string;
  sizeChart?: string;
}

export interface ProductSize {
  size: string;
  available: boolean;
  inventory: number;
}

export interface ProductColor {
  name: string;
  hex: string;
  available: boolean;
}

// Cart Types
export interface CartItem {
  productId: string;
  product: Product;
  quantity: number;
  size: string;
  color: string;
  addedAt: Date;
}

export interface Cart {
  userId: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  updatedAt: Date;
}

// Order Types
export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  userEmail: string;
  items: OrderItem[];
  shippingAddress: Address;
  billingAddress?: Address;
  paymentMethod: PaymentMethod;
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  status: OrderStatus;
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  trackingNumber?: string;
  createdAt: Date;
  updatedAt: Date;
  statusHistory: OrderStatusUpdate[];
}

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  quantity: number;
  size: string;
  color: string;
  price: number;
  total: number;
}

export interface OrderStatusUpdate {
  status: OrderStatus;
  timestamp: Date;
  note?: string;
}

// Address Types
export interface Address {
  fullName: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
}

// Payment Types
export type PaymentMethodType = 'card' | 'upi' | 'paypal';

export interface PaymentMethod {
  type: PaymentMethodType;
  last4?: string;
  brand?: string;
}

// Filter Types
export interface ProductFilters {
  category?: string;
  priceRange?: [number, number];
  sizes?: string[];
  colors?: string[];
  search?: string;
  sortBy?: 'price-low' | 'price-high' | 'newest' | 'popular';
}

// Analytics Types
export interface AnalyticsEvent {
  userId?: string;
  sessionId: string;
  eventType: 'page_view' | 'product_view' | 'add_to_cart' | 'remove_from_cart' | 'checkout_start' | 'purchase';
  productId?: string;
  category?: string;
  value?: number;
  timestamp: Date;
  metadata?: Record<string, any>;
}

// Admin Dashboard Types
export interface DashboardStats {
  totalRevenue: number;
  ordersByStatus: Record<OrderStatus, number>;
  topSellingProducts: Array<{
    productId: string;
    productName: string;
    unitsSold: number;
    revenue: number;
  }>;
  customerAcquisition: {
    total: number;
    thisWeek: number;
    thisMonth: number;
  };
}
