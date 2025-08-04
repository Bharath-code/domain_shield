// Waitlist Contact Interface
export interface WaitlistContact {
  id?: string;
  email: string;
  source: 'hero' | 'footer' | 'modal' | 'pricing';
  created_at?: string;
  updated_at?: string;
}

// Analytics Event Interface
export interface AnalyticsEvent {
  event_name: string;
  user_id?: string;
  session_id?: string;
  timestamp?: Date;
  properties: Record<string, any>;
  page_url?: string;
  referrer?: string;
}

// Component Props Interfaces
export interface EmailCaptureFormProps {
  placeholder?: string;
  ctaText?: string;
  microcopy?: string;
  source: 'hero' | 'footer' | 'modal' | 'pricing';
  onSubmit?: (email: string) => Promise<void>;
  onSuccess?: (contact: WaitlistContact) => void;
  onError?: (error: Error) => void;
}

export interface NavigationProps {
  sticky?: boolean;
  height?: '80px' | '60px';
  logo: {
    src: string;
    alt: string;
    height: string;
  };
  links: NavigationLink[];
  cta: CTAButton;
}

export interface NavigationLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface CTAButton {
  text: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export interface HeroSectionProps {
  headline: string;
  subheadline: string;
  supportText: string;
  trustBadges: TrustBadge[];
  emailForm: EmailCaptureFormProps;
}

export interface TrustBadge {
  icon: string;
  label: string;
  description?: string;
}

// Domain Check Result (keeping for future use)
export interface DomainCheckResult {
  domain: string;
  status: 'protected' | 'risk' | 'urgent';
  expiryDate?: string;
  daysUntilExpiry?: number;
}

// Error Types
export interface ValidationError {
  field: string;
  message: string;
  code: string;
}

export interface ApiError {
  message: string;
  code: string;
  details?: any;
}
