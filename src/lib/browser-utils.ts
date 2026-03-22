/**
 * Safe browser utilities for SSR compatibility
 * These functions check for browser environment before executing
 */

/**
 * Safely open a URL in a new tab
 */
export const safeOpen = (url: string): void => {
  if (typeof window !== 'undefined') {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
};

/**
 * Safely copy text to clipboard
 */
export const safeCopy = async (text: string): Promise<boolean> => {
  if (typeof window !== 'undefined' && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }
  return false;
};

/**
 * Safely get element by ID
 */
export const safeGetElement = (id: string): HTMLElement | null => {
  if (typeof document !== 'undefined') {
    return document.getElementById(id);
  }
  return null;
};

/**
 * Safely scroll to element
 */
export const safeScrollTo = (id: string, options?: ScrollIntoViewOptions): void => {
  if (typeof document !== 'undefined') {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView(options || { behavior: 'smooth', block: 'start' });
    }
  }
};

/**
 * Safely scroll to top
 */
export const safeScrollToTop = (): void => {
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};

/**
 * Safely get geolocation
 */
export const safeGetLocation = (): Promise<GeolocationPosition> => {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !navigator.geolocation) {
      reject(new Error('Geolocation not available'));
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 10000,
    });
  });
};

/**
 * Safely create and download a blob
 */
export const safeDownload = (blob: Blob, filename: string): void => {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  window.URL.revokeObjectURL(url);
  document.body.removeChild(a);
};

/**
 * Check if running in browser
 */
export const isBrowser = (): boolean => {
  return typeof window !== 'undefined' && typeof document !== 'undefined';
};
