<script>
  import { createEventDispatcher } from 'svelte';
  import { validateEmailRealtime, getEmailSuggestions } from '../utils/validation';
  import { captureEmail } from '../utils/supabase';
  import { trackEvent } from '../utils/posthog';
  
  // Props
  export let placeholder = 'Enter your email';
  export let ctaText = 'Get Protected';
  export let microcopy = 'Takes 30 seconds • No credit card required';
  export let source = 'hero';
  export let onSuccess = null;
  export let onError = null;
  
  // Component state
  let email = '';
  let loading = false;
  let success = false;
  let error = '';
  let suggestions = [];
  let showSuggestions = false;
  let validationTimeout;
  
  // Create event dispatcher
  const dispatch = createEventDispatcher();
  
  // Real-time email validation with debouncing
  function validateEmail() {
    clearTimeout(validationTimeout);
    
    if (!email.trim()) {
      error = '';
      suggestions = [];
      showSuggestions = false;
      return;
    }
    
    validationTimeout = setTimeout(() => {
      const validation = validateEmailRealtime(email);
      
      if (!validation.isValid && email.length > 3) {
        error = validation.errors[0]?.message || 'Invalid email';
        suggestions = validation.suggestions || [];
        showSuggestions = suggestions.length > 0;
      } else {
        error = '';
        suggestions = [];
        showSuggestions = false;
      }
    }, 300);
  }
  
  // Handle email input changes
  function handleEmailInput(event) {
    email = event.target.value;
    success = false; // Reset success state when user types
    validateEmail();
  }
  
  // Apply suggestion
  function applySuggestion(suggestion) {
    email = suggestion;
    error = '';
    suggestions = [];
    showSuggestions = false;
    
    // Focus back on input for better UX
    const input = document.querySelector(`input[data-source="${source}"]`);
    if (input) input.focus();
  }
  
  // Handle form submission
  async function handleSubmit(event) {
    event.preventDefault();
    
    if (loading || success) return;
    
    // Final validation
    const validation = validateEmailRealtime(email);
    if (!validation.isValid) {
      error = validation.errors[0]?.message || 'Please enter a valid email';
      return;
    }
    
    loading = true;
    error = '';
    
    try {
      // Track form submission attempt
      trackEvent('ds_email_capture_attempt', {
        source,
        email_domain: email.split('@')[1]
      });
      
      const result = await captureEmail(email, source);
      
      if (result.error) {
        if (result.error.code === 'EMAIL_EXISTS') {
          error = "You're already on the list! Check your email.";
          success = true; // Show success state even for existing emails
        } else {
          error = result.error.message || 'Something went wrong. Please try again.';
        }
        
        // Track error
        trackEvent('ds_email_capture_error', {
          source,
          error_code: result.error.code,
          error_message: result.error.message
        });
        
        if (onError) {
          onError(new Error(result.error.message));
        }
      } else {
        // Success!
        success = true;
        error = '';
        
        // Track successful capture
        trackEvent('ds_email_capture_submit', {
          source,
          valid: true,
          email_domain: email.split('@')[1]
        });
        
        // Call success callback
        if (onSuccess && result.data) {
          onSuccess(result.data);
        }
        
        // Dispatch success event
        dispatch('success', { contact: result.data });
        
        // Clear form after delay
        setTimeout(() => {
          email = '';
          success = false;
        }, 5000);
      }
    } catch (err) {
      error = 'Network error. Please check your connection and try again.';
      
      trackEvent('ds_email_capture_error', {
        source,
        error_code: 'NETWORK_ERROR',
        error_message: err.message
      });
      
      if (onError) {
        onError(err);
      }
    } finally {
      loading = false;
    }
  }
  
  // Handle Enter key in suggestions
  function handleSuggestionKeydown(event, suggestion) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      applySuggestion(suggestion);
    }
  }
</script>

<div class="w-full max-w-md mx-auto">
  <form on:submit={handleSubmit} class="space-y-4">
    
    <!-- Email Input with Validation -->
    <div class="relative flex flex-col items-start">
      <label for="email-input-{source}" class="text-sm font-medium text-gray-700 mb-1 ml-1">
        Email address <span class="text-red-500">*</span>
      </label>
      <div class="relative w-full">
        <input
          id="email-input-{source}"
          type="email"
          bind:value={email}
          on:input={handleEmailInput}
          data-source={source}
          placeholder={placeholder}
          disabled={loading || success}
          class="w-full px-4 py-3 text-lg border-2 rounded-lg transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-primary-200 disabled:opacity-50 disabled:cursor-not-allowed
            {error ? 'border-red-300 focus:border-red-500' : success ? 'border-green-300 focus:border-green-500' : 'border-gray-300 focus:border-primary-500'}
            {success ? 'bg-green-50' : 'bg-white'}"
          aria-describedby={error ? `${source}-error` : success ? `${source}-success` : `${source}-help`}
          aria-invalid={error ? 'true' : 'false'}
          required
        />
        
        <!-- Success Icon -->
        {#if success}
          <div class="absolute inset-y-0 right-0 flex items-center pr-3">
            <svg class="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
          </div>
        {/if}
        
        <!-- Loading Spinner -->
        {#if loading}
          <div class="absolute inset-y-0 right-0 flex items-center pr-3">
            <svg class="w-5 h-5 text-primary-500 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
        {/if}
      </div>
      
      <!-- Email Suggestions -->
      {#if showSuggestions && suggestions.length > 0}
        <div class="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg">
          <div class="p-2">
            <p class="text-xs text-gray-600 mb-2">Did you mean:</p>
            {#each suggestions as suggestion}
              <button
                type="button"
                class="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded transition-colors duration-150 focus:outline-none focus:bg-gray-100"
                on:click={() => applySuggestion(suggestion)}
                on:keydown={(e) => handleSuggestionKeydown(e, suggestion)}
              >
                {suggestion}
              </button>
            {/each}
          </div>
        </div>
      {/if}
    </div>
    
    <!-- Submit Button -->
    <button
      type="submit"
      disabled={loading || success || !!error}
      class="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-primary-200 transform hover:scale-[1.02] active:scale-[0.98]"
      aria-describedby={`${source}-button-help`}
    >
      {#if loading}
        <span class="flex items-center justify-center">
          <svg class="w-5 h-5 mr-2 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Joining...
        </span>
      {:else if success}
        <span class="flex items-center justify-center">
          <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
          </svg>
          Welcome to the shield! 🛡️
        </span>
      {:else}
        {ctaText}
      {/if}
    </button>
    
    <!-- Microcopy -->
    {#if microcopy && !success}
      <p id="{source}-help" class="text-sm text-gray-600 text-center">
        {microcopy}
      </p>
    {/if}
    
    <!-- Error Message -->
    {#if error}
      <div id="{source}-error" class="flex items-start space-x-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3" role="alert">
        <svg class="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
        </svg>
        <span>{error}</span>
      </div>
    {/if}
    
    <!-- Success Message -->
    {#if success}
      <div id="{source}-success" class="flex items-start space-x-2 text-sm text-green-600 bg-green-50 border border-green-200 rounded-lg p-3" role="status">
        <svg class="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
        </svg>
        <span>You're now protected! Check your email for next steps.</span>
      </div>
    {/if}
    
  </form>
</div>

<style>
  /* Custom focus styles for better accessibility */
  input:focus {
    box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
  }
  
  /* Smooth transitions for all interactive elements */
  input, button {
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  /* Loading spinner animation */
  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  .animate-spin {
    animation: spin 1s linear infinite;
  }
  
  /* Button hover and active states */
  button:not(:disabled):hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
  
  button:not(:disabled):active {
    transform: translateY(0);
  }
  
  /* Respect reduced motion preferences */
  @media (prefers-reduced-motion: reduce) {
    .animate-spin {
      animation: none;
    }
    
    button:not(:disabled):hover {
      transform: none;
    }
    
    button:not(:disabled):active {
      transform: none;
    }
    
    input, button {
      transition: none;
    }
  }
  
  /* High contrast mode support */
  @media (prefers-contrast: high) {
    input {
      border-width: 2px;
    }
    
    button {
      border: 2px solid transparent;
    }
    
    button:focus {
      border-color: currentColor;
    }
  }
</style>