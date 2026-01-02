<template>
  <img
      :src="src"
      :alt="alt"
      :class="['pointer-events-none', customClass]"
      loading="lazy"
      decoding="async"
  />
</template>

<script setup lang="ts">
defineProps<{
  src: string
  alt?: string
  customClass?: string
}>()
</script>
