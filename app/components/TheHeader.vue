<script setup>
import site from '~/data/site'
const links = [['Home', '#home'], ['About', '#about'], ['Projects', '#works'], ['Resume', '#services'], ['Contact', '#contact']]
const { $lenis } = useNuxtApp()
const open = ref(false), time = ref('9:41am'), date = ref('')
watch(open, v => { v ? $lenis.stop() : $lenis.start(); document.documentElement.classList.toggle('locked', v) })
let timer
const esc = e => { if (e.key === 'Escape') open.value = false }
const clock = () => {
  const d = new Date(), h = d.getHours()
  time.value = `${h % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')}${h < 12 ? 'am' : 'pm'}`
  date.value = `${d.getDate()} ${d.toLocaleString('en', { month: 'long' })}, ${d.getFullYear()}`
}
onMounted(() => { clock(); timer = setInterval(clock, 1000); addEventListener('keydown', esc) })
onUnmounted(() => { clearInterval(timer); removeEventListener('keydown', esc) })
const go = (hash) => { open.value = false; nextTick(() => $lenis.scrollTo(hash)) }
</script>
<template>
  <header class="header shell">
    <a href="#home" class="brand"><span class="accent">✦</span> {{ site.name }}</a>
    <nav class="topnav"><a v-for="[l, h] in links" :key="l" :href="h">{{ l }}</a></nav>
    <div class="row">
      <div class="chip clock">Local time <b>{{ time }}</b> • <b>{{ date }}</b></div>
      <button class="chip" @click="open = true">☰ Menu</button>
    </div>
  </header>
  <Transition name="fade">
    <div v-if="open" class="menu">
      <div class="shell top"><span class="brand">✦ {{ site.name }}</span><button class="chip" @click="open = false">✕ Close</button></div>
      <nav class="shell">
        <button v-for="([l, h], i) in links" :key="l" :style="{ animationDelay: i * 45 + 80 + 'ms' }" @click="go(h)"><small>0{{ i + 1 }}</small>{{ l }}</button>
      </nav>
      <div class="shell bottom">Local time — {{ time }}</div>
    </div>
  </Transition>
</template>
