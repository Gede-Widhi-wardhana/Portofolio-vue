
<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'

const props = defineProps({
  isDark: {
    type: Boolean,
    default: false,
  },
})

const canvasRef = ref(null)

let context = null
let animationId = null
let particles = []
let canvasWidth = 0
let canvasHeight = 0
const gerakMinim = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const mouse = {
  x: -1000,
  y: -1000,
}

// ======================================
// KONFIGURASI WARNA
// Silakan ganti warna sesuai keinginanmu
// ======================================

const particleColors = {
  light: [
    '#ebd98e',
    '#8eebd9',
    '#d98eeb',
  ],

  dark: [
    '#FF00BF',
    '#BF00FF',
    '#4000FF',
  ],
}

// Mengambil warna sesuai tema
function getParticleColor() {
  const palette = props.isDark
    ? particleColors.dark
    : particleColors.light

  return palette[Math.floor(Math.random() * palette.length)]
}

// ======================================
// CLASS PARTICLE
// ======================================

class Particle {
  constructor() {
    this.x = Math.random() * canvasWidth
    this.y = Math.random() * canvasHeight

    // Kecepatan gerakan
    this.vx = Math.random() * 0.6 - 0.3
    this.vy = Math.random() * 0.6 - 0.3

    // Ukuran bintang
    this.radius = Math.random() * 2 + 0.5

    // Warna partikel
    this.color = getParticleColor()

    // Efek berkelap-kelip
    this.opacity = Math.random() * 0.5 + 0.3
    this.twinkleSpeed = Math.random() * 0.015 + 0.005
    this.twinkleDirection = Math.random() > 0.5 ? 1 : -1

    // Intensitas cahaya
    this.glow = Math.random() * 11 + 3
  }

  update() {
    this.x += this.vx
    this.y += this.vy

    // Pantulan batas layar
    if (this.x < 0 || this.x > canvasWidth) {
      this.vx *= -1
    }

    if (this.y < 0 || this.y > canvasHeight) {
      this.vy *= -1
    }

    // Efek twinkle
    this.opacity += this.twinkleSpeed * this.twinkleDirection

    if (this.opacity >= 1) {
      this.opacity = 1
      this.twinkleDirection = -1
    }

    if (this.opacity <= 0.2) {
      this.opacity = 0.2
      this.twinkleDirection = 1
    }

    // Interaksi mouse: partikel menjauh
    const dx = this.x - mouse.x
    const dy = this.y - mouse.y
    const distance = Math.sqrt(dx * dx + dy * dy)

    if (distance < 120 && distance > 0) {
      this.vx += (dx / distance) * 0.04
      this.vy += (dy / distance) * 0.04
    }

    // Membatasi kecepatan
    this.vx = Math.max(-1, Math.min(1, this.vx))
    this.vy = Math.max(-1, Math.min(1, this.vy))
  }

  draw() {
    context.save()

    context.globalAlpha = this.opacity
    context.fillStyle = this.color

    // Efek cahaya bintang
    context.shadowBlur = this.glow
    context.shadowColor = this.color

    context.beginPath()
    context.arc(
      this.x,
      this.y,
      this.radius,
      0,
      Math.PI * 2
    )
    context.fill()

    context.restore()
  }
}

// ======================================
// CANVAS
// ======================================

function resizeCanvas() {
  const canvas = canvasRef.value
  if (!canvas) return

  const dpr = window.devicePixelRatio || 1

  canvasWidth = window.innerWidth
  canvasHeight = window.innerHeight

  canvas.width = canvasWidth * dpr
  canvas.height = canvasHeight * dpr

  context.setTransform(dpr, 0, 0, dpr, 0, 0)

  const numParticles = Math.min(
    Math.floor(canvasWidth * canvasHeight / 9000),
    250
  )

  particles = Array.from(
    { length: numParticles },
    () => new Particle()
  )
}

// Di HP, bilah alamat mengubah tinggi layar saat digulir.
// Partikel hanya dibuat ulang jika perubahannya besar.
function handleResize() {
  if (window.innerWidth === canvasWidth && Math.abs(window.innerHeight - canvasHeight) < 150) return
  resizeCanvas()
  if (gerakMinim) animate()
}

// Mengganti warna semua partikel saat tema berubah
function updateParticleColors() {
  particles.forEach((particle) => {
    particle.color = getParticleColor()
  })
  if (gerakMinim) animate()
}

function animate() {
  context.clearRect(0, 0, canvasWidth, canvasHeight)

  particles.forEach((particle) => {
    particle.update()
    particle.draw()
  })

  if (!gerakMinim) animationId = requestAnimationFrame(animate)
}

// ======================================
// MOUSE EVENTS
// ======================================

function handleMouseMove(event) {
  mouse.x = event.clientX
  mouse.y = event.clientY
}

function handleMouseLeave() {
  mouse.x = -1000
  mouse.y = -1000
}

// ======================================
// LIFECYCLE
// ======================================

watch(
  () => props.isDark,
  () => {
    updateParticleColors()
  }
)

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas) return

  context = canvas.getContext('2d')
  if (!context) return

  resizeCanvas()

  window.addEventListener('resize', handleResize)
  window.addEventListener('mousemove', handleMouseMove)
  window.addEventListener('mouseleave', handleMouseLeave)

  animate()
})

onUnmounted(() => {
  cancelAnimationFrame(animationId)

  window.removeEventListener('resize', handleResize)
  window.removeEventListener('mousemove', handleMouseMove)
  window.removeEventListener('mouseleave', handleMouseLeave)
})
</script>

<template>
  <canvas ref="canvasRef" class="particle-canvas"></canvas>
</template>

<style scoped>
.particle-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}
</style>
