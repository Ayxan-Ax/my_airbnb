export interface Property {
  id: number
  title: string
  location: string
  price: number
  rating: number
  images: string[]
}

export interface Filters {
  maxPrice: number
  minRating: number
  query: string
}

export interface Review {
  id: number
  author: string
  rating: number
  text: string
}

export interface Booking {
  id: number
  title: string
  checkIn: string
  checkOut: string
  guests: number
  total: number
}