<template>
  <footer class="relative z-10 border-t border-purple-200/20 dark:border-white/10 mt-8 sm:mt-12">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-sm">

      <!-- Identity & CTA -->
      <div class="flex flex-col gap-1 pb-6 sm:pb-0 border-b sm:border-b-0 border-purple-200/20 dark:border-white/10">
        <p class="font-semibold text-gray-900 dark:text-white text-base sm:text-lg mb-1">
          Fagoroye Ayobami
        </p>
        <p class="text-gray-600 dark:text-gray-400 mb-2 text-sm">
          Remote Full-Stack Developer
        </p>
        <p class="inline-flex items-center gap-2 text-green-600 dark:text-green-400 mb-4 text-sm">
          <span class="relative flex h-2 w-2">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          Available for Work
        </p>
        <a
            href="mailto:your@email.com"
            class="inline-block px-4 py-2.5 w-full sm:w-36 text-center bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-lg transition-colors duration-200"
        >
          Get in Touch
        </a>
      </div>

      <!-- Quick Links -->
      <div class="pb-6 sm:pb-0 border-b sm:border-b-0 border-purple-200/20 dark:border-white/10">
        <p class="font-medium text-gray-900 dark:text-white mb-3 text-base">
          Quick Links
        </p>
        <ul class="space-y-2 text-gray-600 dark:text-gray-400 text-sm">
          <li>
            <a href="#about" @click.prevent="handleNavClick('about')" class="hover:text-purple-600 dark:hover:text-purple-400 transition-colors inline-block">
              About Me
            </a>
          </li>
          <li>
            <a href="#projects" @click.prevent="handleNavClick('projects')" class="hover:text-purple-600 dark:hover:text-purple-400 transition-colors inline-block">
              Projects
            </a>
          </li>
          <li>
            <a href="#experience" @click.prevent="handleNavClick('experience')" class="hover:text-purple-600 dark:hover:text-purple-400 transition-colors inline-block">
              Experience
            </a>
          </li>
          <li>
            <a href="#skills" @click.prevent="handleNavClick('skills')" class="hover:text-purple-600 dark:hover:text-purple-400 transition-colors inline-block">
              Skills
            </a>
          </li>
        </ul>
      </div>

      <!-- Tech Stack -->
      <div class="pb-6 sm:pb-0 border-b sm:border-b-0 border-purple-200/20 dark:border-white/10">
        <p class="font-medium text-gray-900 dark:text-white mb-3 text-base">
          Tech Stack
        </p>
        <div class="text-gray-600 dark:text-gray-400 space-y-1.5 text-sm">
          <p>React.js · Next.js</p>
          <p>Vue.js · Nuxt.js</p>
          <p>Node.js · TypeScript</p>
          <p>MySQL · MongoDB</p>
          <p>AWS · Git</p>
          <p>REST APIs · Nestjs</p>
        </div>
        <div class="mt-3">
          <a href="/resume.pdf" target="_blank" class="text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-1.5 text-sm font-medium">
            <svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download Resume
          </a>
        </div>
      </div>

      <!-- Connect -->
      <div>
        <p class="font-medium text-gray-900 dark:text-white mb-3 text-base">
          Let's Connect
        </p>
        <ul class="space-y-2.5 text-gray-600 dark:text-gray-400 mb-4 text-sm">
          <li>
            <a href="mailto:your@email.com" class="hover:text-purple-600 dark:hover:text-purple-400 transition-colors flex items-center gap-2 group">
              <svg class="w-4 h-4 flex-shrink-0 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
              </svg>
              <span>Email</span>
            </a>
          </li>
          <li>
            <a href="https://github.com/yourusername" target="_blank" class="hover:text-purple-600 dark:hover:text-purple-400 transition-colors flex items-center gap-2 group">
              <svg class="w-4 h-4 flex-shrink-0 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                <path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd"/>
              </svg>
              <span>GitHub</span>
            </a>
          </li>
          <li>
            <a href="https://linkedin.com/in/yourusername" target="_blank" class="hover:text-purple-600 dark:hover:text-purple-400 transition-colors flex items-center gap-2 group">
              <svg class="w-4 h-4 flex-shrink-0 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clip-rule="evenodd"/>
              </svg>
              <span>LinkedIn</span>
            </a>
          </li>
          <li>
            <a href="https://twitter.com/yourusername" target="_blank" class="hover:text-purple-600 dark:hover:text-purple-400 transition-colors flex items-center gap-2 group">
              <svg class="w-4 h-4 flex-shrink-0 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              <span>Twitter</span>
            </a>
          </li>
        </ul>

        <!-- Timezone -->
        <p class="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
          <span>📍</span>
          <span>Lagos, Nigeria (UTC+1)</span>
        </p>
      </div>

    </div>

    <!-- Bottom Bar -->
    <div class="border-t border-purple-200/20 dark:border-white/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-0 text-xs text-gray-500 dark:text-gray-400">
        <p class="text-center">© 2025 Ayobami Fagoroye. All rights reserved.</p>
      </div>
    </div>
  </footer>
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
/* Smooth icon animations */
@media (prefers-reduced-motion: no-preference) {
  svg {
    transition: transform 0.2s ease;
  }
}

/* Ensure proper touch targets on mobile */
a {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
}

/* Smooth hover transitions */
a, button {
  transition: all 0.2s ease;
}
</style>