/**
 * Optional, privacy-safe Google Analytics 4 event helper.
 * Active ONLY when `VITE_GA_MEASUREMENT_ID` is explicitly configured.
 * Never transmits personal form contents or sensitive inputs.
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
let initialized = false;
const sentEvents = new Set<string>();

export function initAnalytics(): void {
  if (initialized || !MEASUREMENT_ID || typeof window === 'undefined') return;
  initialized = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID, { anonymize_ip: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(MEASUREMENT_ID)}`;
  document.head.appendChild(script);
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>,
  dedupeKey?: string
): void {
  if (!MEASUREMENT_ID || typeof window === 'undefined' || !window.gtag) return;
  if (dedupeKey) {
    if (sentEvents.has(dedupeKey)) return;
    sentEvents.add(dedupeKey);
  }
  window.gtag('event', eventName, params ?? {});
}
