<script setup>
import { ref, onMounted } from 'vue'
import Sentence from './Sentence.vue';
import Weather from './Weather.vue';
import HotBoard from './HotBoard.vue';
import EpicGame from './EpicGame.vue';
import TodayLuck from './TodayLuck.vue';
</script>

<template>
  <Sentence></Sentence>
  <Weather></Weather><HotBoard></HotBoard><EpicGame></EpicGame>
  <TodayLuck></TodayLuck>
</template>

<style scoped>
</style>
