<script setup>
defineProps({ href: String, variant: { type: String, default: 'outline' } })
</script>
<template><a :href="href" class="pill" :class="variant"><slot /><i>↗</i></a></template>
