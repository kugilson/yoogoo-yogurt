import React, { useState, useEffect } from 'react';
import { ArrowLeft, CreditCard, Smartphone, Globe, Lock, Clock, AlertTriangle } from 'lucide-react';
import { CartItem, ViewState, PaymentMethod, PaymentStatus } from '../types';
import { paymentService } from '../services/paymentService';
import { offlineService } from '../services/offlineService';
import { formatCurrency } from '../utils/localization';

interface PaymentProps {
  items: CartItem[];
  total: number;
  onPaymentComplete: (method: PaymentMethod) => void;
  onBack: () => void;
}

const Payment: React.FC<PaymentProps> = ({ items, total, onPaymentComplete, onBack }) => {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>(PaymentMethod.TNG);
  const [status, setStatus] = useState<PaymentStatus>(PaymentStatus.PENDING);
  const [error, setError] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(900); // 15 minutes in seconds

  // Timer Logic
  useEffect(() => {
    if (timeLeft <= 0) {
      setStatus(PaymentStatus.TIMEOUT);
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handlePay = async () => {
    setError(null);
    setStatus(PaymentStatus.PENDING); 
    
    try {
      // 1. Create Intent
      await paymentService.createPaymentIntent(total, selectedMethod);
      
      // 2. Confirm Payment
      await paymentService.confirmPayment('mock_intent_id', selectedMethod);
      
      // 3. Success
      setStatus(PaymentStatus.PAID);
      onPaymentComplete(selectedMethod);
      
    } catch (err: any) {
      if (err.message === "OFFLINE_MODE") {
         // Queue offline
         offlineService.queueOrder(items, total, selectedMethod);
         alert("You are offline. Your order has been saved and will be sent when you are back online.");
         onPaymentComplete(selectedMethod); // Move to success screen anyway
      } else {
        setStatus(PaymentStatus.FAILED);
        setError(err.message || "Payment processing failed. Please try again.");
      }
    }
  };

  const methods = [
    { id: PaymentMethod.TNG, label: "Touch 'n Go eWallet", icon: Smartphone, color: 'text-blue-600', bg: 'bg-blue-50' },
    { id: PaymentMethod.GRABPAY, label: "GrabPay", icon: Smartphone, color: 'text-green-600', bg: 'bg-green-50' },
    { id: PaymentMethod.BOOST, label: "Boost", icon: Smartphone, color: 'text-red-600', bg: 'bg-red-50' },
    { id: PaymentMethod.FPX, label: "FPX Online Banking", icon: Globe, color: 'text-purple-600', bg: 'bg-purple-50' },
    { id: PaymentMethod.CARD, label: "Credit / Debit Card", icon: CreditCard, color: 'text-gray-600', bg: 'bg-gray-50' },
  ];

  if (status === PaymentStatus.TIMEOUT) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] p-6 text-center">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-4">
          <Clock size={32} className="text-red-500" />
        </div>
        <h3 className="text-xl font-bold text-gray-900">Session Expired</h3>
        <p className="text-gray-500 mt-2">Your secure payment session has timed out. Please restart the checkout process.</p>
        <button onClick={onBack} className="mt-6 px-6 py-3 bg-gray-900 text-white rounded-xl font-bold">
          Return to Cart
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 pb-24 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="p-2 -ml-2 text-gray-400 hover:text-gray-600">
           <ArrowLeft size={20} />
        </button>
        <h2 className="text-xl font-display font-bold text-gray-900">Secure Checkout</h2>
        <div className="bg-red-50 text-red-600 px-3 py-1 rounded-full text-xs font-bold flex items-center">
           <Clock size={12} className="mr-1" />
           {formatTime(timeLeft)}
        </div>
      </div>

      {/* Summary */}
      <div className="bg-brand-50 p-6 rounded-2xl border border-brand-100 text-center">
        <p className="text-gray-500 text-sm font-medium mb-1">Total Amount Payable</p>
        <h1 className="text-4xl font-display font-bold text-brand-700">{formatCurrency(total)}</h1>
        <p className="text-xs text-gray-400 mt-2 flex items-center justify-center">
          <Lock size={10} className="mr-1" /> 256-bit SSL Encrypted
        </p>
      </div>

      {/* Method Selection */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900">Select Payment Method</h3>
        {methods.map((m) => (
          <button
            key={m.id}
            onClick={() => setSelectedMethod(m.id)}
            className={`w-full flex items-center p-4 rounded-xl border transition-all ${
              selectedMethod === m.id 
                ? 'border-brand-500 ring-1 ring-brand-500 bg-white shadow-md' 
                : 'border-gray-100 bg-white hover:bg-gray-50'
            }`}
          >
            <div className={`w-10 h-10 rounded-full ${m.bg} flex items-center justify-center ${m.color} mr-4`}>
              <m.icon size={20} />
            </div>
            <span className="font-bold text-gray-700 flex-1 text-left">{m.label}</span>
            <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
              selectedMethod === m.id ? 'border-brand-500' : 'border-gray-300'
            }`}>
              {selectedMethod === m.id && <div className="w-3 h-3 bg-brand-500 rounded-full" />}
            </div>
          </button>
        ))}
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 p-4 rounded-xl flex items-start text-red-700 text-sm">
          <AlertTriangle size={18} className="mr-2 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Footer */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-100 p-4 z-50 md:relative md:border-0 md:bg-transparent md:p-0">
        <button 
          onClick={handlePay}
          className="w-full bg-brand-600 text-white py-4 rounded-xl font-bold text-lg shadow-xl shadow-brand-200 active:scale-[0.98] transition-all flex items-center justify-center"
        >
          {status === PaymentStatus.PENDING && !error && selectedMethod ? (
             <span>Pay {formatCurrency(total)}</span>
          ) : (
             <span>Processing...</span>
          )}
        </button>
      </div>
    </div>
  );
};

export default Payment;