import React, { useState, useEffect } from 'react';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import Layout from './components/Layout';
import Menu from './components/Menu';
import Cart from './components/Cart';
import Profile from './components/Profile';
import Auth from './components/Auth';
import Rewards from './components/Rewards';
import History from './components/History';
import Enterprise from './components/Enterprise';
import AdminDashboard from './components/AdminDashboard';
import AIAssistant from './components/AIAssistant';
import ProductDetail from './components/ProductDetail';
import About from './components/About';
import OrderSuccess from './components/OrderSuccess';
import Customizer from './components/Customizer';
import Payment from './components/Payment';
import SEOHead from './components/SEOHead';
import InstallPrompt from './components/InstallPrompt';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { offlineService } from './services/offlineService';
import { ViewState, CartItem, Product, UserProfile, PaymentMethod } from './types';
import { TIER_CONFIG } from './constants';
import { WifiOff, RefreshCw } from 'lucide-react';

// Inner App Component using the hook
const YoogooApp: React.FC = () => {
  const { t } = useLanguage();
  const isOnline = useOnlineStatus();
  const [isSyncing, setIsSyncing] = useState(false);
  const [currentView, setView] = useState<ViewState>(ViewState.HOME);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [lastPaymentMethod, setLastPaymentMethod] = useState<PaymentMethod | undefined>(undefined);

  // Sync offline orders when back online
  useEffect(() => {
    if (isOnline) {
      const sync = async () => {
        setIsSyncing(true);
        const count = await offlineService.syncOrders();
        if (count > 0) {
           alert(`Synced ${count} offline orders!`);
        }
        setIsSyncing(false);
      };
      sync();
    }
  }, [isOnline]);

  const handleLogin = (loggedInUser: UserProfile) => {
    setUser(loggedInUser);
    setView(ViewState.PROFILE);
  };

  const handleLogout = () => {
    setUser(null);
    setView(ViewState.HOME);
  };

  const handleProfileView = () => {
    if (user) {
      setView(ViewState.PROFILE);
    } else {
      setView(ViewState.AUTH);
    }
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleAddToCart = (item: CartItem) => {
    setCart(prev => [...prev, item]); 
    setSelectedProduct(null);
    if(currentView === ViewState.CUSTOMIZER) {
      setView(ViewState.MENU); 
    }
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(0, item.quantity + delta) };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const startCheckout = () => {
    setView(ViewState.PAYMENT);
  };

  const handlePaymentComplete = (method: PaymentMethod) => {
    setLastPaymentMethod(method);
    setCart([]);
    if (user) {
        const pointsEarned = 50; 
        setUser({ ...user, points: user.points + pointsEarned });
    }
    setView(ViewState.ORDER_SUCCESS);
  };

  const userDiscount = user ? TIER_CONFIG[user.tier].discount : 0;
  
  // Calculate Totals
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.06;
  const total = subtotal + tax;

  const renderContent = () => {
    switch (currentView) {
      case ViewState.HOME:
        const organizationSchema = {
          "@context": "https://schema.org",
          "@type": "Organization",
          "url": "https://www.yoogoo-yogurt.com.my",
          "logo": "https://yoogoo-yogurt.com/logo.png"
        };

        return (
          <div className="p-0 pb-20">
             <SEOHead path="/" schema={organizationSchema} />
             {/* Hero Section */}
            <div className="bg-brand-50 p-6 pt-10 rounded-b-[3rem] shadow-sm mb-6 relative overflow-hidden">
               <div className="relative z-10 text-center">
                  <h2 className="text-4xl font-display font-bold text-gray-800 mb-2 whitespace-pre-wrap">{t('home.hero_title')}</h2>
                  <p className="text-gray-500 mb-6 font-medium">{t('home.hero_subtitle')}</p>
                  <button 
                    onClick={() => setView(ViewState.MENU)}
                    className="bg-brand-600 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-brand-200 hover:bg-brand-700 transition-colors"
                  >
                    {t('home.cta_order')}
                  </button>
               </div>
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-200 rounded-full blur-3xl opacity-50 -mr-10 -mt-10"></div>
               <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent-light rounded-full blur-3xl opacity-50 -ml-10 -mb-10"></div>
            </div>
            
            <div className="px-6 space-y-8">
              <section>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-xl font-display text-gray-800">{t('home.trending')}</h3>
                </div>
                <div className="flex space-x-4 overflow-x-auto pb-4 no-scrollbar">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="min-w-[220px] h-40 rounded-2xl bg-gray-100 relative overflow-hidden group shadow-sm">
                       <img 
                          src={`https://images.unsplash.com/photo-${i === 1 ? '1576618148400-305633242699' : i === 2 ? '1546039939-026e65121f79' : '1582236528731-032997d627c5'}?w=400&auto=format&fit=crop&q=60`} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                          alt="Yoogoo Yogurt Special" 
                          loading="lazy"
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                          <span className="text-white font-bold text-sm">Summer Collection</span>
                       </div>
                    </div>
                  ))}
                </div>
              </section>

               <button 
                  onClick={() => setView(ViewState.ENTERPRISE)}
                  className="w-full bg-gray-900 text-white p-5 rounded-2xl flex items-center justify-between shadow-xl shadow-gray-200"
               >
                  <div className="text-left">
                    <p className="font-bold text-lg">{t('home.corporate')}</p>
                    <p className="text-sm text-gray-400">{t('home.corporate_sub')}</p>
                  </div>
                  <div className="bg-white/10 p-3 rounded-full">→</div>
               </button>
            </div>
          </div>
        );
      case ViewState.MENU:
        return (
          <Menu 
            onSelectProduct={handleSelectProduct} 
            onOpenCustomizer={() => setView(ViewState.CUSTOMIZER)} 
            discount={userDiscount}
          />
        );
      case ViewState.CART:
        return <Cart items={cart} updateQuantity={updateQuantity} checkout={startCheckout} setView={setView} />;
      case ViewState.PAYMENT:
        return (
          <Payment 
             items={cart} 
             total={total} 
             onPaymentComplete={handlePaymentComplete}
             onBack={() => setView(ViewState.CART)} 
          />
        );
      case ViewState.AUTH:
        return <Auth onLogin={handleLogin} onSkip={() => setView(ViewState.HOME)} />;
      case ViewState.PROFILE:
        if (!user) {
            setView(ViewState.AUTH);
            return null;
        }
        return <Profile user={user} setView={setView} onLogout={handleLogout} updateUser={(data) => setUser({ ...user, ...data })} />;
      case ViewState.REWARDS:
         if (!user) return null;
         return <Rewards user={user} refreshUser={() => setUser({...user})} setView={setView} />;
      case ViewState.HISTORY:
         if (!user) return null;
         return <History setView={setView} />;
      case ViewState.AI_ASSISTANT:
        return <AIAssistant />;
      case ViewState.ENTERPRISE:
        return <Enterprise />;
      case ViewState.ADMIN:
        return <AdminDashboard />;
      case ViewState.ABOUT:
        return <About />;
      case ViewState.ORDER_SUCCESS:
        return <OrderSuccess setView={setView} paymentMethod={lastPaymentMethod} />;
      case ViewState.CUSTOMIZER:
        return <Customizer onClose={() => setView(ViewState.MENU)} onAddToCart={handleAddToCart} />;
      default:
        return <div>Not found</div>;
    }
  };

  return (
    <Layout currentView={currentView} setView={(v) => v === ViewState.PROFILE ? handleProfileView() : setView(v)} cartCount={cart.reduce((a, b) => a + b.quantity, 0)}>
      {/* Offline Banner */}
      {!isOnline && (
        <div className="bg-gray-800 text-white text-xs py-1 px-4 text-center flex items-center justify-center space-x-2 animate-fade-in sticky top-0 z-50">
          <WifiOff size={12} />
          <span>You are offline. Orders will be saved.</span>
        </div>
      )}
      
      {/* Syncing Banner */}
      {isSyncing && (
         <div className="bg-brand-500 text-white text-xs py-1 px-4 text-center flex items-center justify-center space-x-2 animate-fade-in sticky top-0 z-50">
           <RefreshCw size={12} className="animate-spin" />
           <span>Syncing offline data...</span>
         </div>
      )}

      {renderContent()}
      
      <InstallPrompt />
      
      {selectedProduct && (
        <ProductDetail 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
          onConfirm={handleAddToCart}
        />
      )}
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <YoogooApp />
    </LanguageProvider>
  );
};

export default App;