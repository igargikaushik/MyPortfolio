<script setup>
import site from '~/data/site'
</script>
<template>
  <section id="services" class="shell section">
    <h2 class="title">What I can build</h2>
    <ul class="services">
      <li v-for="(s, i) in site.services" :key="s.title" v-reveal="i * 80">
        <a :href="`mailto:${site.email}?subject=${encodeURIComponent(s.title)}`">
          <small>0{{ i + 1 }}</small><h3>{{ s.title }}</h3><p>{{ s.text }}</p><i>↗</i>
        </a>
      </li>
    </ul>
  </section>
</template>
