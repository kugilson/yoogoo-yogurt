import { UserProfile, MembershipTier, PointTransaction, Order, PaymentStatus } from '../types';
import { TIER_CONFIG } from '../constants';

// Simulated latency
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const calculateTier = (points: number): MembershipTier => {
  if (points >= TIER_CONFIG.Platinum.minPoints) return 'Platinum';
  if (points >= TIER_CONFIG.Gold.minPoints) return 'Gold';
  if (points >= TIER_CONFIG.Silver.minPoints) return 'Silver';
  return 'Regular';
};

// Mock Database
let CURRENT_USER: UserProfile = {
  id: 'u_123',
  name: 'Sarah Lee',
  email: 'sarah@example.com',
  points: 1250,
  tier: 'Silver',
  joinDate: '2023-08-15',
  preferences: {
    marketing: true,
    notifications: true
  }
};

const MOCK_TRANSACTIONS: PointTransaction[] = [
  { id: 'tx_1', date: '2023-10-01', type: 'EARN', amount: 50, description: 'Order #8821' },
  { id: 'tx_2', date: '2023-09-28', type: 'REDEEM', amount: -200, description: 'Free Topping Reward' },
  { id: 'tx_3', date: '2023-09-15', type: 'EARN', amount: 150, description: 'Order #8805' },
];

const MOCK_ORDERS: Order[] = [
  {
    id: '#8821',
    date: '2023-10-01',
    status: 'Completed',
    subtotal: 35.00,
    discount: 1.75,
    total: 33.25,
    pointsEarned: 50,
    items: [],
    paymentStatus: PaymentStatus.PAID
  },
  {
    id: '#8805',
    date: '2023-09-15',
    status: 'Completed',
    subtotal: 100.00,
    discount: 5.00,
    total: 95.00,
    pointsEarned: 150,
    items: [],
    paymentStatus: PaymentStatus.PAID
  }
];

export const memberService = {
  login: async (email: string): Promise<UserProfile> => {
    await delay(800);
    // Simulate finding user
    return { ...CURRENT_USER, email };
  },

  register: async (data: Partial<UserProfile>): Promise<UserProfile> => {
    await delay(1000);
    const newUser: UserProfile = {
      id: `u_${Date.now()}`,
      name: data.name || 'New Member',
      email: data.email || '',
      points: 0,
      tier: 'Regular',
      joinDate: new Date().toISOString().split('T')[0],
      preferences: { marketing: true, notifications: true }
    };
    CURRENT_USER = newUser;
    return newUser;
  },

  getProfile: async (): Promise<UserProfile> => {
    await delay(300);
    return CURRENT_USER;
  },

  updateProfile: async (data: Partial<UserProfile>): Promise<UserProfile> => {
    await delay(500);
    CURRENT_USER = { ...CURRENT_USER, ...data };
    return CURRENT_USER;
  },

  getPointsHistory: async (): Promise<PointTransaction[]> => {
    await delay(400);
    return MOCK_TRANSACTIONS;
  },

  getOrders: async (): Promise<Order[]> => {
    await delay(400);
    return MOCK_ORDERS;
  },

  redeemReward: async (cost: number, description: string): Promise<boolean> => {
    await delay(600);
    if (CURRENT_USER.points >= cost) {
      CURRENT_USER.points -= cost;
      MOCK_TRANSACTIONS.unshift({
        id: `tx_${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        type: 'REDEEM',
        amount: -cost,
        description
      });
      return true;
    }
    return false;
  }
};