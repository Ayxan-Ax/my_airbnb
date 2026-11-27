import { useCallback } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import type { Review } from '@/types'

export function useReviews(propertyId: number) {
  const [reviews, setReviews] = useLocalStorage<Review[]>(`reviews:${propertyId}`, [])

  const add = useCallback(
    (review: Omit<Review, 'id'>) => setReviews((current) => [{ ...review, id: Date.now() }, ...current]),
    [setReviews]
  )
  const average = reviews.length
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    : 0

  return { reviews, add, average }
}
