import Lenis from 'lenis'

export default defineNuxtPlugin((nuxtApp) => {
  let io
  if (import.meta.client) {
    const lenis = new Lenis({ smoothWheel: true, autoRaf: true, anchors: true })
    nuxtApp.provide('lenis', lenis)
    io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.setAttribute('data-in', ''); io.unobserve(e.target) }
    }), { threshold: 0.1 })
    const grid = () => {
      const w = innerWidth
      const size = 16 - (16 * (((1920 - w) / 1920) * 100 * 0.6666)) / 100
      document.documentElement.style.fontSize = w > 1920 ? size + 'px' : ''
    }
    grid(); addEventListener('resize', grid)
  }
  // v-reveal="delayMs", v-reveal.lines, v-reveal.words
  const attrs = b => ({ [b.modifiers.lines ? 'data-lines' : b.modifiers.words ? 'data-words' : 'data-rv']: '' })
  nuxtApp.vueApp.directive('reveal', {
    getSSRProps: attrs,
    mounted (el, b) {
      Object.keys(attrs(b)).forEach(k => el.setAttribute(k, ''))
      el.style.setProperty('--d', (b.value || 0) + 'ms')
      io.observe(el)
    },
    unmounted: el => io.unobserve(el)
  })
})
