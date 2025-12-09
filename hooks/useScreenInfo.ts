
import { useState, useEffect } from 'react';
import { 
  getDeviceType, 
  getTouchSupport, 
  getSafeArea, 
  SafeAreaInsets 
} from '../utils/deviceDetection';

export interface ScreenInfo {
  width: number;
  height: number;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isUltrawide: boolean;
  isPortrait: boolean;
  isLandscape: boolean;
  pixelRatio: number;
  hasTouch: boolean;
  isKeyboardVisible: boolean;
  safeArea: SafeAreaInsets;
}

export function useScreenInfo(): ScreenInfo {
  const [screenInfo, setScreenInfo] = useState<ScreenInfo>(() => {
    // Initial State (Server-safe defaults)
    if (typeof window === 'undefined') {
      return {
        width: 1200,
        height: 800,
        isMobile: false,
        isTablet: false,
        isDesktop: true,
        isUltrawide: false,
        isPortrait: false,
        isLandscape: true,
        pixelRatio: 1,
        hasTouch: false,
        isKeyboardVisible: false,
        safeArea: { top: 0, bottom: 0, left: 0, right: 0 }
      };
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    const deviceType = getDeviceType(width);

    return {
      width,
      height,
      isMobile: deviceType === 'mobile',
      isTablet: deviceType === 'tablet',
      isDesktop: deviceType === 'desktop',
      isUltrawide: deviceType === 'ultrawide',
      isPortrait: height > width,
      isLandscape: width >= height,
      pixelRatio: window.devicePixelRatio || 1,
      hasTouch: getTouchSupport(),
      isKeyboardVisible: false,
      safeArea: getSafeArea()
    };
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const deviceType = getDeviceType(width);
      
      // Keyboard detection logic
      // On mobile, if the visual viewport height is significantly smaller than the window height, 
      // it likely means the virtual keyboard is open.
      let isKeyboardVisible = false;
      if (window.visualViewport) {
        const viewportHeight = window.visualViewport.height;
        // Threshold: if viewport is < 75% of window height on mobile/tablet
        if ((deviceType === 'mobile' || deviceType === 'tablet') && viewportHeight < height * 0.75) {
          isKeyboardVisible = true;
        }
      }

      setScreenInfo(prev => ({
        ...prev,
        width,
        height,
        isMobile: deviceType === 'mobile',
        isTablet: deviceType === 'tablet',
        isDesktop: deviceType === 'desktop',
        isUltrawide: deviceType === 'ultrawide',
        isPortrait: height > width,
        isLandscape: width >= height,
        pixelRatio: window.devicePixelRatio || 1,
        isKeyboardVisible,
        safeArea: getSafeArea() // Re-check in case of orientation change
      }));
    };

    // Listeners
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', handleResize);
    }

    // Initial Trigger
    handleResize();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
      if (window.visualViewport) {
        window.visualViewport.removeEventListener('resize', handleResize);
      }
    };
  }, []);

  return screenInfo;
}
