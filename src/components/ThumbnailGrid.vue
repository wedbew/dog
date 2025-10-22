<script setup lang="ts">
import DogThumbnail from './DogThumbnail.vue'
import type { DogImage } from '../types/dog'

defineProps<{
  thumbnails: DogImage[]
}>()

defineEmits<{
  selectThumbnail: [dog: DogImage]
}>()
</script>

<template>
  <div class="bg-white rounded-2xl shadow-xl p-6">
    <h3 class="text-2xl font-bold text-gray-800 mb-4">Browse Dogs</h3>
    <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      <DogThumbnail
        v-for="(dog, index) in thumbnails"
        :key="index"
        :dog="dog"
        @select="$emit('selectThumbnail', $event)"
      />
    </div>
  </div>
</template>

