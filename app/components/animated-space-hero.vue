<template>
  <section
      ref="container"
      class="relative min-h-screen overflow-hidden bg-[#050014]"
      @mousemove="onMouseMove"
  >
    <!-- STARFIELD -->
    <canvas
        ref="canvas"
        class="absolute inset-0 z-0"
    />

    <!-- GLOWING PLANET -->
    <div
        class="pointer-events-none absolute -top-48 left-1/2 z-10 h-[600px] w-[600px]
             -translate-x-1/2 rounded-full
             bg-[radial-gradient(circle,rgba(192,132,252,0.9),rgba(168,85,247,0.5),transparent_70%)]
             blur-3xl"
    />

    <!-- ORBIT GRID -->
    <div
        class="pointer-events-none absolute right-[-200px] top-1/2 z-10 h-[700px] w-[700px]
             -translate-y-1/2 rounded-full border border-white/5"
    >
      <div class="absolute inset-20 rounded-full border border-white/5" />
      <div class="absolute inset-36 rounded-full border border-white/5" />
    </div>

    <!-- FLOATING ICONS -->
    <div class="absolute inset-0 z-20">
      <div
          v-for="(icon, i) in icons"
          :key="i"
          class="absolute flex h-20 w-20 items-center justify-center rounded-xl
               border border-white/15 bg-white/10 backdrop-blur-xl
               text-white shadow-lg
               transition-transform duration-300 will-change-transform"
          :style="iconStyle(icon)"
      >
        <component :is="icon.component" class="h-8 w-8 opacity-80" />
      </div>
    </div>

    <!-- CONTENT SLOT -->
    <div class="relative z-30 px-6 pt-40">
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { IconBrandJavascript, IconBrandReact, IconBrandTypescript } from '@tabler/icons-vue'

const canvas = ref<HTMLCanvasElement | null>(null)
const container = ref<HTMLElement | null>(null)

const mouse = { x: 0, y: 0 }
let ctx: CanvasRenderingContext2D | null = null
let stars: { x: number; y: number; r: number; s: number }[] = []
let animationId = 0

const icons = [
  { x: 70, y: 30, component: IconBrandReact, depth: 12 },
  { x: 80, y: 45, component: IconBrandJavascript, depth: 18 },
  { x: 65, y: 55, component: IconBrandTypescript, depth: 10 }
]

/* ---------------- STARFIELD ---------------- */

function initStars() {
  if (!canvas.value) return
  const w = canvas.value.width = window.innerWidth
  const h = canvas.value.height = window.innerHeight

  stars = Array.from({ length: Math.min(300, w / 3) }).map(() => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.2,
    s: Math.random() * 0.4 + 0.1
  }))
}

function drawStars() {
  if (!ctx || !canvas.value) return
  ctx.clearRect(0, 0, canvas.value.width, canvas.value.height)

  ctx.fillStyle = '#fff'
  stars.forEach(star => {
    star.y += star.s
    if (star.y > canvas.value!.height) star.y = 0

    ctx.globalAlpha = 0.6
    ctx.beginPath()
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2)
    ctx.fill()
  })

  animationId = requestAnimationFrame(drawStars)
}

/* ---------------- PARALLAX ---------------- */

function onMouseMove(e: MouseEvent) {
  const rect = container.value?.getBoundingClientRect()
  if (!rect) return
  mouse.x = (e.clientX - rect.width / 2) / rect.width
  mouse.y = (e.clientY - rect.height / 2) / rect.height
}

function iconStyle(icon: any) {
  return {
    left: `${icon.x}%`,
    top: `${icon.y}%`,
    transform: `translate(-50%, -50%) translate(${mouse.x * icon.depth}px, ${mouse.y * icon.depth}px)`
  }
}

/* ---------------- LIFECYCLE ---------------- */

onMounted(() => {
  if (!canvas.value) return
  ctx = canvas.value.getContext('2d')
  initStars()
  drawStars()
  window.addEventListener('resize', initStars)
})

onUnmounted(() => {
  cancelAnimationFrame(animationId)
  window.removeEventListener('resize', initStars)
})
</script>
