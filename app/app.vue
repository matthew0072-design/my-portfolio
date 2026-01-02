<template>
  <div class="relative min-h-screen dark:bg-gradient-to-b dark:from-[#0a0a1f] dark:via-[#1a0a2e] dark:to-[#0a0a1f] bg-gradient-to-b from-[#f8f9ff] via-[#f0f4ff] to-[#faf9ff] overflow-hidden">
    <!-- tsParticles Background -->
    <div id="tsparticles" class="absolute inset-0"></div>
    <!-- Glowing Orb Effect -->
    <div class="absolute top-1/4 right-1/4 w-96 h-96 dark:bg-purple-600 bg-purple-200 rounded-full blur-[120px] dark:opacity-30 opacity-20 animate-pulse"></div>
    <div class="absolute top-1/3 right-1/3 w-64 h-64 dark:bg-blue-500 bg-blue-200 rounded-full blur-[100px] dark:opacity-20 opacity-30 animate-pulse" style="animation-delay: 1s;"></div>

    <!-- Navigation -->
    <div class="w-full h-16 fixed top-0 shadow-lg backdrop-blur-md dark:shadow-[#2A0E61]/50 shadow-purple-200/50 dark:lg:bg-[#03001466] lg:bg-white/70 dark:bg-[#7042f8] bg-white z-50 md:px-10">
    <Navigation />
    </div>
    <HeroSection />
    <ShortInfo />
    <Projects />
    <Experience />
    <Footer />
  </div>
</template>

<script setup lang="ts">
import Experience from "~/components/experience.vue";
const colorMode = useColorMode();
const particlesLoaded = ref(false)
const loadParticles = async () => {
  const { tsParticles } = await import('@tsparticles/engine')
  const { loadSlim } = await import('@tsparticles/slim')

  await loadSlim(tsParticles)

  await tsParticles.load({
    id: "tsparticles",
    options: {
      background: {
        color: {
          value: 'transparent',
        },
      },
      fpsLimit: 60,
      particles: {
        color: {
          value: colorMode.value === 'dark' ? ['#8b5cf6', '#3b82f6', '#6366f1'] : ['#a78bfa', '#60a5fa', '#818cf8'],
        },
        links: {
          color: colorMode.value === 'dark' ? '#8b5cf6' : '#c4b5fd',
          distance: 100,
          enable: true,
          opacity: colorMode.value === 'dark' ? 0.2 : 0.3,
          width: 1,
        },
        move: {
          enable: true,
          speed: 1,
          direction: 'none',
          random: false,
          straight: false,
          outModes: {
            default: 'bounce',
          },
        },
        number: {
          value: 700,
          density: {
            enable: true,
          },
        },
        opacity: {
          value: colorMode.value === 'dark' ? { min: 0.1, max: 0.5 } : { min: 0.2, max: 0.6 },
        },
        shape: {
          type: 'circle',
        },
        size: {
          value: { min: 1, max: 3 },
        },
      },
      detectRetina: true,
    }
  })

  particlesLoaded.value = true
}
onMounted(() => {
  console.log('Loading particles...')
  loadParticles()
})
watch(() => colorMode.value, () => {
  if (particlesLoaded.value) {
    // Reload particles with new colors
    setTimeout(loadParticles, 100)
  }
})
</script>

