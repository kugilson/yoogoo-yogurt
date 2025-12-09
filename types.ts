
export enum ProductCategory {
  SMOOTHIE_FRUIT = 'Fresh Fruit Yogurt Smoothie',
  SMOOTHIE_GRAINS = 'Energy Grains Yogurt Smoothies',
  MILKSHAKE = 'Yogurt Milk Shake',
  TEA = 'Cold Brew Tea',
  YOGURT_BOWL = 'Yogurt Fruit Bowl',
  CROFFLE = 'CROFFLE',
  CUSTOM = 'Custom Creations'
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number | null; // Nullable for Seasonal/TBD pricing
  category: ProductCategory;
  image: string;
  calories?: number;
  isPopular?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  customizations?: string[];
  notes?: string;
  isCustom?: boolean; 
  // Ensure price is treated as number in cart logic (default to 0 if null)
  price: number; 
}

export type MembershipTier = 'Regular' | 'Silver' | 'Gold' | 'Platinum';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  points: number;
  tier: MembershipTier;
  joinDate: string;
  birthday?: string;
  avatar?: string;
  preferences?: {
    marketing: boolean;
    notifications: boolean;
  };
}

export interface PointTransaction {
  id: string;
  date: string;
  type: 'EARN' | 'REDEEM' | 'ADJUSTMENT';
  amount: number;
  description: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  status: 'Pending' | 'Preparing' | 'Completed' | 'Cancelled';
  paymentStatus: PaymentStatus;
  paymentMethod?: PaymentMethod;
  date: string;
  pointsEarned: number;
}

export interface Reward {
  id: string;
  name: string;
  description: string;
  cost: number;
  image?: string;
  type: 'DISCOUNT' | 'FREE_ITEM';
  value?: number; // percentage or fixed amount
}

export enum ViewState {
  HOME = 'HOME',
  MENU = 'MENU',
  CART = 'CART',
  PROFILE = 'PROFILE',
  AUTH = 'AUTH',
  REWARDS = 'REWARDS',
  HISTORY = 'HISTORY',
  ENTERPRISE = 'ENTERPRISE',
  ADMIN = 'ADMIN',
  AI_ASSISTANT = 'AI_ASSISTANT',
  ABOUT = 'ABOUT',
  ORDER_SUCCESS = 'ORDER_SUCCESS',
  CUSTOMIZER = 'CUSTOMIZER',
  PAYMENT = 'PAYMENT' // New View
}

// Customizer Specific Types
export interface Topping {
  id: string;
  name: string;
  price: number;
  type: 'fruit' | 'nut' | 'sauce';
}

export interface YogurtBase {
  id: string;
  name: string;
  description: string;
}

export interface YogurtSize {
  id: string;
  name: string;
  price: number;
  volume: string;
}

export interface CustomizerConfig {
  bases: YogurtBase[];
  sizes: YogurtSize[];
  toppings: Topping[];
}

// Payment Types
export enum PaymentMethod {
  TNG = 'Touch \'n Go eWallet',
  GRABPAY = 'GrabPay',
  BOOST = 'Boost',
  FPX = 'FPX Online Banking',
  CARD = 'Credit / Debit Card'
}

export enum PaymentStatus {
  PENDING = 'Pending',
  PAID = 'Paid',
  FAILED = 'Failed',
  TIMEOUT = 'Timeout'
}
