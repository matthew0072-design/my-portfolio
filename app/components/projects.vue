
<template>
  <div id="projects" class="flex flex-col w-full dark:text-white text-gray-900 px-5 md:px-20 my-6">
    <!-- Section Header -->
    <div class="mb-10 text-center">
      <h2 class="text-[30px] font-medium mt-[10px] text-center mb-[15px] text-transparent bg-clip-text bg-gradient-to-r
        dark:from-purple-500 dark:to-cyan-500
        from-purple-600 to-cyan-600">
        My Projects
      </h2>
      <p class="mt-3 text-sm dark:text-gray-400 text-gray-600">
        Projects I worked on. Each of them containing its own case study
      </p>
    </div>

    <!-- Projects Grid -->
    <div class="grid grid-cols-1 gap-8 md:grid-cols-2 z-30 items-center justify-center">
      <!-- Project 1: Attayn Live -->
      <div class="flex flex-col rounded
        dark:border-gray-600 border-gray-300
        dark:bg-transparent bg-white/50
        dark:shadow-none shadow-lg shadow-purple-100/50
        border p-3 transition-all duration-300
        dark:hover:border-purple-500/50 hover:border-purple-400
        dark:hover:shadow-purple-500/20 hover:shadow-purple-200/50
        hover:shadow-xl">
        <div class="aspect-[600/300] rounded overflow-hidden">
          <NuxtImg
              src="/images/attayn.PNG"
              alt="Attayn Live"
              class="w-full h-full object-cover transition-transform hover:scale-105"
          />
        </div>
        <h3 class="mt-3 text-xl font-medium dark:text-white text-gray-900">Attayn Live</h3>
        <p class="mb-4 mt-1 dark:text-gray-400 text-gray-700 max-w-[60ch]">
          Attayn Live is an educational and coaching platform built to connect expert coaches and content creators with learners worldwide through interactive digital experiences.
          The platform enables professionals to host live classes, coaching sessions, and real-time engagements in a structured environment.
          Creators can monetize their knowledge by offering paid content, sessions, and learning programs.
        </p>
        <div class="flex flex-wrap gap-2">
          <span class="rounded-full
            dark:border-gray-600 border-purple-200
            dark:bg-transparent bg-purple-50/50
            dark:text-gray-300 text-purple-700
            px-3 py-1 text-sm border">TypeScript</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">Stripe Payment Gateway</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">Vue.js</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">Nuxt.js</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">Tailwind CSS</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">Pinia</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">Node.js</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">Nestjs</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">Firebase</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">MySql</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">AWS</span>
        </div>

        <a aria-label="Attayn Live" target="_blank" rel="noopener noreferrer" class="mt-4 w-fit" href="https://dev.attayn.live">
          <button class="justify-center whitespace-nowrap rounded-full text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50
            dark:border-gray-600 border-purple-300
            dark:hover:bg-muted/80 hover:bg-purple-100
            dark:text-white text-purple-700
            h-9 px-3 flex items-center gap-2 border">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-external-link size-4">
              <path d="M15 3h6v6"></path>
              <path d="M10 14 21 3"></path>
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            </svg>
            Preview
          </button>
        </a>
      </div>

      <!-- Project 2: Webe Insights -->
      <div class="flex flex-col rounded
        dark:border-gray-600 border-gray-300
        dark:bg-transparent bg-white/50
        dark:shadow-none shadow-lg shadow-purple-100/50
        border p-3 transition-all duration-300
        dark:hover:border-purple-500/50 hover:border-purple-400
        dark:hover:shadow-purple-500/20 hover:shadow-purple-200/50
        hover:shadow-xl">
        <div class="aspect-[600/300] rounded overflow-hidden">
          <NuxtImg
              src="/images/webe-insight.PNG"
              alt="Webe Insight"
              class="w-full h-full object-cover transition-transform hover:scale-105"
          />
        </div>
        <h3 class="mt-3 text-xl font-medium dark:text-white text-gray-900">Webe Insights</h3>
        <p class="mb-4 mt-1 dark:text-gray-400 text-gray-700 max-w-[61ch]">
          Webe Insights is a multi-tenant collaboration platform that assigns each customer a unique subdomain for managing their own workspace and team.
          An admin dashboard handles platform-level control, while customer domains focus on daily collaboration.
          Users create projects and groups where members interact through real-time chat powered by Firebase.
          Posts and structured discussions are managed with MySQL, ensuring scalable and organized team workflows.
        </p>

        <div class="flex flex-wrap gap-2">
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">TypeScript</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">Vue.js</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">Nuxt.js</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">Tailwind CSS</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">Firebase</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">Node.js</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">Nestjs</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">MySql</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">AWS</span>
        </div>

        <a aria-label="Webe insights" target="_blank" rel="noopener noreferrer" class="mt-4 w-fit" href="https://dev.webeinsights.com">
          <button class="justify-center whitespace-nowrap rounded-full text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50
            dark:border-gray-600 border-purple-300
            dark:hover:bg-muted/80 hover:bg-purple-100
            dark:text-white text-purple-700
            h-9 px-3 flex items-center gap-2 border">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-external-link size-4">
              <path d="M15 3h6v6"></path>
              <path d="M10 14 21 3"></path>
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            </svg>
            Preview
          </button>
        </a>
      </div>

      <!-- Project 3: Attayn Dashboard -->
      <div class="flex flex-col rounded
        dark:border-gray-600 border-gray-300
        dark:bg-transparent bg-white/50
        dark:shadow-none shadow-lg shadow-purple-100/50
        border p-3 transition-all duration-300
        dark:hover:border-purple-500/50 hover:border-purple-400
        dark:hover:shadow-purple-500/20 hover:shadow-purple-200/50
        hover:shadow-xl">
        <div class="aspect-[600/300] rounded overflow-hidden">
          <NuxtImg
              src="/images/dashboard.png"
              alt="Attayn Dashboard"
              class="w-full h-full object-cover transition-transform hover:scale-105"
          />
        </div>
        <h3 class="mt-3 text-xl font-medium dark:text-white text-gray-900">Attayn Dashboard</h3>
        <p class="mb-4 mt-1 text-base dark:text-gray-400 text-gray-700 max-w-[60ch]">
          The Attayn Live Report Dashboard is an administrative analytics system designed to give platform owners full visibility into overall activity and performance.
          It provides insights into user engagement, live sessions, content performance, and platform usage trends.
          Admins can monitor growth metrics, track interactions, and analyze data in real time to support informed decision-making.
          The dashboard helps ensure transparency, performance optimization, and effective platform management.
        </p>

        <div class="flex flex-wrap gap-2">
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">TypeScript</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">Vuejs</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">Nuxtjs</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">Tailwind CSS</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">Pinia</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">Node.js</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">Nestjs</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">firebase</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">MySql</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">AWS</span>
        </div>

        <a aria-label="Attayn dashboard" target="_blank" rel="noopener noreferrer" class="mt-4 w-fit" href="https://devreport.attayn.live">
          <button class="justify-center whitespace-nowrap rounded-full text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50
            dark:border-gray-600 border-purple-300
            dark:hover:bg-muted/80 hover:bg-purple-100
            dark:text-white text-purple-700
            h-9 px-3 flex items-center gap-2 border">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-external-link size-4">
              <path d="M15 3h6v6"></path>
              <path d="M10 14 21 3"></path>
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            </svg>
            Preview
          </button>
        </a>
      </div>

      <!-- Project 4: AveraMaximizer -->
      <div class="flex flex-col rounded
        dark:border-gray-600 border-gray-300
        dark:bg-transparent bg-white/50
        dark:shadow-none shadow-lg shadow-purple-100/50
        border p-3 transition-all duration-300
        dark:hover:border-purple-500/50 hover:border-purple-400
        dark:hover:shadow-purple-500/20 hover:shadow-purple-200/50
        hover:shadow-xl">
        <div class="aspect-[600/300] rounded overflow-hidden">
          <NuxtImg
              src="/images/averamax.PNG"
              alt="AveraMaximizer"
              class="w-full h-full object-cover transition-transform hover:scale-105"
          />
        </div>
        <h3 class="mt-3 text-xl font-medium dark:text-white text-gray-900">AveraMaximizer</h3>
        <p class="mb-4 mt-1 text-base dark:text-gray-400 text-gray-700 max-w-[60ch]">
          AveraMaximizer is a custom software development company that designs and builds scalable, secure, and user-friendly digital products.
          The team delivers end-to-end solutions, from design and prototyping to development and maintenance, using modular architectures that grow with business needs.
          By combining strategic product thinking with practical engineering, AveraMaximizer creates high-performance software that drives real business impact.
        </p>

        <div class="flex flex-wrap gap-2">
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">TypeScript</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">Vuejs</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">Nuxtjs</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">Tailwind CSS</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">Nodejs</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">Nestjs</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">MySql</span>
          <span class="rounded-full dark:border-gray-600 border-purple-200 dark:bg-transparent bg-purple-50/50 dark:text-gray-300 text-purple-700 px-3 py-1 text-sm border">AWS</span>
        </div>

        <a aria-label="avera" target="_blank" rel="noopener noreferrer" class="mt-4 w-fit" href="https://averamax.com/">
          <button class="justify-center whitespace-nowrap rounded-full text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50
            dark:border-gray-600 border-purple-300
            dark:hover:bg-muted/80 hover:bg-purple-100
            dark:text-white text-purple-700
            h-9 px-3 flex items-center gap-2 border">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-external-link size-4">
              <path d="M15 3h6v6"></path>
              <path d="M10 14 21 3"></path>
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            </svg>
            Preview
          </button>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>