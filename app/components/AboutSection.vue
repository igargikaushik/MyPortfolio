<script setup>
import site from '~/data/site'
const a = site.about
</script>
<template>
  <section id="about" class="shell section about">
    <div>
      <p class="eyebrow">About me</p>
      <img v-if="a.photo" :src="a.photo" :alt="site.name" class="photo">
      <div v-else class="globe" aria-hidden="true"> </div>
      <p>{{ a.note }} {{ site.location }}</p>
    </div>
    <div>
      <h2 v-reveal.words class="statement"><template v-for="(w, i) in `${a.lead} ${a.rest}`.split(' ')" :key="i"><span :style="{ '--i': i }" :class="{ muted: i >= a.lead.split(' ').length }">{{ w }}</span>{{ ' ' }}</template></h2>
      <div class="row socials"><a v-for="s in site.socials" :key="s.label" :href="s.url" target="_blank" rel="noopener" class="chip">{{ s.label }}</a></div>
    </div>
  </section>
</template>
