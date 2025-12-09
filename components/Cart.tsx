
import React from 'react';
import { Trash2, CreditCard, ArrowLeft } from 'lucide-react';
import { CartItem, ViewState } from '../types';
import { formatCurrency } from '../utils/localization';

interface CartProps {
  items: CartItem[];
  updateQuantity: (id: string, delta: number) => void;
  checkout: () => void;
  setView: (view: ViewState) => void;
}

const Cart: React.FC<CartProps> = ({ items, updateQuantity, checkout, setView }) => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.06;
  const total = subtotal + tax;

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] space-y-4 p-4 text-center">
        <div className="w-24 h-24 bg-brand-50 rounded-full flex items-center justify-center mb-4">
          <Trash2 className="text-brand-300" size={40} />
        </div>
        <h3 className="text-xl font-display font-bold text-gray-900">Your cart is empty</h3>
        <p className="text-gray-500 max-w-xs">Start your healthy journey by adding some delicious bowls.</p>
        <button 
          onClick={() => setView(ViewState.MENU)}
          className="mt-4 px-8 py-3 bg-brand-600 text-white rounded-xl font-bold shadow-lg shadow-brand-200"
        >
          Browse Menu
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6 pb-24">
      <div className="flex items-center space-x-2">
        <button onClick={() => setView(ViewState.MENU)} className="p-2 -ml-2 text-gray-400 hover:text-gray-600">
           <ArrowLeft size={20} />
        </button>
        <h2 className="text-2xl font-display font-bold text-gray-900">Your Order</h2>
      </div>
      
      <div className="space-y-4">
        {items.map((item, idx) => (
          <div key={`${item.id}-${idx}`} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-start mb-3">
               <div>
                  <h4 className="font-bold text-gray-900 text-lg">{item.name}</h4>
                  <p className="text-sm text-brand-600 font-medium">{formatCurrency(item.price)}</p>
               </div>
               <div className="flex items-center space-x-3 bg-gray-50 rounded-lg p-1">
                <button 
                    onClick={() => updateQuantity(item.id, -1)}
                    className="w-8 h-8 flex items-center justify-center bg-white rounded-md text-gray-600 shadow-sm"
                >
                    -
                </button>
                <span className="font-bold text-gray-900 text-sm w-4 text-center">{item.quantity}</span>
                <button 
                    onClick={() => updateQuantity(item.id, 1)}
                    className="w-8 h-8 flex items-center justify-center bg-brand-600 rounded-md text-white shadow-sm"
                >
                    +
                </button>
               </div>
            </div>
            
            {/* Customizations Display */}
            {(item.customizations || item.notes) && (
              <div className="border-t border-gray-100 pt-2 mt-2">
                 {item.customizations?.map((opt, i) => (
                    <span key={i} className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full mr-1 mb-1 inline-block">
                        {opt}
                    </span>
                 ))}
                 {item.notes && <p className="text-xs text-gray-400 italic mt-1">Note: {item.notes}</p>}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-white p-5 rounded-2xl border border-gray-100 space-y-3 shadow-sm">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>SST (6%)</span>
          <span>{formatCurrency(tax)}</span>
        </div>
        <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-xl text-gray-900">
          <span>Total</span>
          <span>{formatCurrency(total)}</span>
        </div>
      </div>

      <div className="pt-2">
        <button 
          onClick={checkout}
          className="w-full bg-brand-600 text-white py-4 rounded-xl font-bold text-lg shadow-xl shadow-brand-300 flex items-center justify-center space-x-2 active:scale-[0.98] transition-all"
        >
          <CreditCard size={20} />
          <span>Checkout</span>
        </button>
      </div>
    </div>
  );
};

export default Cart;
