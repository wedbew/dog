export interface DogImage {
  url: string
  breed: string
}

export interface DogApiResponse {
  message: string | string[] | Record<string, string[]>
  status: string
}


