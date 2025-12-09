
export type DeviceType = 'mobile' | 'tablet' | 'desktop' | 'ultrawide';

export interface SafeAreaInsets {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

/**
 * Determines the device type based on screen width
 */
export const getDeviceType = (width: number): DeviceType => {
  if (width < 768) return 'mobile';
  if (width >= 768 && width < 1024) return 'tablet';
  if (width >= 1024 && width <= 1920) return 'desktop';
  return 'ultrawide';
};

/**
 * Detects if the device supports touch
 */
export const getTouchSupport = (): boolean => {
  if (typeof window === 'undefined') return false;
  return (
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0 ||
    (navigator as any).msMaxTouchPoints > 0
  );
};

/**
 * Calculates safe area insets (useful for notch devices)
 * Creates a temporary hidden element to read env() values
 */
export const getSafeArea = (): SafeAreaInsets => {
  if (typeof document === 'undefined') {
    return { top: 0, bottom: 0, left: 0, right: 0 };
  }

  const div = document.createElement('div');
  div.style.paddingTop = 'env(safe-area-inset-top)';
  div.style.paddingBottom = 'env(safe-area-inset-bottom)';
  div.style.paddingLeft = 'env(safe-area-inset-left)';
  div.style.paddingRight = 'env(safe-area-inset-right)';
  div.style.position = 'absolute';
  div.style.left = '-9999px';
  div.style.visibility = 'hidden';
  
  document.body.appendChild(div);
  const style = window.getComputedStyle(div);
  
  const safeArea = {
    top: parseInt(style.paddingTop, 10) || 0,
    bottom: parseInt(style.paddingBottom, 10) || 0,
    left: parseInt(style.paddingLeft, 10) || 0,
    right: parseInt(style.paddingRight, 10) || 0,
  };
  
  document.body.removeChild(div);
  return safeArea;
};
