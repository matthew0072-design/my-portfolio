<template>
  <div class="relative group flex flex-col items-center transition-transform duration-300 hover:scale-110">
    <div class="relative">
      <!-- Icon with responsive sizing -->
      <MattSvg
          :src="icon"
          custom-class="size-12 sm:size-14 md:size-16 transition-all duration-300"
      />

      <!-- Hover glow effect -->
      <div class="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300
        dark:bg-purple-500/20 bg-purple-400/20 blur-xl -z-10"></div>
    </div>

    <!-- Tooltip -->
    <span class="tooltip">{{ label }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  icon: string
  label: string
}>()
</script>

<style scoped>
.tooltip {
  position: absolute;
  bottom: -2rem;
  padding: 0.375rem 0.625rem;
  font-size: 0.75rem;
  white-space: nowrap;
  border-radius: 0.375rem;
  opacity: 0;
  transform: translateY(0.25rem);
  transition: all 0.3s ease;
  pointer-events: none;
  z-index: 10;
}

/* Dark mode tooltip */
.dark .tooltip {
  color: white;
  background: rgba(0, 0, 0, 0.9);
  border: 1px solid rgba(139, 92, 246, 0.3);
}

/* Light mode tooltip */
.tooltip {
  color: white;
  background: rgba(30, 30, 30, 0.95);
  border: 1px solid rgba(168, 85, 247, 0.2);
}

.group:hover .tooltip {
  opacity: 1;
  transform: translateY(0);
}

/* Mobile: smaller tooltips */
@media (max-width: 640px) {
  .tooltip {
    font-size: 0.625rem;
    padding: 0.25rem 0.5rem;
    bottom: -1.75rem;
  }
}
</style>