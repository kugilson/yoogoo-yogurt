import React, { useState, useMemo } from 'react';
import { X, Check, AlertCircle, ShoppingBag, Info } from 'lucide-react';
import { CUSTOMIZER_DATA } from '../constants';
import { CartItem, ProductCategory, YogurtBase, YogurtSize, Topping } from '../types';

interface CustomizerProps {
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
}

const Customizer: React.FC<CustomizerProps> = ({ onClose, onAddToCart }) => {
  const [base, setBase] = useState<YogurtBase>(CUSTOMIZER_DATA.bases[0]);
  const [size, setSize] = useState<YogurtSize>(CUSTOMIZER_DATA.sizes[1]); // Default Medium
  const [selectedToppings, setSelectedToppings] = useState<Topping[]>([]);
  const [showLimitWarning, setShowLimitWarning] = useState(false);

  const MAX_TOPPINGS = 5;

  const toggleTopping = (topping: Topping) => {
    const exists = selectedToppings.find(t => t.id === topping.id);
    
    if (exists) {
      setSelectedToppings(prev => prev.filter(t => t.id !== topping.id));
      setShowLimitWarning(false);
    } else {
      if (selectedToppings.length >= MAX_TOPPINGS) {
        setShowLimitWarning(true);
        setTimeout(() => setShowLimitWarning(false), 2000);
        return;
      }
      setSelectedToppings(prev => [...prev, topping]);
    }
  };

  const totalPrice = useMemo(() => {
    const toppingsPrice = selectedToppings.reduce((sum, t) => sum + t.price, 0);
    return size.price + toppingsPrice;
  }, [size, selectedToppings]);

  const handleConfirm = () => {
    const description = `${base.name} • ${size.name} (${selectedToppings.map(t => t.name).join(', ')})`;
    
    const customItem: CartItem = {
      id: `custom-${Date.now()}`,
      name: `DIY ${base.name} Bowl`,
      description: selectedToppings.length > 0 ? description : `${base.name} • ${size.name} • No Toppings`,
      price: totalPrice,
      category: ProductCategory.CUSTOM,
      image: 'https://images.unsplash.com/photo-1563124976-f8a4f90d7966?w=800&auto=format&fit=crop&q=60',
      quantity: 1,
      isCustom: true,
      customizations: [
        `Size: ${size.name}`,
        `Base: ${base.name}`,
        ...selectedToppings.map(t => `${t.name} (+RM${t.price.toFixed(2)})`)
      ]
    };

    onAddToCart(customItem);
  };

  const renderToppingSection = (title: string, type: 'fruit' | 'nut' | 'sauce') => {
    const toppings = CUSTOMIZER_DATA.toppings.filter(t => t.type === type);
    return (
      <div className="mb-6">
        <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">{title}</h4>
        <div className="grid grid-cols-2 gap-3">
          {toppings.map(t => {
            const isSelected = !!selectedToppings.find(st => st.id === t.id);
            return (
              <button
                key={t.id}
                onClick={() => toggleTopping(t)}
                className={`relative p-3 rounded-xl border text-left transition-all duration-200 ${
                  isSelected 
                    ? 'border-brand-500 bg-brand-50 ring-1 ring-brand-500 shadow-sm' 
                    : 'border-gray-200 hover:border-brand-200 bg-white'
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className={`font-medium ${isSelected ? 'text-brand-900' : 'text-gray-700'}`}>{t.name}</span>
                  {isSelected && <Check size={16} className="text-brand-600" />}
                </div>
                <div className="text-xs text-gray-500">+RM {t.price.toFixed(2)}</div>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col animate-fade-in">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 p-4 sticky top-0 z-10 flex justify-between items-center shadow-sm">
        <button onClick={onClose} className="p-2 -ml-2 rounded-full hover:bg-gray-100 text-gray-600">
          <X size={24} />
        </button>
        <h2 className="font-display font-bold text-lg text-gray-900">Build Your Bowl</h2>
        <div className="w-10"></div> {/* Spacer for center alignment */}
      </div>

      {/* Main Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-4 pb-32">
        {/* Visualizer Card */}
        <div className="bg-gradient-to-br from-brand-100 to-white p-6 rounded-2xl mb-8 text-center relative overflow-hidden border border-brand-100 shadow-sm">
           <div className="relative z-10">
             <div className="w-24 h-24 bg-white rounded-full mx-auto shadow-md flex items-center justify-center mb-3 border-4 border-white">
                <span className="text-3xl">🥣</span>
             </div>
             <h3 className="font-bold text-xl text-brand-900">{base.name}</h3>
             <p className="text-sm text-brand-600 font-medium">{size.name} ({size.volume})</p>
             {selectedToppings.length > 0 && (
               <div className="mt-3 flex flex-wrap justify-center gap-1">
                 {selectedToppings.map(t => (
                   <span key={t.id} className="text-[10px] bg-white/60 px-2 py-1 rounded-full text-brand-800 font-bold border border-brand-100">
                     {t.name}
                   </span>
                 ))}
               </div>
             )}
           </div>
           {/* Decorative */}
           <div className="absolute top-0 right-0 w-32 h-32 bg-brand-200 rounded-full blur-3xl opacity-50 -mr-10 -mt-10"></div>
           <div className="absolute bottom-0 left-0 w-32 h-32 bg-yellow-100 rounded-full blur-3xl opacity-50 -ml-10 -mb-10"></div>
        </div>

        {/* Step 1: Base */}
        <section className="mb-8">
          <h3 className="text-lg font-bold font-display text-gray-900 mb-4 flex items-center">
            <span className="bg-gray-900 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs mr-2">1</span>
            Choose Base
          </h3>
          <div className="flex space-x-3 overflow-x-auto pb-2 no-scrollbar">
            {CUSTOMIZER_DATA.bases.map(b => (
              <button
                key={b.id}
                onClick={() => setBase(b)}
                className={`min-w-[140px] p-4 rounded-xl border transition-all text-left ${
                  base.id === b.id 
                    ? 'border-brand-500 bg-brand-600 text-white shadow-lg shadow-brand-200' 
                    : 'border-gray-200 bg-white text-gray-600'
                }`}
              >
                <div className="font-bold mb-1">{b.name}</div>
                <div className={`text-xs ${base.id === b.id ? 'text-brand-100' : 'text-gray-400'}`}>{b.description}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Step 2: Size */}
        <section className="mb-8">
          <h3 className="text-lg font-bold font-display text-gray-900 mb-4 flex items-center">
            <span className="bg-gray-900 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs mr-2">2</span>
            Pick Size
          </h3>
          <div className="grid grid-cols-3 gap-3">
             {CUSTOMIZER_DATA.sizes.map(s => (
               <button
                  key={s.id}
                  onClick={() => setSize(s)}
                  className={`py-3 px-2 rounded-xl border flex flex-col items-center justify-center transition-all ${
                    size.id === s.id
                      ? 'border-brand-500 bg-brand-50 text-brand-900 ring-1 ring-brand-500'
                      : 'border-gray-200 bg-white text-gray-600'
                  }`}
               >
                  <span className="text-2xl mb-1">{s.id === 's' ? 'S' : s.id === 'm' ? 'M' : 'L'}</span>
                  <span className="text-xs font-bold">{s.name}</span>
                  <span className="text-[10px] text-gray-500 mt-1">RM {s.price.toFixed(2)}</span>
               </button>
             ))}
          </div>
        </section>

        {/* Step 3: Toppings */}
        <section>
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-lg font-bold font-display text-gray-900 flex items-center">
              <span className="bg-gray-900 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs mr-2">3</span>
              Add Toppings
            </h3>
            <span className={`text-xs font-bold px-2 py-1 rounded-full ${
              selectedToppings.length === MAX_TOPPINGS ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600'
            }`}>
              {selectedToppings.length}/{MAX_TOPPINGS} Max
            </span>
          </div>

          {showLimitWarning && (
            <div className="mb-4 bg-red-50 text-red-600 p-3 rounded-xl flex items-center text-sm animate-pulse">
              <AlertCircle size={16} className="mr-2" />
              You can only select up to {MAX_TOPPINGS} toppings.
            </div>
          )}

          {renderToppingSection('Fresh Fruits (+RM 1.50)', 'fruit')}
          {renderToppingSection('Crunchy Nuts (+RM 2.00)', 'nut')}
          {renderToppingSection('Sauces (+RM 1.00)', 'sauce')}
        </section>
      </div>

      {/* Sticky Footer */}
      <div className="border-t border-gray-100 bg-white p-4 pb-safe shadow-[0_-5px_20px_-5px_rgba(0,0,0,0.05)]">
        <div className="flex justify-between items-center mb-4 px-1">
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 font-medium">Total Amount</span>
            <span className="text-2xl font-bold font-display text-gray-900">RM {totalPrice.toFixed(2)}</span>
          </div>
          <div className="text-right">
             <button onClick={() => setSelectedToppings([])} className="text-xs text-brand-600 font-bold hover:underline">
               Reset Toppings
             </button>
          </div>
        </div>
        <button
          onClick={handleConfirm}
          className="w-full bg-brand-600 text-white py-4 rounded-xl font-bold text-lg shadow-xl shadow-brand-200 hover:bg-brand-700 active:scale-[0.98] transition-all flex items-center justify-center space-x-2"
        >
          <ShoppingBag size={20} />
          <span>Add to Order</span>
        </button>
      </div>
    </div>
  );
};

export default Customizer;
