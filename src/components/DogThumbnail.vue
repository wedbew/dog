<script setup lang="ts">
import type { DogImage } from '../types/dog'

defineProps<{
  dog: DogImage
}>()

defineEmits<{
  select: [dog: DogImage]
}>()
</script>

<template>
  <div
    @click="$emit('select', dog)"
    class="cursor-pointer group relative overflow-hidden rounded-lg shadow-md transition-all duration-300 hover:shadow-xl hover:scale-110"
  >
    <img
      :src="dog.url"
      :alt="dog.breed"
      class="w-full h-32 object-cover"
    />
    <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
      <p class="text-white text-xs font-semibold truncate">{{ dog.breed }}</p>
    </div>
  </div>
</template>

