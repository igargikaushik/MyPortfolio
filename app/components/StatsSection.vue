<script setup>
/*import site from '~/data/site'
const el = ref(null), progress = ref(0)
const update = () => {
  const b = el.value.getBoundingClientRect()
  progress.value = Math.min(1, Math.max(0, (innerHeight - b.top) / (innerHeight / 2 + b.height / 2)))
}
onMounted(() => { addEventListener('scroll', update, { passive: true }); update() })
onUnmounted(() => removeEventListener('scroll', update))*/
</script>
<template>
  <section class="shell section">
    <div class="stats" style="text-align: center">
      <PillButton href="images/resume.pdf" variant="light" target="_blank">View resume</PillButton>
    </div>
  </section>
</template>
