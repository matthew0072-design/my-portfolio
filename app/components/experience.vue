<template>
  <section id="experience" class="min-h-screen py-12 sm:py-16 md:py-10 dark:bg-transparent bg-gray-50">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
      <h2 class="text-2xl sm:text-3xl md:text-4xl font-semibold mb-8 sm:mb-10 md:mb-12 text-center text-transparent bg-clip-text bg-gradient-to-r
        dark:from-purple-500 dark:to-cyan-500
        from-purple-600 to-cyan-600">
        Experience
      </h2>

      <div class="relative">
        <!-- Timeline line - Hidden on mobile, visible on md+ -->
        <div class="hidden md:block absolute left-1/2 top-0 w-1 h-full
          dark:bg-cyan-400/60 bg-purple-400/60
          -translate-x-1/2"></div>

        <!-- Mobile timeline line - Left aligned -->
        <div class="md:hidden absolute left-[18px] top-0 w-0.5 h-full
          dark:bg-cyan-400/60 bg-purple-400/60"></div>

        <div class="space-y-8 sm:space-y-12 md:space-y-16">
          <div
              v-for="(exp, i) in experiences"
              :key="i"
              class="relative flex"
              :class="[
                'md:' + (exp.alignment === 'left' ? 'justify-start' : 'justify-end'),
                'justify-start' // Always left on mobile
              ]"
          >
            <!-- Node dot - Desktop centered -->
            <div class="hidden md:block absolute left-1/2 -translate-x-1/2 top-6">
              <div class="w-5 h-5 rounded-full
                dark:bg-cyan-300 bg-purple-500
                dark:border-[#0b0b1a] border-gray-50
                border-4"></div>
            </div>

            <!-- Node dot - Mobile left aligned -->
            <div class="md:hidden absolute left-[10px] top-6">
              <div class="w-4 h-4 rounded-full
                dark:bg-cyan-300 bg-purple-500
                dark:border-[#0b0b1a] border-gray-50
                border-[3px]"></div>
            </div>

            <!-- Card -->
            <div
                class="w-full md:w-[90%] lg:w-[45%] rounded-lg shadow-lg p-4 sm:p-5 transition-all duration-300
                  dark:bg-[#7042f861] dark:border-purple-300/40
                  bg-white border-purple-200
                  dark:shadow-none shadow-purple-100/50
                  border
                  dark:hover:border-purple-500/50 hover:border-purple-400
                  dark:hover:shadow-purple-500/20 hover:shadow-purple-200/50
                  hover:shadow-xl
                  ml-10 md:ml-0"
                :class="exp.alignment === 'left'
                ? 'md:ml-0 md:mr-auto'
                : 'md:mr-0 md:ml-auto'"
            >
              <div class="flex items-center gap-2 mb-3">
                <div class="flex size-8 sm:size-9 shrink-0 items-center rounded-full">
                  <!-- Company icon -->
                  <div class="size-5 sm:size-6 rounded-full
                    dark:bg-purple-500/30 bg-purple-200
                    flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
                         stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                         class="dark:text-purple-300 text-purple-600 w-3 h-3 sm:w-4 sm:h-4">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                      <polyline points="9 22 9 12 15 12 15 22"></polyline>
                    </svg>
                  </div>
                </div>
                <span class="text-base sm:text-lg md:text-xl font-bold
                  dark:text-white text-gray-900
                  py-1 sm:py-2 leading-tight">
                  {{ exp.company }}
                </span>
              </div>

              <div>
                <p class="text-lg sm:text-xl font-medium mb-2
                  dark:text-white text-gray-900">
                  {{ exp.role }}
                </p>
                <div class="flex items-center gap-2 text-xs sm:text-sm mt-1 mb-3
                  dark:text-gray-300 text-gray-600">
                  <!-- Calendar icon -->
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
                       stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                       class="size-3.5 sm:size-4 flex-shrink-0">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                  </svg>
                  <span>{{ exp.period }}</span>
                </div>
              </div>

              <p class="text-xs sm:text-sm leading-relaxed mb-4
                dark:text-gray-300 text-gray-700">
                {{ exp.description }}
              </p>

              <!-- Tags -->
              <div class="flex flex-wrap gap-1.5 sm:gap-2 mb-3">
                <span
                    v-for="tag in exp.tags"
                    :key="tag"
                    class="px-2 py-1 text-[10px] sm:text-xs rounded-md border
                      dark:bg-purple-700/40 dark:text-cyan-200 dark:border-purple-300/40
                      bg-purple-50/50 text-purple-700 border-purple-200
                      whitespace-nowrap"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface ExperienceItem {
  role: string
  company: string
  description: string
  tags: string[]
  period: string
  alignment: 'left' | 'right'
}

const experiences: ExperienceItem[] = [
  {
    role: "IT Tutor",
    company: "Fabulous Tech Solutions, Bayelsa, Nigeria",
    description:
        "I teach modern web development to learners aged 5 to 40+, helping them master HTML, CSS, JavaScript, Tailwind CSS, React, and Vue through real-world projects and practical instruction.",
    tags: ["HTML5","CSS","JavaScript (ES6+)","Reactjs","Vuejs","TailwindCSS","Nextjs","Nuxtjs"],
    period: "2019 - 2021",
    alignment: "left",
  },
  {
    role: "Frontend Developer (React.js)",
    company: "Invincible Technologies, Ogbomoso, Nigeria",
    description:
        "Frontend Developer at Invincible Technologies, specializing in React.js and Next.js, building responsive MERN dashboards and modern user interfaces with a focus on performance, usability, and clean component architecture.",
    tags: ["React.js","Next.js","JavaScript (ES6+)","TypeScript","CSS","MUI","Redux Toolkit","MERN Stack", "TailwindCSS", "Firebase", "API Integration"],
    period: "Jan 2022 — Dec 2022",
    alignment: "right",
  },
  {
    role: "Frontend Developer (React.js)",
    company: "Hinafri Tech Solutions, India",
    description:
        "Led frontend development on several projects using Next.js, implementing state management and REST APIs.",
    tags: ["HTML5","CSS","JavaScript (ES6+)","TypeScript","React.js","Next.js","Redux Toolkit","REST APIs","Git"],
    period: "Jan 2023 — June 2023",
    alignment: "left",
  },
  {
    role: "Full Stack Developer",
    company: "AveraMaximizers Inc, Remote",
    description:
        "Functioned as a Full Stack Developer, handling both frontend and backend responsibilities. On the backend, implemented business logic using Node.js and Nest.js, developed RESTful APIs, and managed databases including MongoDB and MySQL. On the frontend, built and enhanced Nuxt applications, integrating REST APIs to deliver efficient, responsive, and scalable user interfaces.",
    tags: ["HTML5","CSS", "TailwindCSS", "JavaScript (ES6+)","TypeScript","Vue.js","Nuxt.js","Node.js","Nest.js","MongoDB","MySqlSQL","AWS","Docker","GitHub"],
    period: "Aug 2023 — Present",
    alignment: "right",
  },
  {
    role: "Freelance Full Stack Developer",
    company: "Self-Employed, Remote",
    description:
        "Built production-grade apps: e-commerce, authentication systems, admin dashboards & learning platforms.",
    tags: ["HTML", "CSS", "TailwindCSS", "React", "Next.js", "Vue.js", "Nuxt.js", "TypeScript","Node.js","Express","Nest.js", "MongoDB","MySQL","REST APIs", "AWS"],
    period: "2021 — Present",
    alignment: "left",
  },
]
</script>

<style scoped>
/* Smooth animations */
@media (prefers-reduced-motion: no-preference) {
  .relative.flex > div {
    animation: fadeInUp 0.6s ease-out;
  }

  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
}
</style>