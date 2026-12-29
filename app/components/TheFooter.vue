<script setup>
import site from '~/data/site'
</script>
<template>
  <footer id="contact" class="footer">
    <div class="shell section">
      <h2 v-reveal class="title">Have a project in mind? Let’s get to work.</h2>
      <PillButton :href="`mailto:${site.email}`" variant="light">Email me</PillButton>
      <div class="links">
        <a :href="`mailto:${site.email}`">{{ site.email }}</a>
        <a v-for="s in site.socials" :key="s.label" :href="s.url" target="_blank" rel="noopener">{{ s.label }}</a>
      </div>
      <small>© {{ new Date().getFullYear() }} {{ site.name }}. All rights reserved.</small>
    </div>
    <div class="watermark">{{ site.watermark }}</div>
  </footer>
</template>
