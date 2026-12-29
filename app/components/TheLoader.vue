<script setup>
import site from '~/data/site'
const { $lenis } = useNuxtApp()
const p = ref(0), done = ref(false), gone = ref(false)
onMounted(() => {
  history.scrollRestoration = 'manual'; scrollTo(0, 0)
  $lenis.stop(); document.documentElement.classList.add('locked')
  let start
  const tick = (now) => {
    start ??= now
    const t = Math.min((now - start) / 1300, 1)
    p.value = Math.round(100 * (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2))
    if (t < 1) return requestAnimationFrame(tick)
    done.value = true
    setTimeout(() => {
      gone.value = true; $lenis.start()
      document.documentElement.classList.remove('locked')
      document.documentElement.classList.add('ready')
    }, 700)
  }
  requestAnimationFrame(tick)
})
</script>
<template>
  <div v-if="!gone" class="loader" :class="{ done }">
    <div class="mid"><b>✦ {{ site.name }}</b><p>{{ site.tagline }}</p></div>
    <div class="bar"><i :style="{ width: p + '%' }" /></div>
    <div class="count"><span>Loading</span><span>{{ String(p).padStart(3, '0') }}</span></div>
  </div>
</template>
