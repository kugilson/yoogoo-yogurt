
import React, { ReactNode } from 'react';
import { Home, Coffee, ShoppingBag, User, Sparkles, Info, Globe } from 'lucide-react';
import { ViewState } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface LayoutProps {
  children: ReactNode;
  currentView: ViewState;
  setView: (view: ViewState) => void;
  cartCount: number;
}

const Layout: React.FC<LayoutProps> = ({ children, currentView, setView, cartCount }) => {
  const { t, language, setLanguage } = useLanguage();

  const navItems = [
    { view: ViewState.HOME, icon: Home, label: t('nav.home') },
    { view: ViewState.MENU, icon: Coffee, label: t('nav.menu') },
    { view: ViewState.AI_ASSISTANT, icon: Sparkles, label: t('nav.ai_pick') },
    { view: ViewState.PROFILE, icon: User, label: t('nav.member') },
    { view: ViewState.ABOUT, icon: Info, label: t('nav.about') },
  ];

  const toggleLang = () => {
    setLanguage(language === 'en' ? 'ms' : 'en');
  };

  const shouldHideNav = currentView === ViewState.PAYMENT || currentView === ViewState.AUTH;

  return (
    <div className="min-h-screen bg-white flex flex-col max-w-md mx-auto shadow-2xl overflow-hidden relative border-x border-gray-100">
      {/* Top Bar */}
      <div className="bg-brand-50/80 backdrop-blur-md p-4 sticky top-0 z-30 flex justify-between items-center border-b border-brand-100">
        <h1 
          onClick={() => setView(ViewState.HOME)}
          className="font-display font-bold text-xl text-brand-700 tracking-tight flex items-center cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-brand-400 mr-2 animate-pulse"></span>
          Yoogoo
        </h1>
        <div className="flex items-center space-x-3">
          {/* Language Switcher */}
          <button 
            onClick={toggleLang}
            className="flex items-center space-x-1 text-xs font-bold text-brand-600 bg-white px-2 py-1.5 rounded-lg shadow-sm border border-brand-100 uppercase"
            aria-label="Switch Language"
          >
            <Globe size={14} />
            <span>{language}</span>
          </button>

          {currentView !== ViewState.ADMIN && (
             <button onClick={() => setView(ViewState.ADMIN)} className="text-[10px] uppercase font-bold text-brand-300 hover:text-brand-500">
               {t('nav.admin')}
             </button>
          )}
          <button 
            onClick={() => setView(ViewState.CART)} 
            className="relative p-2 bg-white rounded-full shadow-sm text-brand-600 hover:text-brand-800 transition-colors"
            aria-label={t('nav.cart')}
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-24 scroll-smooth no-scrollbar bg-gray-50" role="main">
        {children}
      </main>

      {/* Bottom Navigation - Hidden on Payment/Auth */}
      {!shouldHideNav && (
        <nav className="bg-white/90 backdrop-blur-xl border-t border-brand-100 fixed bottom-0 w-full max-w-md z-40 pb-safe shadow-[0_-5px_20px_-5px_rgba(0,0,0,0.05)]" role="navigation">
          <div className="flex justify-around items-center h-16">
            {navItems.map((item) => (
              <button
                key={item.view}
                onClick={() => setView(item.view)}
                className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-all duration-300 ${
                  currentView === item.view ? 'text-brand-600 translate-y-[-2px]' : 'text-gray-400 hover:text-brand-400'
                }`}
              >
                <item.icon size={22} strokeWidth={currentView === item.view ? 2.5 : 2} />
                <span className="text-[10px] font-medium font-display">{item.label}</span>
              </button>
            ))}
          </div>
        </nav>
      )}
    </div>
  );
};

export default Layout;
