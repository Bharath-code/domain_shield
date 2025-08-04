import posthog from 'posthog-js';
import type { AnalyticsEvent } from '../types';

const posthogKey = import.meta.env.PUBLIC_POSTHOG_KEY;
const posthogHost = import.meta.env.PUBLIC_POSTHOG_HOST || 'https://app.posthog.com';

// Initialize PostHog
if (typeof window !== 'undefined' && posthogKey) {
  posthog.init(posthogKey, {
    api_host: posthogHost,
    capture_pageview: false, // We'll handle this manually
    loaded: (posthog) => {
      if (import.meta.env.DEV) posthog.debug();
    },
  });
}

export { posthog };

/**
 * Track landing page view with UTM parameters and referrer
 */
export function trackLandingView(additionalProperties: Record<string, any> = {}): void {
  if (typeof window === 'undefined' || !posthogKey) return;

  const urlParams = new URLSearchParams(window.location.search);
  const properties: Record<string, any> = {
    page_url: window.location.href,
    referrer: document.referrer || 'direct',
    utm_source: urlParams.get('utm_source'),
    utm_medium: urlParams.get('utm_medium'),
    utm_campaign: urlParams.get('utm_campaign'),
    utm_term: urlParams.get('utm_term'),
    utm_content: urlParams.get('utm_content'),
    timestamp: new Date().toISOString(),
    ...additionalProperties,
  };

  // Remove null/undefined UTM parameters
  Object.keys(properties).forEach((key) => {
    if (properties[key] === null || properties[key] === undefined) {
      delete properties[key];
    }
  });

  posthog.capture('ds_landing_view', properties);
}

/**
 * Track email capture submission
 */
export function trackEmailCapture(
  email: string,
  source: 'hero' | 'footer' | 'modal' | 'pricing',
  success: boolean,
  error?: string
): void {
  if (typeof window === 'undefined' || !posthogKey) return;

  const emailDomain = email.split('@')[1] || 'unknown';

  posthog.capture('ds_email_capture_submit', {
    source,
    email_domain: emailDomain,
    success,
    error: error || null,
    timestamp: new Date().toISOString(),
    page_url: window.location.href,
  });
}

/**
 * Track hero CTA clicks
 */
export function trackHeroCTAClick(variant?: string): void {
  if (typeof window === 'undefined' || !posthogKey) return;

  posthog.capture('ds_hero_cta_click', {
    variant: variant || 'default',
    timestamp: new Date().toISOString(),
    page_url: window.location.href,
  });
}

/**
 * Track scroll depth milestones
 */
export function trackScrollDepth(percentage: 25 | 50 | 75 | 100): void {
  if (typeof window === 'undefined' || !posthogKey) return;

  posthog.capture('ds_scroll_depth', {
    percentage,
    timestamp: new Date().toISOString(),
    page_url: window.location.href,
  });
}

/**
 * Track domain checker interactions
 */
export function trackDomainCheck(domain: string, status: string, daysUntilExpiry?: number): void {
  if (typeof window === 'undefined' || !posthogKey) return;

  const domainTLD = domain.split('.').pop() || 'unknown';

  posthog.capture('ds_domain_check', {
    domain_tld: domainTLD,
    status,
    days_until_expiry: daysUntilExpiry,
    timestamp: new Date().toISOString(),
    page_url: window.location.href,
  });
}

/**
 * Track pricing section interactions
 */
export function trackPricingView(plan?: string): void {
  if (typeof window === 'undefined' || !posthogKey) return;

  posthog.capture('ds_pricing_view', {
    plan: plan || 'default',
    timestamp: new Date().toISOString(),
    page_url: window.location.href,
  });
}

/**
 * Track FAQ interactions
 */
export function trackFAQClick(question: string): void {
  if (typeof window === 'undefined' || !posthogKey) return;

  posthog.capture('ds_faq_click', {
    question,
    timestamp: new Date().toISOString(),
    page_url: window.location.href,
  });
}

/**
 * Generic event tracking with proper typing
 */
export function trackEvent(eventName: string, properties: Record<string, any> = {}): void {
  if (typeof window === 'undefined' || !posthogKey) return;

  const eventData: AnalyticsEvent = {
    event_name: eventName,
    properties: {
      timestamp: new Date().toISOString(),
      page_url: window.location.href,
      ...properties,
    },
  };

  posthog.capture(eventName, eventData.properties);
}

/**
 * Set up scroll depth tracking
 */
export function setupScrollTracking(): (() => void) | undefined {
  if (typeof window === 'undefined' || !posthogKey) return;

  const milestones = [25, 50, 75, 100];
  const tracked = new Set<number>();

  const handleScroll = () => {
    const scrollPercent = Math.round(
      (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
    );

    milestones.forEach((milestone) => {
      if (scrollPercent >= milestone && !tracked.has(milestone)) {
        tracked.add(milestone);
        trackScrollDepth(milestone as 25 | 50 | 75 | 100);
      }
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });

  // Clean up function
  return () => {
    window.removeEventListener('scroll', handleScroll);
  };
}

/**
 * Identify user for better tracking
 */
export function identifyUser(userId: string, properties: Record<string, any> = {}): void {
  if (typeof window === 'undefined' || !posthogKey) return;

  posthog.identify(userId, properties);
}
