
import React, { useState } from 'react';
import { X, Check } from 'lucide-react';
import { Product, CartItem } from '../types';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
  onConfirm: (item: CartItem) => void;
}

const TOPPINGS = ['Pearl (+RM 1.50)', 'Coconut Jelly (+RM 1.50)', 'Pudding (+RM 2.00)'];
const SUGAR_LEVELS = ['0% Sugar', '50% Sugar', '100% Sugar'];

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onClose, onConfirm }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);
  const [sugarLevel, setSugarLevel] = useState('100% Sugar');
  const [notes, setNotes] = useState('');

  const toggleTopping = (topping: string) => {
    if (selectedToppings.includes(topping)) {
      setSelectedToppings(prev => prev.filter(t => t !== topping));
    } else {
      setSelectedToppings(prev => [...prev, topping]);
    }
  };

  const calculateTotal = () => {
    // Rudimentary price calc logic extracting price from string
    let toppingsPrice = 0;
    selectedToppings.forEach(t => {
      if (t.includes('+RM 1.50')) toppingsPrice += 1.50;
      if (t.includes('+RM 2.00')) toppingsPrice += 2.00;
    });
    return ((product.price || 0) + toppingsPrice) * quantity;
  };

  const handleConfirm = () => {
    const customizations = [...selectedToppings, sugarLevel];
    onConfirm({
      ...product,
      quantity,
      customizations,
      notes,
      price: product.price || 0 // Simplified: not updating base price in object for now
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-md sm:rounded-2xl rounded-t-3xl shadow-2xl h-[90vh] sm:h-auto flex flex-col animate-slide-up overflow-hidden">
        
        {/* Header Image */}
        <div className="relative h-64 bg-gray-100 flex-shrink-0">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/50 backdrop-blur-md p-2 rounded-full text-gray-800 hover:bg-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div>
            <h2 className="text-2xl font-display font-bold text-gray-900">{product.name}</h2>
            <p className="text-gray-500 mt-2 leading-relaxed">{product.description}</p>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-gray-800 border-b pb-2">Customize</h3>
            
            {/* Sugar Level */}
            <div>
              <p className="text-sm font-medium text-gray-600 mb-2">Sugar Level</p>
              <div className="flex space-x-2">
                {SUGAR_LEVELS.map(level => (
                  <button
                    key={level}
                    onClick={() => setSugarLevel(level)}
                    className={`flex-1 py-2 px-3 text-xs font-bold rounded-lg border transition-all ${
                      sugarLevel === level 
                        ? 'border-brand-500 bg-brand-50 text-brand-700' 
                        : 'border-gray-200 text-gray-500'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* Toppings */}
            <div>
              <p className="text-sm font-medium text-gray-600 mb-2">Add Toppings</p>
              <div className="space-y-2">
                {TOPPINGS.map(topping => (
                  <button
                    key={topping}
                    onClick={() => toggleTopping(topping)}
                    className={`w-full flex justify-between items-center p-3 rounded-xl border text-sm transition-all ${
                      selectedToppings.includes(topping)
                        ? 'border-brand-500 bg-brand-50 text-brand-900 font-medium'
                        : 'border-gray-100 text-gray-600'
                    }`}
                  >
                    <span>{topping}</span>
                    {selectedToppings.includes(topping) && <Check size={16} className="text-brand-500" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div>
              <p className="text-sm font-medium text-gray-600 mb-2">Special Instructions</p>
              <textarea 
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="E.g. Less ice, allergy info..."
                className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-brand-200 outline-none resize-none h-20 bg-white"
              />
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-gray-100 bg-white">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 font-bold hover:bg-gray-50"
              >
                -
              </button>
              <span className="font-bold text-xl w-8 text-center">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 font-bold hover:bg-gray-50"
              >
                +
              </button>
            </div>
            <div className="text-xl font-bold text-gray-900">
              RM {calculateTotal().toFixed(2)}
            </div>
          </div>
          <button 
            onClick={handleConfirm}
            className="w-full bg-brand-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-brand-200 hover:bg-brand-700 active:scale-[0.98] transition-all"
          >
            Add to Order
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProductDetail;
