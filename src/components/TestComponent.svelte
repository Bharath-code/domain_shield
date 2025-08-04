<script>
const _count = 0;
</script>

<div class="p-4 bg-primary-50 rounded-lg">
  <h2 class="text-xl font-display font-semibold text-primary-900 mb-2">
    Svelte 5 Test Component
  </h2>
  <p class="text-primary-700 mb-4">Count: {count}</p>
  <button
    class="btn-primary"
    onclick={() => count++}
  >
    Increment
  </button>
</div>