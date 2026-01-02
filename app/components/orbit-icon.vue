
<template>
  <div class="w-20 h-20 rounded-full
    dark:bg-gray-800/80 bg-white/80
    backdrop-blur-sm
    dark:border-gray-700 border-purple-200
    border
    dark:shadow-lg shadow-md
    dark:shadow-purple-500/20 shadow-purple-300/30
    flex items-center justify-center
    transition-colors duration-300">
    <MattSvg :src="icon" custom-class="h-10 w-10" />
  </div>
</template>

<script setup>
defineProps({
  icon: String
})
</script>