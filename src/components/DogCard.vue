<script setup lang="ts">
import { Heart } from 'lucide-vue-next'
import type { DogImage } from '../types/dog'

defineProps<{
  dog: DogImage | null
}>()

defineEmits<{
  addToFavorites: []
}>()
</script>

<template>
  <div class="bg-white rounded-2xl shadow-2xl p-6">
    <div v-if="dog" class="space-y-4">
      <div class="flex justify-between items-center">
        <h2 class="text-3xl font-bold text-gray-800">{{ dog.breed }}</h2>
        <button
          @click="$emit('addToFavorites')"
          class="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2"
        >
          <Heart :size="20" fill="currentColor" />
          Add to Favorites
        </button>
      </div>
      <div class="relative overflow-hidden rounded-xl shadow-lg bg-gray-100">
        <img
          :src="dog.url"
          :alt="dog.breed"
          class="w-full h-96 object-contain"
        />
      </div>
    </div>
  </div>
</template>

