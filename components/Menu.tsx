
import React, { useState } from 'react';
import { Plus, Sparkles, ChevronRight, Star } from 'lucide-react';
import { Product, ProductCategory } from '../types';
import { MOCK_PRODUCTS } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';
import { formatCurrency } from '../utils/localization';
import SEOHead from './SEOHead';

interface MenuProps {
  onSelectProduct: (product: Product) => void;
  onOpenCustomizer: () => void;
  discount: number;
}

const Menu: React.FC<MenuProps> = ({ onSelectProduct, onOpenCustomizer, discount }) => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'All' | 'Popular'>('All');

  const categories = ['All', 'Popular', ...Object.values(ProductCategory)];
  
  const filteredProducts = activeCategory === 'All' 
    ? MOCK_PRODUCTS 
    : activeCategory === 'Popular'
      ? MOCK_PRODUCTS.filter(p => p.isPopular)
      : MOCK_PRODUCTS.filter(p => p.category === activeCategory);

  // Generate Product Schema for Menu Items
  const menuSchema = {
    "@context": "https://schema.org",
    "@type": "Menu",
    "name": "Yoogoo Yogurt Menu",
    "hasMenuSection": Object.values(ProductCategory).map(cat => ({
      "@type": "MenuSection",
      "name": cat,
      "hasMenuItem": MOCK_PRODUCTS.filter(p => p.category === cat).map(p => ({
          "@type": "MenuItem",
          "name": p.name,
          "description": p.description,
          "offers": {
              "@type": "Offer",
              "price": p.price ? p.price.toFixed(2) : "0.00",
              "priceCurrency": "MYR"
          }
      }))
    }))
  };

  return (
    <div className="p-4 space-y-6 pb-20">
      <SEOHead 
        title={t('nav.menu')}
        description="Browse our fresh yogurt bowls, croffles and drinks."
        path="/menu"
        schema={menuSchema}
      />

      <div className="space-y-2">
        <h2 className="text-3xl font-display font-bold text-gray-800">{t('menu.title')}</h2>
        <div className="flex justify-between items-end">
          <p className="text-sm text-gray-500 font-medium">{t('menu.subtitle')}</p>
          {discount > 0 && (
            <span className="text-xs font-bold text-brand-600 bg-brand-50 px-2 py-1 rounded-md">
              {discount * 100}% {t('menu.member_discount')}
            </span>
          )}
        </div>
      </div>

      {/* Build Your Own CTA */}
      <button 
        onClick={onOpenCustomizer}
        className="w-full bg-gradient-to-r from-brand-500 to-brand-600 rounded-2xl p-5 text-white shadow-lg shadow-brand-200 relative overflow-hidden group"
      >
        <div className="relative z-10 flex justify-between items-center">
          <div className="text-left">
            <div className="flex items-center space-x-2 mb-1">
              <Sparkles className="text-yellow-300" size={18} />
              <span className="font-bold text-brand-100 text-xs uppercase tracking-wider">{t('menu.new_feature')}</span>
            </div>
            <h3 className="text-xl font-bold font-display">{t('menu.build_own')}</h3>
            <p className="text-brand-100 text-sm mt-1">{t('menu.build_own_desc')}</p>
          </div>
          <div className="bg-white/20 p-2 rounded-full">
            <ChevronRight className="text-white" size={24} />
          </div>
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full blur-3xl opacity-20 -mr-10 -mt-10 group-hover:opacity-30 transition-opacity"></div>
      </button>

      {/* Categories Scroller */}
      <div className="flex space-x-3 overflow-x-auto pb-2 no-scrollbar">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat as any)}
            className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all shadow-sm ${
              activeCategory === cat 
                ? 'bg-brand-300 text-brand-900 shadow-brand-200' 
                : 'bg-white text-gray-500 border border-gray-100'
            }`}
          >
            {t(`menu.categories.${cat}`) || cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 gap-4">
        {filteredProducts.map(product => {
          const hasPrice = product.price !== null;
          const discountedPrice = hasPrice ? product.price! * (1 - discount) : null;
          
          return (
            <div 
              key={product.id} 
              onClick={() => onSelectProduct(product)}
              className="group bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer relative overflow-hidden"
            >
              <div className="flex flex-col h-full justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-display font-bold text-gray-800 text-lg leading-tight pr-4">{product.name}</h3>
                    {product.isPopular && (
                      <div className="flex-shrink-0 bg-yellow-100 text-yellow-800 text-[10px] font-bold px-2 py-1 rounded-full flex items-center">
                        <Star size={10} className="mr-1 fill-yellow-800" />
                        Popular
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed mb-4">{product.description}</p>
                </div>
                
                <div className="flex justify-between items-end">
                  <div className="flex flex-col">
                    {hasPrice ? (
                      <>
                        {discount > 0 && (
                          <span className="text-xs text-gray-400 line-through">{formatCurrency(product.price!)}</span>
                        )}
                        <span className="font-bold text-brand-600 text-xl">{formatCurrency(discountedPrice!)}</span>
                      </>
                    ) : (
                      <span className="font-bold text-brand-500 text-sm italic">Seasonal Price</span>
                    )}
                  </div>
                  <div 
                    className="bg-brand-50 w-10 h-10 rounded-full flex items-center justify-center text-brand-600 group-hover:bg-brand-500 group-hover:text-white transition-colors"
                    aria-label={t('product.add')}
                  >
                    <Plus size={20} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Menu;
