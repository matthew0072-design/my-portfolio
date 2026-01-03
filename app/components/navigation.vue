<template>
  <nav class="w-full h-full m-auto relative flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4 lg:py-6">
    <!-- Logo -->
    <a href="#about" @click.prevent="handleNavClick('about')" class="h-auto w-auto flex items-center z-50" @click="closeMobileMenu">
      <img src="/images/logo.png" alt="logo" class="h-[50px] w-[50px] sm:h-[60px] sm:w-[60px] lg:h-[70px] lg:w-[70px] object-cover" loading="lazy" decoding="async" />
    </a>

    <!-- Desktop Navigation -->
    <div class="hidden lg:flex w-[500px] relative h-full items-center justify-between md:mr-20">
      <nav class="flex text-xl items-center justify-between w-full h-auto border mr-[15px] px-[20px] py-[10px] rounded-full transition-colors
        dark:border-[#7042f861] dark:bg-[#0300145e] dark:hover:border-[#06b6d4]
        border-purple-300 bg-white/80 backdrop-blur-sm hover:border-purple-500">

        <a href="#about" @click.prevent="handleNavClick('about')" class="text-[15px] transition-colors
          dark:text-gray-200 dark:hover:text-[#06b6d4]
          text-gray-700 hover:text-purple-600" :class="getActiveClass('#about')">
          About
        </a>

        <a href="#skills" @click.prevent="handleNavClick('skills')" class="text-[15px] transition-colors
          dark:text-gray-200 dark:hover:text-[#06b6d4]
          text-gray-700 hover:text-purple-600" :class="getActiveClass('#skills')">
          Skills
        </a>

        <a href="#projects" @click.prevent="handleNavClick('projects')" class="text-[15px] transition-colors
          dark:text-gray-200 dark:hover:text-[#06b6d4]
          text-gray-700 hover:text-purple-600" :class="getActiveClass('#projects')">
          Projects
        </a>

        <a href="#experience" @click.prevent="handleNavClick('experience')" class="text-[15px] transition-colors
          dark:text-gray-200 dark:hover:text-[#06b6d4]
          text-gray-700 hover:text-purple-600" :class="getActiveClass('#experience')">
          Experience
        </a>
      </nav>
    </div>

    <!-- Right Side Icons - Desktop Only -->
    <div class="hidden lg:flex items-center space-x-3 sm:space-x-4 z-50">
      <!-- LinkedIn -->
      <div class="relative group">
      <a href="https://www.linkedin.com/in/fagoroye-ayobami-486759239" target="_blank" class="transition-colors
        dark:text-gray-300 dark:hover:text-white
        text-gray-600 hover:text-purple-600" aria-label="LinkedIn">
        <svg class="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      </a>
        <div class="tooltip">
          My LinkedIn Profile
        </div>
      </div>
      <!-- Resume -->
      <div class="relative group">
      <a href="/resume.pdf" target="_blank"
         rel="noopener noreferrer" class="transition-colors
        dark:text-gray-300 dark:hover:text-white
        text-gray-600 hover:text-purple-600" aria-label="Download Resume">
        <svg version="1.0" xmlns="http://www.w3.org/2000/svg" class="w-[17px] h-[17px] sm:w-[19px] sm:h-[19px]" viewBox="0 0 200.000000 200.000000" preserveAspectRatio="xMidYMid meet"><g transform="translate(0.000000,200.000000) scale(0.100000,-0.100000)" fill="currentColor" stroke="none"><path d="M257 1932 c-16 -17 -17 -96 -17 -934 0 -874 1 -916 18 -931 17 -16 83 -17 744 -17 690 0 726 1 741 18 16 17 17 79 17 693 l0 674 -258 257 -257 258 -486 0 c-458 0 -487 -1 -502 -18z m863 -348 l0 -216 29 -29 29 -29 216 0 216 0 0 -555 0 -555 -610 0 -610 0 0 800 0 800 365 0 365 0 0 -216z m370 -111 c0 -2 -47 -3 -105 -3 l-105 0 0 107 0 108 105 -105 c58 -58 105 -106 105 -107z"></path><path d="M752 1600 c-44 -27 -72 -76 -72 -128 0 -52 19 -91 60 -126 26 -21 42 -26 86 -26 103 0 154 51 154 152 0 46 -5 62 -26 88 -15 17 -39 37 -55 45 -40 21 -108 19 -147 -5z"></path><path d="M667 1266 c-35 -32 -53 -72 -62 -133 -13 -99 -26 -94 228 -91 l222 3 -2 69 c-3 77 -33 142 -77 165 -21 12 -31 11 -66 -3 -50 -20 -110 -21 -157 -1 -47 20 -56 19 -86 -9z"></path><path d="M610 850 c-24 -24 -26 -77 -4 -108 l15 -22 375 0 c361 0 375 1 394 20 12 12 20 33 20 55 0 22 -8 43 -20 55 -19 19 -33 20 -390 20 -357 0 -371 -1 -390 -20z"></path><path d="M606 528 c-22 -31 -20 -84 4 -108 19 -19 33 -20 390 -20 357 0 371 1 390 20 24 24 26 77 4 108 l-15 22 -379 0 -379 0 -15 -22z"></path></g></svg>
      </a>
        <div class="tooltip">
          Open My Resume
        </div>
      </div>
      <!-- Theme Toggle -->
      <button
          @click="toggleTheme"
          class="inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium p-2 transition-colors
          dark:hover:bg-gray-800
          hover:bg-purple-100"
          :aria-label="`Switch to ${colorMode.value === 'light' ? 'dark' : 'light'} mode`">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="sm:w-6 sm:h-6 dark:hidden text-gray-700">
          <circle cx="12" cy="12" r="4"></circle>
          <path d="M12 2v2"></path>
          <path d="M12 20v2"></path>
          <path d="m4.93 4.93 1.41 1.41"></path>
          <path d="m17.66 17.66 1.41 1.41"></path>
          <path d="M2 12h2"></path>
          <path d="M20 12h2"></path>
          <path d="m6.34 17.66-1.41 1.41"></path>
          <path d="m19.07 4.93-1.41 1.41"></path>
        </svg>
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="hidden sm:w-6 sm:h-6 dark:block text-gray-300">
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
        </svg>
      </button>
    </div>

    <!-- Mobile Menu Button Only (no other icons) -->
    <div class="flex lg:hidden items-center z-50">
      <!-- Mobile Menu Button -->
      <button
          @click="toggleMobileMenu"
          class="inline-flex items-center justify-center p-2 rounded-lg transition-colors
          dark:text-gray-300 dark:hover:bg-gray-800
          text-gray-600 hover:bg-purple-100"
          :aria-label="isMobileMenuOpen ? 'Close menu' : 'Open menu'"
          :aria-expanded="isMobileMenuOpen">
        <svg v-if="!isMobileMenuOpen" class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
        <svg v-else class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    </div>

    <!-- Mobile Menu Overlay -->
    <Transition name="mobile-menu">
      <div v-if="isMobileMenuOpen" class="lg:hidden fixed inset-0 z-40">
        <!-- Backdrop -->
        <div
            @click="closeMobileMenu"
            class="fixed inset-0 dark:bg-black/60 backdrop-blur-sm transition-opacity duration-300">
        </div>
        <!-- Menu Panel -->
        <Transition name="slide">
        <aside v-if="isMobileMenuOpen" class="fixed top-0 right-0 h-full w-[300px] max-w-[85vw] z-50
          dark:bg-gradient-to-b dark:from-[#0a0a2a] dark:to-[#1a0a2e]
          bg-gradient-to-b from-white to-gray-50
          shadow-2xl">

          <!-- Menu Header -->
          <div class="p-6 border-b
            dark:border-gray-800 border-gray-100 flex items-center justify-between">
            <h2 class="text-lg font-semibold
              dark:text-gray-200 text-gray-800">
              Navigation
            </h2>
          </div>

          <!-- Navigation Links -->
          <nav class="p-4 flex-1 overflow-y-auto dark:bg-black/80 bg-white/90">
            <ul class="space-y-2">
              <li v-for="link in navLinks" :key="link.to">
                <a
                    :href="link.to"
                    @click="handleMobileNavClick(link.to)"
                    class="flex items-center px-4 py-3 rounded-lg transition-all
                  dark:text-gray-300 dark:hover:bg-gray-800/50 dark:hover:text-[#06b6d4]
                  text-gray-700 hover:bg-purple-50 hover:text-purple-600
                  focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                    :class="{'dark:bg-gray-800/50 bg-purple-50 dark:text-[#06b6d4] text-purple-600': isActiveLink(link.to)}">
                  <span class="text-base font-medium">{{ link.label }}</span>
                </a>
              </li>
            </ul>
          </nav>

          <!-- Social & Action Links -->
          <div class="p-6 border-t bg-white/90 dark:bg-black/80
            dark:border-gray-800 border-gray-100">
            <h3 class="text-sm font-medium mb-4
              dark:text-gray-400 text-gray-500 uppercase tracking-wider">
              Quick Actions
            </h3>

            <!-- LinkedIn -->
            <a href="https://www.linkedin.com/in/fagoroye-ayobami-486759239" target="_blank"
               @click="closeMobileMenu"
               class="flex items-center px-4 py-3 rounded-lg mb-2 transition-all
              dark:text-gray-300 dark:hover:bg-gray-800/50 dark:hover:text-white
              text-gray-700 hover:bg-purple-50 hover:text-purple-600">
              <svg class="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
              <span class="font-medium">LinkedIn</span>
            </a>

            <!-- Resume -->
            <a href="/resume.pdf" target="_blank"
               rel="noopener noreferrer"
               @click="closeMobileMenu"
               class="flex items-center px-4 py-3 rounded-lg mb-2 transition-all
              dark:text-gray-300 dark:hover:bg-gray-800/50 dark:hover:text-white
              text-gray-700 hover:bg-purple-50 hover:text-purple-600">
              <svg version="1.0" xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 mr-3" viewBox="0 0 200.000000 200.000000" preserveAspectRatio="xMidYMid meet">
                <g transform="translate(0.000000,200.000000) scale(0.100000,-0.100000)" fill="currentColor" stroke="none">
                  <path d="M257 1932 c-16 -17 -17 -96 -17 -934 0 -874 1 -916 18 -931 17 -16 83 -17 744 -17 690 0 726 1 741 18 16 17 17 79 17 693 l0 674 -258 257 -257 258 -486 0 c-458 0 -487 -1 -502 -18z m863 -348 l0 -216 29 -29 29 -29 216 0 216 0 0 -555 0 -555 -610 0 -610 0 0 800 0 800 365 0 365 0 0 -216z m370 -111 c0 -2 -47 -3 -105 -3 l-105 0 0 107 0 108 105 -105 c58 -58 105 -106 105 -107z"></path>
                  <path d="M752 1600 c-44 -27 -72 -76 -72 -128 0 -52 19 -91 60 -126 26 -21 42 -26 86 -26 103 0 154 51 154 152 0 46 -5 62 -26 88 -15 17 -39 37 -55 45 -40 21 -108 19 -147 -5z"></path>
                  <path d="M667 1266 c-35 -32 -53 -72 -62 -133 -13 -99 -26 -94 228 -91 l222 3 -2 69 c-3 77 -33 142 -77 165 -21 12 -31 11 -66 -3 -50 -20 -110 -21 -157 -1 -47 20 -56 19 -86 -9z"></path>
                  <path d="M610 850 c-24 -24 -26 -77 -4 -108 l15 -22 375 0 c361 0 375 1 394 20 12 12 20 33 20 55 0 22 -8 43 -20 55 -19 19 -33 20 -390 20 -357 0 -371 -1 -390 -20z"></path>
                  <path d="M606 528 c-22 -31 -20 -84 4 -108 19 -19 33 -20 390 -20 357 0 371 1 390 20 24 24 26 77 4 108 l-15 22 -379 0 -379 0 -15 -22z"></path>
                </g>
              </svg>
              <span class="font-medium">Download Resume</span>
            </a>

            <!-- Theme Toggle -->
            <button
                @click="toggleThemeAndClose"
                class="flex items-center w-full px-4 py-3 rounded-lg mb-2 transition-all
              dark:text-gray-300 dark:hover:bg-gray-800/50 dark:hover:text-white
              text-gray-700 hover:bg-purple-50 hover:text-purple-600
              focus:outline-none">
              <svg v-if="colorMode.value === 'light'" xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 2v2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 20v2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="m4.93 4.93 1.41 1.41" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="m17.66 17.66 1.41 1.41" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M2 12h2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M20 12h2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="m6.34 17.66-1.41 1.41" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="m19.07 4.93-1.41 1.41" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span class="font-medium">
                {{ colorMode.value === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode' }}
              </span>
            </button>
          </div>
        </aside>
        </Transition>
      </div>
    </Transition>
  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
const { scrollToSection } = useSmoothScroll()
const colorMode = useColorMode()
const isMobileMenuOpen = ref(false)
const currentHash = ref<string>('')
let sectionObserver: IntersectionObserver | null = null

const navLinks = [
  { to: '#about', label: 'About' },
  { to: '#skills', label: 'Skills' },
  { to: '#projects', label: 'Projects' },
  { to: '#experience', label: 'Experience' }
]

const getActiveClass = (linkHash: string) => {
  return {
    'dark:!text-[#06b6d4] !text-purple-600 dark:!bg-cyan-900 !bg-purple-100 px-4 rounded-full': currentHash.value === linkHash,
    'dark:text-gray-200 text-gray-700': currentHash.value !== linkHash
  }
}

const updateHash = (section: string) => {
  const hash = `${section}`
  window.history.pushState(null, '', hash)
  currentHash.value = hash
}

// Check if current hash matches link
const isActiveLink = (linkTo: string) => {
  return currentHash.value === linkTo
}


// Close menu on escape key
const handleEscapeKey = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && isMobileMenuOpen.value) {
    closeMobileMenu()
  }
}

function toggleTheme() {
  colorMode.preference = colorMode.value === 'light' ? 'dark' : 'light'
}

function toggleThemeAndClose() {
  toggleTheme()
  closeMobileMenu()
}

function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value

  if (isMobileMenuOpen.value) {
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleEscapeKey)
  } else {
    document.body.style.overflow = ''
    document.removeEventListener('keydown', handleEscapeKey)
  }
}

function closeMobileMenu() {
  if (isMobileMenuOpen.value) {
    isMobileMenuOpen.value = false
    document.body.style.overflow = ''
    document.removeEventListener('keydown', handleEscapeKey)
  }
}

// Handle window resize
const handleResize = () => {
  if (window.innerWidth >= 1024 && isMobileMenuOpen.value) {
    closeMobileMenu()
  }
}

const handleNavClick = (sectionId: string) => {
  const hash = `#${sectionId}`
  updateCurrentHash(hash)
  scrollToSection(hash, 80)

  if (isMobileMenuOpen.value) {
    closeMobileMenu()
  }
}

const handleMobileNavClick = (sectionId: string) => {
  closeMobileMenu()
  setTimeout(() => {
    handleNavClick(sectionId.replace('#', ''))
  }, 300)
}
const updateCurrentHash = (hash: string) => {
  const newHash = hash.startsWith('#') ? hash : `#${hash}`

  currentHash.value = newHash
  window.history.replaceState(null, '', newHash)
}

const observeSections = () => {
  // Disconnect existing observer if any
  if (sectionObserver) {
    sectionObserver.disconnect()
  }

  const observer = new IntersectionObserver(
      (entries) => {
        // Find the most visible section
        let mostVisibleEntry = null
        let highestRatio = 0

        entries.forEach(entry => {
          if (entry.isIntersecting && entry.intersectionRatio > highestRatio) {
            highestRatio = entry.intersectionRatio
            mostVisibleEntry = entry
          }
        })

        if (mostVisibleEntry) {
          const id = `#${mostVisibleEntry.target.id}`
          // Only update if different from current
          if (id !== currentHash.value) {
            updateCurrentHash(id)
          }
        }
      },
      {
        root: null,
        // Adjust these values for better sensitivity
        rootMargin: '-20% 0px -70% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1]
      }
  )

  // Observe all sections
  navLinks.forEach(link => {
    const sectionId = link.to.replace('#', '')
    const element = document.getElementById(sectionId)
    if (element) {
      observer.observe(element)
    }
  })

  sectionObserver = observer
}

const initializeHash = () => {
  const hash = window.location.hash || '#about'
  updateCurrentHash(hash)
}
onMounted(() => {
  initializeHash()
  window.addEventListener('resize', handleResize)
  setTimeout(() => {
    observeSections()
  }, 100)

})

onUnmounted(() => {
  document.body.style.overflow = ''
  window.removeEventListener('resize', handleResize)
  document.removeEventListener('keydown', handleEscapeKey)
  sectionObserver?.disconnect()
})

watch(() => window.location.hash, (newHash) => {
  if (newHash && newHash !== currentHash.value) {
    currentHash.value = newHash
  }
})
</script>

<style scoped>
/* Fade container */
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: opacity 0.3s ease;
}
.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
}

/* Slide animation */
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}
.slide-enter-to,
.slide-leave-from {
  transform: translateX(0);
}
/* Tooltip Styles */
.tooltip {
  @apply absolute top-full left-1/2 -translate-x-1/2 mt-2
  px-3 py-1.5 text-xs font-medium whitespace-nowrap
  rounded-lg shadow-lg pointer-events-none
  opacity-0 invisible
  transition-all duration-200 ease-out
  dark:bg-gray-800 dark:text-white dark:border dark:border-gray-700
  bg-gray-900 text-white;
  transform: translateX(-50%) translateY(-4px);
}

.group:hover .tooltip {
  @apply opacity-100 visible;
  transform: translateX(-50%) translateY(0);
}

/* Tooltip arrow */
.tooltip::after {
  content: '';
  @apply absolute bottom-full left-1/2 -translate-x-1/2
  border-4 border-transparent
  dark:border-b-gray-800
  border-b-gray-900;
}
</style>