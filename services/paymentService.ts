import { PaymentMethod, PaymentStatus } from '../types';
import { offlineService } from './offlineService';

// Mock API Latency
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

interface PaymentIntent {
  id: string;
  clientSecret: string;
  amount: number;
  status: 'requires_payment_method' | 'succeeded';
}

export const paymentService = {
  /**
   * 1. Create Payment Intent (Simulates POST /api/payment/create-intent)
   */
  createPaymentIntent: async (amount: number, method: PaymentMethod): Promise<PaymentIntent> => {
    // Check Connectivity
    if (!navigator.onLine) {
       throw new Error("OFFLINE_MODE");
    }

    // In a real app, this calls your Node.js backend
    await delay(1500);
    
    // Simulate fraud check (random failure)
    const fraudCheckPassed = Math.random() > 0.05; // 5% chance of flag
    if (!fraudCheckPassed) {
      throw new Error("Transaction flagged for security review. Please try another method.");
    }

    return {
      id: `pi_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      clientSecret: 'secret_mock_key',
      amount: amount,
      status: 'requires_payment_method'
    };
  },

  /**
   * 2. Confirm Payment (Simulates Stripe SDK confirmation)
   */
  confirmPayment: async (intentId: string, method: PaymentMethod): Promise<PaymentStatus> => {
     if (!navigator.onLine) {
       throw new Error("OFFLINE_MODE");
    }
    
    await delay(2000); // Simulate processing time with Bank/E-wallet

    // Logic to simulate success/fail based on environment or random
    const isSuccess = true; 

    if (isSuccess) {
      return PaymentStatus.PAID;
    } else {
      throw new Error("Payment rejected by issuer.");
    }
  },

  /**
   * 3. Send Notification (Simulates POST /api/notifications/send)
   */
  sendConfirmation: async (orderId: string, method: PaymentMethod) => {
    console.log(`Sending WhatsApp confirmation for Order ${orderId} via ${method}`);
    // API call to Twilio or WhatsApp Business API would go here
  }
};