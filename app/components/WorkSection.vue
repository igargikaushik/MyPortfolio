<script setup>
import site from '~/data/site'
</script>
<template>
  <section id="works" class="shell section">
    <h2 class="title center">Selected Projects</h2>
    <ul class="cards">
      <li v-for="(w, i) in site.work" :key="w.name" v-reveal="i * 90">
        <a :href="w.link" class="card">
          <img v-if="w.image" :src="w.image" alt="">
          <div class="meta"><span>{{ w.category }}, {{ w.year }}</span><i>↗</i></div>
          <span v-if="!w.image" class="mark">✦</span>
          <div class="info">
            <h3>{{ w.name }}</h3><p>{{ w.text }}</p>
            <div class="row"><span v-for="t in w.tags" :key="t" class="tag">{{ t }}</span></div>
          </div>
        </a>
      </li>
    </ul>
  </section>
</template>
