// gtag is defined by the Google tag snippet in index.html.
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Send a GA4 event; does nothing if the Google tag hasn't loaded (e.g. blocked by an ad blocker). */
export function trackEvent(name: string) {
  if (typeof window.gtag === 'function') window.gtag('event', name);
}
