<script setup lang="ts">
import { Heart } from 'lucide-vue-next'
import FavoriteItem from './FavoriteItem.vue'
import type { DogImage } from '../types/dog'

defineProps<{
  favorites: DogImage[]
}>()

defineEmits<{
  selectFavorite: [dog: DogImage]
  removeFavorite: [index: number]
}>()
</script>

<template>
  <div class="lg:w-80">
    <div class="bg-white rounded-2xl shadow-xl p-6 sticky top-8">
      <h3 class="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <Heart :size="24" fill="currentColor" class="text-red-500" />
        Favorites
      </h3>
      
      <div v-if="favorites.length === 0" class="text-center py-8 text-gray-400">
        <Heart :size="64" class="mx-auto mb-2 opacity-50" />
        <p class="text-sm">No favorites yet</p>
      </div>

      <div v-else class="space-y-3 max-h-[600px] overflow-y-auto px-1 -mx-1 py-1 -my-1">
        <FavoriteItem
          v-for="(dog, index) in favorites"
          :key="index"
          :dog="dog"
          @select="$emit('selectFavorite', $event)"
          @remove="$emit('removeFavorite', index)"
        />
      </div>
    </div>
  </div>
</template>

