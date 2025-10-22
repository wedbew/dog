import type { DogImage, DogApiResponse } from '../types/dog'

const API_BASE = 'https://dog.ceo/api'

function extractBreedFromUrl(url: string): string {
  // URL format: https://images.dog.ceo/breeds/{breed}/image.jpg
  // or https://images.dog.ceo/breeds/{breed}-{sub-breed}/image.jpg
  const match = url.match(/breeds\/([^/]+)\//)
  if (match) {
    const breedPart = match[1]
    // Convert "hound-afghan" to "Afghan Hound"
    const parts = breedPart.split('-')
    if (parts.length > 1) {
      return parts.slice(1).concat(parts[0]).map(capitalize).join(' ')
    }
    return capitalize(breedPart)
  }
  return 'Unknown Breed'
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

export async function getRandomDogImage(): Promise<DogImage> {
  const response = await fetch(`${API_BASE}/breeds/image/random`)
  const data: DogApiResponse = await response.json()
  
  if (data.status === 'success' && typeof data.message === 'string') {
    return {
      url: data.message,
      breed: extractBreedFromUrl(data.message)
    }
  }
  
  throw new Error('Failed to fetch dog image')
}

export async function getMultipleRandomDogs(count: number): Promise<DogImage[]> {
  const response = await fetch(`${API_BASE}/breeds/image/random/${count}`)
  const data: DogApiResponse = await response.json()
  
  if (data.status === 'success' && Array.isArray(data.message)) {
    return data.message.map(url => ({
      url,
      breed: extractBreedFromUrl(url)
    }))
  }
  
  throw new Error('Failed to fetch dog images')
}


