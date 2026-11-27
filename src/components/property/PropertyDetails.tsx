import { useEffect } from 'react'
import Modal from '@/components/shared/Modal'
import PropertyGallery from './PropertyGallery'
import PropertyMap from './PropertyMap'
import PropertyReviews from './PropertyReviews'
import BookingForm from '@/components/booking/BookingForm'
import { useCurrency } from '@/context/CurrencyContext'
import { useBooking } from '@/context/BookingContext'
import type { Property } from '@/types'

export default function PropertyDetails({ property, onClose }: { property: Property; onClose: () => void }) {
  const { format } = useCurrency()
  const { dispatch } = useBooking()

  useEffect(() => {
    dispatch({ type: 'select_property', id: property.id })
  }, [dispatch, property.id])

  return (
    <Modal title={property.title} onClose={onClose}>
      <PropertyGallery images={property.images} />
      <p className="mt-3 text-gray-500">
        {property.location} · ⭐ {property.rating} · {format(property.price)} / night
      </p>
      <div className="grid gap-6 md:grid-cols-2 mt-6">
        <div className="space-y-6">
          <PropertyMap location={property.location} />
          <PropertyReviews propertyId={property.id} />
        </div>
        <BookingForm property={property} onDone={onClose} />
      </div>
    </Modal>
  )
}