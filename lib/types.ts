export interface Artwork {
  id: string
  slug: string
  title: string
  artist: string
  description: string
  price?: number
  currency: string
  images: string[]
  category: string
  medium: string
  dimensions: {
    width: number
    height: number
    unit: string
  }
  year: number
  availability: boolean
  featured: boolean
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  image: string
}

export interface ArtClass {
  id: string
  slug: string
  title: string
  instructor: string
  description: string
  price: number
  currency: string
  duration: string
  level: "Beginner" | "Intermediate" | "Advanced"
  image: string
  schedule: string
  curriculum: string[]
  maxStudents: number
}

export interface Testimonial {
  id: string
  name: string
  role: string
  content: string
  image: string
  rating: number
}

export interface Artist {
  id: string
  name: string
  bio: string
  image: string
  specialization: string
  artworks: string[]
}
