<script setup>
import site from '~/data/site'
useSeoMeta({ title: site.seoTitle, description: site.description })
</script>
<template>
  <TheLoader />
  <a class="skip" href="#main">Skip to content</a>
  <TheHeader />
  <main id="main">
    <HeroSection /><AboutSection /><BuildBand /><WorkSection /><SkillsSection /><StatsSection />
  </main>
  <TheFooter />
</template>
