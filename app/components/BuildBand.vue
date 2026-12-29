<template>
  <ul class="shell band">
    <li v-for="([w, v], i) in [['Idea', 'light'], ['Build', 'accent'], ['→', 'dark'], ['Impact', 'ghost']]" :key="w" v-reveal="i * 120"><div :class="v">{{ w }}</div></li>
  </ul>
</template>
