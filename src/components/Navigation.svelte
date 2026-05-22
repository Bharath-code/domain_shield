<script>
import { onMount } from 'svelte';

let mobileMenuOpen = false;
let scrolled = false;

onMount(() => {
  const handleScroll = () => {
    scrolled = window.scrollY > 10;
  };

  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
});

function toggleMobileMenu() {
  mobileMenuOpen = !mobileMenuOpen;
}

function closeMobileMenu() {
  mobileMenuOpen = false;
}

const navigationLinks = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Success Stories', href: '#success-stories' },
  { label: 'Questions', href: '#questions' },
];
</script>

<!-- Desktop Navigation -->
<nav class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 {scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent'}">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between h-20">
      <!-- Logo -->
      <div class="flex items-center">
        <a href="/" class="flex items-center space-x-2 group focus-visible:ring-2 focus-visible:ring-primary-500 focus:outline-none rounded-sm" aria-label="DomainShield Home">
          <!-- Shield Icon SVG -->
          <svg 
            width="32" 
            height="32" 
            viewBox="0 0 32 32" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            class="transition-transform duration-200 group-hover:scale-105"
            aria-hidden="true"
          >
            <path 
              d="M16 2L6 7V14C6 21.5 10.84 28.54 16 30C21.16 28.54 26 21.5 26 14V7L16 2Z" 
              fill="#2563eb" 
              stroke="#1d4ed8" 
              stroke-width="1"
            />
            <path 
              d="M16 6L10 9V14C10 19.5 12.84 24.54 16 26C19.16 24.54 22 19.5 22 14V9L16 6Z" 
              fill="#3b82f6"
            />
            <circle cx="16" cy="14" r="3" fill="white" />
          </svg>
          <span class="text-xl font-display font-bold text-gray-900 group-hover:text-primary-600 transition-colors duration-200">
            DomainShield
          </span>
        </a>
      </div>

      <!-- Desktop Navigation Links -->
      <div class="hidden md:flex items-center space-x-8">
        {#each navigationLinks as link}
          <a 
            href={link.href}
            class="text-gray-700 hover:text-primary-600 font-medium transition-colors duration-200 relative group focus-visible:ring-2 focus-visible:ring-primary-500 focus:outline-none rounded-sm"
          >
            {link.label}
            <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-600 transition-all duration-200 group-hover:w-full group-focus-visible:w-full"></span>
          </a>
        {/each}
      </div>

      <!-- Desktop CTA Button -->
      <div class="hidden md:flex">
        <a 
          href="#get-started"
          class="btn-primary focus:ring-4 focus:ring-primary-200 focus:outline-none"
          aria-label="Get Protected - Start protecting your domains"
        >
          Get Protected
        </a>
      </div>

      <!-- Mobile Menu Button -->
      <div class="md:hidden">
        <button
          type="button"
          class="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500 transition-colors duration-200 min-w-[44px] min-h-[44px]"
          aria-controls="mobile-menu"
          aria-expanded={mobileMenuOpen}
          onclick={toggleMobileMenu}
          aria-label="Toggle navigation menu"
        >
          <span class="sr-only">Open main menu</span>
          <!-- Hamburger Icon -->
          <svg 
            class="block h-6 w-6 transition-transform duration-200 {mobileMenuOpen ? 'rotate-90' : ''}" 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
            aria-hidden="true"
          >
            {#if !mobileMenuOpen}
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            {:else}
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            {/if}
          </svg>
        </button>
      </div>
    </div>
  </div>

  <!-- Mobile Menu -->
  <div 
    class="md:hidden transition-all duration-300 ease-in-out {mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}"
    id="mobile-menu"
  >
    <div class="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-md shadow-lg">
      {#each navigationLinks as link}
        <a
          href={link.href}
          class="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition-colors duration-200 min-h-[44px] flex items-center focus-visible:ring-2 focus-visible:ring-primary-500 focus:outline-none"
          onclick={closeMobileMenu}
        >
          {link.label}
        </a>
      {/each}
    </div>
  </div>
</nav>

<!-- Mobile Sticky Bottom CTA -->
<div class="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 px-4 py-3 shadow-lg">
  <a 
    href="#get-started"
    class="block w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg text-center transition-colors duration-200 focus:ring-4 focus:ring-primary-200 focus:outline-none"
    aria-label="Get Protected - Start protecting your domains"
  >
    Get Protected
  </a>
</div>

<style>
  /* Ensure smooth animations */
  .transition-all {
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  /* Custom backdrop blur for better browser support */
  .backdrop-blur-md {
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }
  
  /* Ensure mobile menu doesn't interfere with content */
  @media (max-width: 768px) {
    body {
      padding-bottom: 80px; /* Account for sticky bottom CTA */
    }
  }

  /* Respect prefers-reduced-motion for accessibility */
  @media (prefers-reduced-motion: reduce) {
    .transition-all,
    .transition-transform,
    .transition-colors {
      transition: none !important;
    }
    
    .group-hover\:scale-105:hover {
      transform: none !important;
    }
    
    .hover\:scale-105:hover {
      transform: none !important;
    }
  }
</style>