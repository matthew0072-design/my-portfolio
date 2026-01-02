
<template>
  <div class="absolute inset-0 overflow-hidden pointer-events-none">
    <!-- Base Gradient -->
    <div class="absolute inset-0 bg-gradient-to-b from-[#05040c] via-[#0b0620] to-[#05040c]" />

    <!-- Stars -->
    <ClientOnly>
      <VueParticles
          class="absolute inset-0 z-0"
          :particles-init="particlesInit"
          :options="particlesOptions"
      />
    </ClientOnly>

    <!-- Light Core -->
    <div
        class="absolute left-1/2 top-[-35%]
             w-[900px] h-[900px]
             rounded-full blur-3xl
             bg-[radial-gradient(circle_at_center,
               rgba(192,132,252,0.9),
               rgba(168,85,247,0.5),
               rgba(88,28,135,0.25),
               transparent_70%)]"
        :style="lightStyle"
    />

    <!-- Orbital Grid -->
    <div class="absolute inset-0 flex items-center justify-center" :style="gridStyle">
      <div class="orbit orbit-lg" />
      <div class="orbit orbit-md" />
      <div class="orbit orbit-sm" />
    </div>

    <!-- Vignette -->
    <div class="absolute inset-0 bg-black/30" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { loadSlim } from '@tsparticles/slim'
import type { Engine } from '@tsparticles/engine'

const particlesInit = async (engine: Engine) => {
  await loadSlim(engine)
}

const particlesOptions = {
  fullScreen: { enable: false },
  style: { width: '100%', height: '100%' },
  fpsLimit: 60,
  particles: {
    number: { value: 140, density: { enable: true } },
    opacity: { value: { min: 0.03, max: 0.2 } },
    size: { value: { min: 0.3, max: 1 } },
    move: { enable: true, speed: 0.15, direction: 'bottom' }
  },
  detectRetina: true
}

/* Parallax */
const mouseX = ref(0)
const mouseY = ref(0)

const handleMove = (e: MouseEvent) => {
  mouseX.value = (e.clientX / window.innerWidth - 0.5) * 2
  mouseY.value = (e.clientY / window.innerHeight - 0.5) * 2
}

onMounted(() => {
  if (window.innerWidth > 768) {
    window.addEventListener('mousemove', handleMove)
  }
})

onUnmounted(() => {
  window.removeEventListener('mousemove', handleMove)
})

const lightStyle = computed(() => ({
  transform: `translate(-50%, calc(-50% + ${mouseY.value * 30}px))`
}))

const gridStyle = computed(() => ({
  transform: `translate(${mouseX.value * 15}px, ${mouseY.value * 15}px)`
}))
</script>

<style scoped>
.orbit {
  position: absolute;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.05);
}
.orbit-lg { width: 520px; height: 520px }
.orbit-md { width: 360px; height: 360px }
.orbit-sm { width: 220px; height: 220px }
</style>
