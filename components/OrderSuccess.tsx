
import React from 'react';
import { CheckCircle, Home, FileText } from 'lucide-react';
import { ViewState, PaymentMethod } from '../types';

interface OrderSuccessProps {
  setView: (view: ViewState) => void;
  paymentMethod?: PaymentMethod;
}

const OrderSuccess: React.FC<OrderSuccessProps> = ({ setView, paymentMethod }) => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-8 text-center space-y-6 animate-fade-in">
      <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-500 mb-4 shadow-xl shadow-green-100">
        <CheckCircle size={48} strokeWidth={3} />
      </div>
      
      <div>
        <h2 className="text-3xl font-display font-bold text-gray-900 mb-2">Order Confirmed!</h2>
        <p className="text-gray-500 max-w-xs mx-auto">
          Your order #8821 is being prepared. We have sent a receipt to your email.
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl w-full max-w-xs border border-gray-100 shadow-sm space-y-3">
        <div className="flex justify-between text-sm">
            <span className="text-gray-500">Estimated Time</span>
            <span className="font-bold text-brand-700">15 Mins</span>
        </div>
        {paymentMethod && (
            <div className="flex justify-between text-sm">
                <span className="text-gray-500">Paid With</span>
                <span className="font-bold text-brand-700 text-right w-32 truncate">{paymentMethod}</span>
            </div>
        )}
         <div className="flex justify-between text-sm border-t border-gray-100 pt-2">
            <span className="text-gray-500">Points Earned</span>
            <span className="font-bold text-green-600">+50 Pts</span>
        </div>
      </div>

      <button 
        onClick={() => setView(ViewState.HOME)}
        className="flex items-center space-x-2 text-brand-600 font-bold hover:bg-brand-50 px-6 py-3 rounded-full transition-colors"
      >
        <Home size={20} />
        <span>Back to Home</span>
      </button>
    </div>
  );
};

export default OrderSuccess;
