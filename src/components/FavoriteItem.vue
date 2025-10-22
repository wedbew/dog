<script setup lang="ts">
import { X } from 'lucide-vue-next'
import type { DogImage } from '../types/dog'

defineProps<{
  dog: DogImage
}>()

defineEmits<{
  select: [dog: DogImage]
  remove: []
}>()
</script>

<template>
  <div class="group relative overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer">
    <div @click="$emit('select', dog)" class="flex items-center gap-3 p-2">
      <img
        :src="dog.url"
        :alt="dog.breed"
        class="w-16 h-16 object-cover rounded-md"
      />
      <p class="flex-1 text-sm font-semibold text-gray-700 truncate">{{ dog.breed }}</p>
    </div>
    <button
      @click="$emit('remove')"
      class="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1.5 transition-all duration-200 transform hover:scale-110 shadow-lg"
      title="Remove from favorites"
    >
      <X :size="16" />
    </button>
  </div>
</template>

