<script setup>
import site from '~/data/site'
const h = site.hero
const box = ref(null), canvas = ref(null)
let stop = () => {}
onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const cv = canvas.value, ctx = cv.getContext('2d')
  const cover = document.createElement('canvas'), brush = document.createElement('canvas')
  const bx = brush.getContext('2d'), img = new Image()
  const dpr = Math.min(devicePixelRatio, 2), r = 143 * dpr, d = Math.ceil(r * 2), c = d / 2
  brush.width = brush.height = d
  let points = [], last = null, idle = 121, raf
  const size = () => {
    const b = box.value.getBoundingClientRect()
    cv.width = cover.width = Math.round(b.width * dpr)
    cv.height = cover.height = Math.round(b.height * dpr)
    if (!img.naturalWidth) return
    const s = Math.max(cv.width / img.width, cv.height / img.height)
    cover.getContext('2d').drawImage(img, (cv.width - img.width * s) / 2, (cv.height - img.height * s) / 2, img.width * s, img.height * s)
  }
  const move = (e) => {
    const b = cv.getBoundingClientRect(), x = (e.clientX - b.left) * dpr, y = (e.clientY - b.top) * dpr
    if (x < -r || y < -r || x > cv.width + r || y > cv.height + r) { last = null; return }
    const from = last || { x, y }
    const n = Math.max(1, Math.min(Math.ceil(Math.hypot(x - from.x, y - from.y) / Math.max(r * 0.3, 1)), 60))
    for (let i = 1; i <= n; i++) points.push([from.x + (x - from.x) * i / n, from.y + (y - from.y) * i / n])
    last = { x, y }
  }
  const stamp = ([x, y]) => {
    bx.globalCompositeOperation = 'source-over'; bx.clearRect(0, 0, d, d)
    const g = bx.createRadialGradient(c, c, 0, c, c, r)
    g.addColorStop(0, '#fff'); g.addColorStop(0.55, 'rgba(255,255,255,.82)'); g.addColorStop(1, 'rgba(255,255,255,0)')
    bx.fillStyle = g; bx.fillRect(0, 0, d, d)
    bx.globalCompositeOperation = 'source-in'; bx.drawImage(cover, c - x, c - y)
    ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(brush, x - c, y - c)
  }
  const tick = () => {
    raf = requestAnimationFrame(tick)
    idle = points.length ? 0 : idle + 1
    if (idle > 120) return
    ctx.globalCompositeOperation = 'destination-out'
    ctx.fillStyle = `rgba(0,0,0,${points.length ? 0.016 : Math.min(0.016 + idle * 0.004, 0.5)})`
    ctx.fillRect(0, 0, cv.width, cv.height)
    if (img.naturalWidth) points.forEach(stamp)
    points = []
    if (idle === 120) ctx.clearRect(0, 0, cv.width, cv.height)
  }
  img.onload = size; img.src = h.revealImage
  const ro = new ResizeObserver(size); ro.observe(box.value)
  addEventListener('pointermove', move); tick()
  stop = () => { cancelAnimationFrame(raf); ro.disconnect(); removeEventListener('pointermove', move) }
})
onUnmounted(() => stop())
</script>
<template>
  <section id="home" class="hero">
    <div ref="box" class="liquid"><img :src="h.baseImage" alt=""><canvas ref="canvas" aria-hidden="true" /></div>
    <div v-reveal="300" class="watermark">{{ site.watermark }}</div>
    <div class="shell hero-body">
      <p v-reveal="200" class="eyebrow">{{ h.role }}</p>
      <h1 v-reveal.lines="250"><span v-for="(l, i) in h.title" :key="l"><span :style="{ '--i': i }">{{ l }}</span></span></h1>
      <p v-reveal="650"><span class="accent">💻</span> {{ h.proof }}</p>
      <div v-reveal="750" class="row">
        <PillButton :href="`mailto:${site.email}`" variant="dark">Contact</PillButton>
        <PillButton href="#works">View work</PillButton>
      </div>
      <div v-reveal="550" class="tools"><small>{{ h.toolsLabel }}</small><ul><li v-for="t in h.tools" :key="t">◉ {{ t }}</li></ul></div>
    </div>
  </section>
</template>
