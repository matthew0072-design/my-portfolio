<template>
  <div id="skills" class="flex justify-center items-center w-full flex-col my-8 px-4 sm:px-6 md:px-8">
    <!-- Badge -->
    <div class="max-w-full sm:max-w-72 inline-flex items-center space-x-2 px-3 sm:px-4 py-2
      dark:border-[#7042f88b] border-purple-200
      dark:bg-white/5 bg-purple-50/60
      rounded-full backdrop-blur-sm">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
           aria-hidden="true" data-slot="icon"
           class="dark:text-[#b49bff] text-purple-500 mr-2 sm:mr-[10px] h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0">
        <path fill-rule="evenodd" d="M9 4.5a.75.75 0 0 1 .721.544l.813 2.846a3.75 3.75 0 0 0 2.576 2.576l2.846.813a.75.75 0 0 1 0 1.442l-2.846.813a3.75 3.75 0 0 0-2.576 2.576l-.813 2.846a.75.75 0 0 1-1.442 0l-.813-2.846a3.75 3.75 0 0 0-2.576-2.576l-2.846-.813a.75.75 0 0 1 0-1.442l2.846-.813A3.75 3.75 0 0 0 7.466 7.89l.813-2.846A.75.75 0 0 1 9 4.5ZM18 1.5a.75.75 0 0 1 .728.568l.258 1.036c.236.94.97 1.674 1.91 1.91l1.036.258a.75.75 0 0 1 0 1.456l-1.036.258c-.94.236-1.674.97-1.91 1.91l-.258 1.036a.75.75 0 0 1-1.456 0l-.258-1.036a2.625 2.625 0 0 0-1.91-1.91l-1.036-.258a.75.75 0 0 1 0-1.456l1.036-.258a2.625 2.625 0 0 0 1.91-1.91l.258-1.036A.75.75 0 0 1 18 1.5ZM16.5 15a.75.75 0 0 1 .712.513l.394 1.183c.15.447.5.799.948.948l1.183.395a.75.75 0 0 1 0 1.422l-1.183.395c-.447.15-.799.5-.948.948l-.395 1.183a.75.75 0 0 1-1.422 0l-.395-1.183a1.5 1.5 0 0 0-.948-.948l-1.183-.395a.75.75 0 0 1 0-1.422l1.183-.395c.447-.15.799-.5.948-.948l.395-1.183A.75.75 0 0 1 16.5 15Z" clip-rule="evenodd"></path>
      </svg>
      <span class="text-xs sm:text-sm bg-gradient-to-r
        dark:from-purple-400 dark:to-blue-400
        from-purple-600 to-blue-600
        bg-clip-text text-transparent">
        Think better with Nuxtjs
      </span>
    </div>

    <!-- Main Title -->
    <p class="dark:text-white text-gray-900 text-xl sm:text-2xl md:text-3xl p-3 sm:p-4 font-semibold text-center">
      Making apps with modern technologies
    </p>

    <!-- Animated Text -->
    <div class="text-center mb-6 sm:mb-8">
      <h1 class="text-lg sm:text-xl md:text-2xl font-bold mb-4">
        <span class="bg-gradient-to-r
          dark:from-purple-500 dark:to-cyan-500
          from-purple-600 to-cyan-600
          bg-clip-text text-transparent">Never miss </span>
        <span class="dark:text-purple-400 text-purple-600 font-medium">
          {{ displayText }}
          <span class="animate-blink">|</span>
        </span>
      </h1>
    </div>

    <!-- Frontend Skills -->
    <div class="flex flex-col justify-center items-center w-full my-4 sm:my-6 md:my-8 gap-3 sm:gap-4">
      <h3 class="dark:text-white text-gray-900 text-xl sm:text-2xl font-bold">Frontend Skills</h3>
      <div class="flex justify-center items-center flex-wrap gap-4 sm:gap-5 md:gap-6 max-w-4xl">
        <SkillIcon :icon="icons.html5" label="HTML5" />
        <SkillIcon :icon="icons.css3" label="CSS3" />
        <SkillIcon :icon="icons.tailwind" label="Tailwind CSS" />
        <SkillIcon :icon="icons.js" label="Javascript" />
        <SkillIcon :icon="icons.ts" label="Typescript" />
        <SkillIcon :icon="icons.vuejs" label="Vue.js" />
        <SkillIcon :icon="icons.nuxt" label="Nuxt.js" />
        <SkillIcon :icon="icons.pinia" label="Pinia" />
        <SkillIcon :icon="icons.react" label="React.js" />
        <SkillIcon :icon="colorMode.preference === 'dark' ? icons.nextjs : icons.nextLight" label="Next.js" />
      </div>
    </div>

    <!-- Backend Skills -->
    <div class="flex flex-col justify-center items-center w-full my-4 sm:my-6 md:my-8 gap-3 sm:gap-4">
      <h3 class="dark:text-white text-gray-900 text-xl sm:text-2xl font-bold">Backend Skills</h3>
      <div class="flex justify-center items-center flex-wrap gap-4 sm:gap-5 md:gap-6 max-w-4xl">
        <SkillIcon :icon="icons.node" label="Nodejs" />
        <SkillIcon :icon="icons.nestjs" label="Nestjs" />
        <SkillIcon :icon="colorMode.preference === 'dark' ? icons.express : icons.expressLight" label="Expressjs" />
        <SkillIcon :icon="icons.mysql" label="MySql" />
        <SkillIcon :icon="icons.firebase" label="Firebase" />
        <SkillIcon :icon="icons.mongodb" label="MongoDB" />
      </div>
    </div>

    <!-- Fullstack Skills -->
    <div class="flex flex-col justify-center items-center w-full my-4 sm:my-6 md:my-8 gap-3 sm:gap-4">
      <h3 class="dark:text-white text-gray-900 text-xl sm:text-2xl font-bold">Fullstack Skills</h3>
      <div class="flex justify-center items-center flex-wrap gap-4 sm:gap-5 md:gap-6 max-w-4xl">
        <SkillIcon :icon="colorMode.preference === 'dark' ? icons.aws : icons.awsLight" label="Amazon" />
        <SkillIcon :icon="icons.docker" label="Docker" />
      </div>
    </div>

    <!-- Others -->
    <div class="flex flex-col justify-center items-center w-full my-4 sm:my-6 md:my-8 gap-3 sm:gap-4">
      <h3 class="dark:text-white text-gray-900 text-xl sm:text-2xl font-bold">Others</h3>
      <div class="flex justify-center items-center flex-wrap gap-4 sm:gap-5 md:gap-6 max-w-4xl">
        <SkillIcon :icon="colorMode.preference === 'dark' ? icons.github : icons.githubLight" label="Github" />
        <SkillIcon :icon="icons.git" label="Git" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {useIcons} from "~/composables/use-icons";

const icons = useIcons()
const colorMode = useColorMode()
const words = [
  'a deadline',
  'a task',
  'an idea',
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
</style>