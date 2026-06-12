<script>
  import EmailCaptureForm from './EmailCaptureForm.svelte';
  import { trackEvent } from '../utils/posthog';
  
  // Trust badges data
  const trustBadges = [
    {
      icon: 'ssl',
      label: 'SSL',
      description: 'Bank-level encryption'
    },
    {
      icon: 'soc2',
      label: 'SOC2',
      description: 'Security compliance'
    },
    {
      icon: 'gdpr',
      label: 'GDPR',
      description: 'Privacy compliant'
    },
    {
      icon: 'guarantee',
      label: '30-Day Guarantee',
      description: 'Money-back promise'
    }
  ];

  // Track hero view on mount
  import { onMount } from 'svelte';
  
  onMount(() => {
    trackEvent('ds_landing_view', {
      section: 'hero',
      utm_source: new URLSearchParams(window.location.search).get('utm_source'),
      referrer: document.referrer
    });
  });

  function handleEmailSuccess(contact) {
    trackEvent('ds_email_capture_submit', {
      source: 'hero',
      valid: true,
      email_domain: contact.email.split('@')[1]
    });
  }

  function handleEmailError(error) {
    trackEvent('ds_email_capture_submit', {
      source: 'hero',
      valid: false,
      error: error.message
    });
  }
</script>

<section class="relative bg-gradient-to-br from-blue-50 via-white to-indigo-50 pt-20 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
  <!-- Background decoration -->
  <div class="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10" aria-hidden="true"></div>
  
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
      
      <!-- Left Column: Content (60%) -->
      <div class="lg:col-span-3 text-center lg:text-left">
        
        <!-- Main Headlines -->
        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
          <span class="block">Your Domains Are</span>
          <span class="block text-red-600">Expiring Right Now</span>
        </h1>
        
        <h2 class="text-xl sm:text-2xl lg:text-3xl text-gray-700 font-medium mb-6">
          We catch them before they're gone forever
        </h2>
        
        <!-- Supporting Text -->
        <p class="text-lg text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
          2,847 domains protected today. Join them in 30 seconds.
        </p>
        
        <!-- Trust Badges Row -->
        <div class="flex flex-wrap justify-center lg:justify-start items-center gap-6 mb-8">
          {#each trustBadges as badge}
            <div class="flex items-center space-x-2 text-sm text-gray-600" title={badge.description}>
              <!-- Trust Badge Icons -->
              {#if badge.icon === 'ssl'}
                <svg class="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd" />
                </svg>
              {:else if badge.icon === 'soc2'}
                <svg class="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fill-rule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                </svg>
              {:else if badge.icon === 'gdpr'}
                <svg class="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd" />
                </svg>
              {:else if badge.icon === 'guarantee'}
                <svg class="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                </svg>
              {/if}
              <span class="font-medium">{badge.label}</span>
            </div>
          {/each}
        </div>
        
        <!-- Desktop Email Form -->
        <div class="hidden lg:block">
          <EmailCaptureForm 
            id="hero-desktop"
            source="hero"
            placeholder="Enter your email to get protected"
            ctaText="Shield My Domains Now"
            microcopy="Takes 30 seconds • No credit card required"
            onSuccess={handleEmailSuccess}
            onError={handleEmailError}
          />
        </div>
        
      </div>
      
      <!-- Right Column: Interactive Elements (40%) -->
      <div class="lg:col-span-2">
        
        <!-- Domain Status Visualization -->
        <div class="bg-white rounded-2xl shadow-xl p-6 lg:p-8 border border-gray-100">
          <div class="text-center mb-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Domain Protection Status</h3>
            <p class="text-sm text-gray-600">See how many domains need protection</p>
          </div>
          
          <!-- Simulated Domain Status Cards -->
          <div class="space-y-4">
            <div class="flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg">
              <div class="flex items-center space-x-3">
                <div class="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <div>
                  <p class="font-medium text-red-900">example.com</p>
                  <p class="text-sm text-red-700">Expires in 3 days</p>
                </div>
              </div>
              <span class="text-xs font-medium text-red-800 bg-red-100 px-2 py-1 rounded-full">URGENT</span>
            </div>
            
            <div class="flex items-center justify-between p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div class="flex items-center space-x-3">
                <div class="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div>
                  <p class="font-medium text-yellow-900">mysite.org</p>
                  <p class="text-sm text-yellow-700">Expires in 28 days</p>
                </div>
              </div>
              <span class="text-xs font-medium text-yellow-800 bg-yellow-100 px-2 py-1 rounded-full">WARNING</span>
            </div>
            
            <div class="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
              <div class="flex items-center space-x-3">
                <div class="w-3 h-3 bg-green-500 rounded-full"></div>
                <div>
                  <p class="font-medium text-green-900">protected.net</p>
                  <p class="text-sm text-green-700">Expires in 247 days</p>
                </div>
              </div>
              <span class="text-xs font-medium text-green-800 bg-green-100 px-2 py-1 rounded-full">SAFE</span>
            </div>
          </div>
          
          <!-- Call to Action -->
          <div class="mt-6 pt-6 border-t border-gray-100">
            <p class="text-center text-sm text-gray-600 mb-4">
              Don't let your domains expire like <span class="font-semibold text-red-600">47,000 did yesterday</span>
            </p>
            <a 
              href="#get-started" 
              class="block w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg text-center transition-colors duration-200 focus:ring-4 focus:ring-primary-200 focus:outline-none"
            >
              Start Protecting Now
            </a>
          </div>
        </div>
        
      </div>
      
    </div>
    
    <!-- Mobile Email Form -->
    <div class="lg:hidden mt-12">
      <EmailCaptureForm 
        id="hero-mobile"
        source="hero"
        placeholder="Enter your email to get protected"
        ctaText="Shield My Domains Now"
        microcopy="Takes 30 seconds • No credit card required"
        onSuccess={handleEmailSuccess}
        onError={handleEmailError}
      />
    </div>
    
  </div>
</section>

<style>
  /* Grid background pattern */
  .bg-grid-slate-100 {
    background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgb(148 163 184 / 0.05)'%3e%3cpath d='m0 .5h32m-32 32v-32'/%3e%3c/svg%3e");
  }
  
  /* Responsive typography adjustments */
  @media (max-width: 640px) {
    h1 {
      font-size: 2rem;
      line-height: 1.1;
    }
    
    h2 {
      font-size: 1.25rem;
    }
  }
  
  /* Animation for urgent status indicator */
  @keyframes pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
  
  .animate-pulse {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }
  
  /* Respect reduced motion preferences */
  @media (prefers-reduced-motion: reduce) {
    .animate-pulse {
      animation: none;
    }
  }
</style>