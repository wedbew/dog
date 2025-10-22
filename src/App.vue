<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { DogImage } from './types/dog'
import { getRandomDogImage, getMultipleRandomDogs } from './services/dogApi'
import LoadingSpinner from './components/LoadingSpinner.vue'
import DogCard from './components/DogCard.vue'
import ThumbnailGrid from './components/ThumbnailGrid.vue'
import FavoritesList from './components/FavoritesList.vue'

const mainDog = ref<DogImage | null>(null)
const thumbnails = ref<DogImage[]>([])
const favorites = ref<DogImage[]>([])
const isLoading = ref(true)

async function loadDogs() {
  isLoading.value = true
  try {
    const [main, thumbs] = await Promise.all([
      getRandomDogImage(),
      getMultipleRandomDogs(10)
    ])
    mainDog.value = main
    thumbnails.value = thumbs
  } catch (error) {
    console.error('Error loading dogs:', error)
  } finally {
    isLoading.value = false
  }
}

function selectThumbnail(dog: DogImage) {
  mainDog.value = dog
}

function addToFavorites() {
  if (mainDog.value && !favorites.value.some(fav => fav.url === mainDog.value?.url)) {
    favorites.value.push({ ...mainDog.value })
  }
}

function removeFromFavorites(index: number) {
  favorites.value.splice(index, 1)
}

function selectFavorite(dog: DogImage) {
  mainDog.value = dog
}

onMounted(() => {
  loadDogs()
})
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <div class="container mx-auto px-4 py-8">
      <!-- Loading State -->
      <LoadingSpinner v-if="isLoading" />

      <!-- Main Content -->
      <div v-else class="flex flex-col lg:flex-row gap-8">
        <!-- Left Side: Main Image and Thumbnails -->
        <div class="flex-1">
          <DogCard 
            :dog="mainDog" 
            @add-to-favorites="addToFavorites"
            class="mb-8"
          />
          
          <ThumbnailGrid 
            :thumbnails="thumbnails"
            @select-thumbnail="selectThumbnail"
          />
        </div>

        <!-- Right Side: Favorites -->
        <FavoritesList 
          :favorites="favorites"
          @select-favorite="selectFavorite"
          @remove-favorite="removeFromFavorites"
        />
      </div>
    </div>
  </div>
</template>

