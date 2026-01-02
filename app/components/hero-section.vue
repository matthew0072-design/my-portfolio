<template>
  <div id="about" class="relative z-10 container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 pt-16 md:pt-20">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-center">
      <!-- Left Content -->
      <div data-aos="fade-right"
           data-aos-delay="100" class="flex flex-col gap-2 py-2 px-2 md:px-4 opacity-[0.9] order-2 lg:order-1">
        <!-- Badge -->
        <div  data-aos="zoom-in"
              data-aos-delay="200" class="w-full sm:max-w-72 inline-flex items-center space-x-2 px-4 py-2
          dark:border-[#7042f88b] border-purple-200
          dark:bg-white/5 bg-purple-50/60
          rounded-full backdrop-blur-sm mb-4 md:mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
               aria-hidden="true" data-slot="icon"
               class="dark:text-[#b49bff] text-purple-500 mr-[10px] h-4 w-4 md:h-5 md:w-5">
            <path fill-rule="evenodd" d="M9 4.5a.75.75 0 0 1 .721.544l.813 2.846a3.75 3.75 0 0 0 2.576 2.576l2.846.813a.75.75 0 0 1 0 1.442l-2.846.813a3.75 3.75 0 0 0-2.576 2.576l-.813 2.846a.75.75 0 0 1-1.442 0l-.813-2.846a3.75 3.75 0 0 0-2.576-2.576l-2.846-.813a.75.75 0 0 1 0-1.442l2.846-.813A3.75 3.75 0 0 0 7.466 7.89l.813-2.846A.75.75 0 0 1 9 4.5ZM18 1.5a.75.75 0 0 1 .728.568l.258 1.036c.236.94.97 1.674 1.91 1.91l1.036.258a.75.75 0 0 1 0 1.456l-1.036.258c-.94.236-1.674.97-1.91 1.91l-.258 1.036a.75.75 0 0 1-1.456 0l-.258-1.036a2.625 2.625 0 0 0-1.91-1.91l-1.036-.258a.75.75 0 0 1 0-1.456l1.036-.258a2.625 2.625 0 0 0 1.91-1.91l.258-1.036A.75.75 0 0 1 18 1.5ZM16.5 15a.75.75 0 0 1 .712.513l.394 1.183c.15.447.5.799.948.948l1.183.395a.75.75 0 0 1 0 1.422l-1.183.395c-.447.15-.799.5-.948.948l-.395 1.183a.75.75 0 0 1-1.422 0l-.395-1.183a1.5 1.5 0 0 0-.948-.948l-1.183-.395a.75.75 0 0 1 0-1.422l1.183-.395c.447-.15.799-.5.948-.948l.395-1.183A.75.75 0 0 1 16.5 15Z" clip-rule="evenodd"></path>
          </svg>
          <span class="text-xs md:text-sm bg-gradient-to-r
            dark:from-purple-400 dark:to-blue-400
            from-purple-600 to-blue-600
            bg-clip-text text-transparent">
            Fullstack Developer Portfolio
          </span>
        </div>

        <!-- Heading -->
        <div class="mb-4 md:mb-6" data-aos="fade-up"
             data-aos-delay="300">
          <h1 class="text-4xl sm:text-5xl md:text-6xl font-bold mb-2 md:mb-4">
            <span class="dark:text-white text-gray-900">Building </span>
            <span class="bg-gradient-to-r
              dark:from-purple-500 dark:to-cyan-500
              from-purple-600 to-cyan-600
              bg-clip-text text-transparent block sm:inline">amazing</span>
          </h1>
          <div class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
            <span class="dark:text-purple-400 text-purple-600 font-medium">
              {{ displayText }}
              <span class="animate-blink">|</span>
            </span>
          </div>
        </div>

        <!-- Description -->
        <p data-aos="fade-up"
           data-aos-delay="400" class="dark:text-gray-400 text-gray-700 text-base sm:text-lg leading-relaxed max-w-full lg:max-w-xl my-4 md:my-5">
          I'm Fagoroye Ayobami Matthew, but everybody calls Mattscript. A fullstack web developer specializing in JavaScript and complete web solutions. My journey began with intensive training in 2020, leading to professional development experience starting January 2022.
          I thrive on challenging projects where I can solve complex problems and create exceptional user experiences. My approach combines technical precision with creative problem-solving to deliver robust, user-friendly applications.
        </p>

        <!-- Mobile Only - Shortened Description -->
        <p data-aos="fade-up"
           data-aos-delay="450" class="dark:text-gray-400 text-gray-700 text-base leading-relaxed my-4 md:hidden">
          Passionate about continuous learning, I'm always eager to tackle new technologies and methodologies. Ready to bring my fullstack expertise to your team and build outstanding digital solutions.
        </p>

        <!-- Enhanced CTA Button -->
        <a data-aos="zoom-in"
           data-aos-delay="500" href="https://wa.me/2348160696670?text=Hi%20Matt,%20I%20found%20your%20portfolio"
           target="_blank"
           class="group relative mt-2 sm:mt-4 w-full sm:w-auto sm:max-w-[200px] overflow-hidden rounded-lg transition-all duration-300 hover:scale-105">
          <!-- Animated gradient background -->
          <div class="absolute inset-0 bg-gradient-to-r
            dark:from-purple-600 dark:via-cyan-500 dark:to-purple-600
            from-purple-500 via-cyan-400 to-purple-500
            animate-gradient-x opacity-90 group-hover:opacity-100"></div>

          <!-- Button content -->
          <div class="relative flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3">
            <span class="text-white font-semibold text-sm sm:text-base">Contact Me!</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                 class="text-white transition-transform group-hover:translate-x-1 sm:w-5 sm:h-5">
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </div>

          <!-- Glow effect -->
          <div class="absolute inset-0 rounded-lg
            dark:shadow-[0_0_20px_rgba(139,92,246,0.5)] dark:group-hover:shadow-[0_0_30px_rgba(139,92,246,0.7)]
            shadow-[0_0_20px_rgba(168,85,247,0.4)] group-hover:shadow-[0_0_30px_rgba(168,85,247,0.6)]
            transition-all duration-300"></div>
        </a>
      </div>

      <!-- Right Content - Tech Stack Icons -->
      <div
          data-aos="fade-left"
          data-aos-delay="200"
          class="relative h-[370px] sm:h-[400px] md:h-[500px] lg:h-[600px] flex justify-center items-center order-1 lg:order-2 mb-8 lg:mb-0">
        <!-- Orbiting Tech Icons -->
        <div class="absolute inset-0 flex items-center justify-center">
          <!-- Center -->
          <div class="absolute z-10 w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full
            dark:bg-gradient-to-br dark:from-purple-500/30 dark:to-blue-500/30
            bg-gradient-to-br from-purple-300/40 to-blue-300/40
            backdrop-blur-md
            dark:border-purple-500/40 border-purple-300/60
            border
            flex items-center justify-center">
            <MattSvg :src="icons.js" custom-class="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12" />
          </div>

          <!-- Orbit container - responsive sizing from second code -->
          <div class="absolute w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] md:w-[400px] md:h-[400px] lg:w-[420px] lg:h-[420px] animate-orbit">
            <!-- TOP (0°) -->
            <div  class="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <OrbitIcon :icon="icons.vuejs" size="responsive" />
            </div>

            <!-- TOP-RIGHT (45°) -->
            <div class="absolute top-[14.6%] right-0 -translate-y-1/2" >
              <OrbitIcon :icon="icons.nuxt" size="responsive" />
            </div>

            <!-- RIGHT (90°) -->
            <div class="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2">
              <OrbitIcon :icon="icons.ts" size="responsive" />
            </div>

            <!-- BOTTOM-RIGHT (135°) -->
            <div class="absolute bottom-[14.6%] right-[14.6%] translate-x-1/2 translate-y-1/2" >
              <OrbitIcon :icon="icons.firebase" size="responsive" />
            </div>

            <!-- BOTTOM (180°) -->
            <div class="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
              <OrbitIcon :icon="colorMode.preference === 'dark' ? icons.github : icons.githubLight" size="responsive" />
            </div>

            <!-- BOTTOM-LEFT (225°) -->
            <div class="absolute bottom-[14.6%] left-[14.6%] -translate-x-1/2 translate-y-1/2">
              <OrbitIcon :icon="icons.nestjs" size="responsive" />
            </div>

            <!-- LEFT (270°) -->
            <div class="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <OrbitIcon :icon="icons.tailwind" size="responsive" />
            </div>

            <!-- TOP-LEFT (315°) -->
            <div class="absolute top-[14.6%] left-[14.6%] -translate-x-1/2 -translate-y-1/2">
              <OrbitIcon :icon="icons.nodejs" size="responsive" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {useIcons} from "~/composables/use-icons";

const icons = useIcons()
const colorMode = useColorMode()
const words = [
  'web applications',
  'Vue.js solutions',
  'fullstack projects',
  'scalable APIs',
  'user experiences',
  'modern interfaces'
]

const displayText = ref('')
let wordIndex = 0
let charIndex = 0
let isDeleting = false
let interval: number

const TYPE_SPEED = 90
const DELETE_SPEED = 50
const PAUSE_AFTER_TYPE = 1200

const type = () => {
  const currentWord = words[wordIndex]

  if(!currentWord){
    wordIndex = 0
    return
  }

  if (!isDeleting) {
    displayText.value = currentWord.slice(0, charIndex + 1)
    charIndex++

    if (charIndex === currentWord.length) {
      setTimeout(() => (isDeleting = true), PAUSE_AFTER_TYPE)
    }
  } else {
    displayText.value = currentWord.slice(0, charIndex - 1)
    charIndex--

    if (charIndex === 0) {
      isDeleting = false
      wordIndex = (wordIndex + 1) % words.length
    }
  }
}

onMounted(() => {
  interval = window.setInterval(
      type,
      isDeleting ? DELETE_SPEED : TYPE_SPEED
  )
})

onUnmounted(() => {
  clearInterval(interval)
})
</script>
<style scoped>
@keyframes blink {
  0%, 50%, 100% { opacity: 1; }
  25%, 75% { opacity: 0; }
}

.animate-blink {
  animation: blink 1s infinite;
}

@keyframes orbit {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.animate-orbit {
  animation: orbit 30s linear infinite;
}

@keyframes gradient-x {
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

.animate-gradient-x {
  background-size: 200% 200%;
  animation: gradient-x 3s ease infinite;
}

/* Ensure smooth transitions between breakpoints */
@media (max-width: 640px) {
  .animate-orbit {
    animation: orbit 25s linear infinite;
  }
}
</style>