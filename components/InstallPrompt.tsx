import React, { useState, useEffect } from 'react';
import { Download, X, Share } from 'lucide-react';

const InstallPrompt: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    // Check if iOS
    const isIosDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    setIsIOS(isIosDevice);

    // Chrome/Android handler
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      // Show prompt if user has visited before or immediately based on logic
      // Here we show it after a short delay for demonstration
      setTimeout(() => setShowPrompt(true), 3000);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const choiceResult = await deferredPrompt.userChoice;
    if (choiceResult.outcome === 'accepted') {
      console.log('User accepted the install prompt');
    }
    setDeferredPrompt(null);
    setShowPrompt(false);
  };

  if (!showPrompt && !isIOS) return null;
  // For IOS demonstration, we can force show it for development, but usually we'd track visits
  // For this code, we only show if showPrompt is true (Android/Desktop) OR if it is iOS (simulated logic could be added)

  if (!showPrompt) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full z-50 p-4 animate-slide-up">
      <div className="bg-white rounded-2xl shadow-2xl p-5 border border-brand-100 relative">
        <button 
          onClick={() => setShowPrompt(false)}
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 bg-gray-50 p-1 rounded-full"
        >
          <X size={16} />
        </button>
        
        <div className="flex items-start space-x-4">
          <div className="bg-brand-100 p-3 rounded-xl">
             <img src="https://cdn-icons-png.flaticon.com/512/3075/3075977.png" alt="Icon" className="w-8 h-8" />
          </div>
          <div className="flex-1">
             <h3 className="font-bold text-gray-900">Install Yoogoo App</h3>
             <p className="text-sm text-gray-500 mt-1">
               {isIOS 
                 ? "Tap 'Share' and select 'Add to Home Screen' for the best experience." 
                 : "Get the full experience with our app. Faster loading and offline support."}
             </p>
             
             {!isIOS && (
               <button 
                 onClick={handleInstallClick}
                 className="mt-3 bg-brand-600 text-white px-5 py-2 rounded-lg text-sm font-bold shadow-lg shadow-brand-200"
               >
                 Install Now
               </button>
             )}
             
             {isIOS && (
               <div className="mt-3 flex items-center space-x-2 text-sm font-bold text-brand-600">
                  <Share size={16} />
                  <span>Then "Add to Home Screen"</span>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstallPrompt;