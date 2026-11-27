import { useReviews } from '@/hooks/useReviews'
import ReviewSystem from '@/components/user/ReviewSystem'

export default function PropertyReviews({ propertyId }: { propertyId: number }) {
  const { reviews, add, average } = useReviews(propertyId)

  return (
    <section>
      <h3 className="font-semibold mb-2">
        Reviews {reviews.length > 0 && `· ⭐ ${average.toFixed(1)} (${reviews.length})`}
      </h3>
      <ul className="space-y-2 mb-4">
        {reviews.length === 0 && <li className="text-sm text-gray-500">No reviews yet</li>}
        {reviews.map((review) => (
          <li key={review.id} className="text-sm border rounded p-2">
            <b>{review.author}</b> · {'⭐'.repeat(review.rating)}
            <p>{review.text}</p>
          </li>
        ))}
      </ul>
      <ReviewSystem onSubmit={add} />
    </section>
  )
}