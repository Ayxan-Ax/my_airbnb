import { memo, useState } from 'react'
import type { Property } from '@/types'
import { useCurrency } from '@/context/CurrencyContext'

interface Props {
  property: Property
  liked: boolean
  onToggle: (id: number) => void
  onOpen: (property: Property) => void
}

function PropertyCard({ property, liked, onToggle, onOpen }: Props) {
  const { format } = useCurrency()
  const [loaded, setLoaded] = useState(false)

  return (
    <div className="rounded-xl overflow-hidden shadow bg-white dark:bg-gray-800">
      <div className="relative h-48 bg-gray-200 dark:bg-gray-700">
        <button
          type="button"
          onClick={() => onOpen(property)}
          aria-label={`View ${property.title}`}
          className="block h-full w-full cursor-pointer"
        >
          <img
            src={property.images[0]}
            alt=""
            loading="lazy"
            decoding="async"
            onLoad={() => setLoaded(true)}
            className={`w-full h-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          />
        </button>
        <button
          onClick={() => onToggle(property.id)}
          aria-pressed={liked}
          aria-label="Toggle favorite"
          className="absolute top-2 right-2 text-2xl"
        >
          {liked ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="p-4">
        <h3 className="font-semibold">
          <button onClick={() => onOpen(property)} className="text-left hover:underline">{property.title}</button>
        </h3>
        <p className="text-sm text-gray-500">{property.location} · ⭐ {property.rating}</p>
        <p className="mt-1"><b>{format(property.price)}</b> / night</p>
      </div>
    </div>
  )
}

export default memo(
  PropertyCard,
  (previous, next) =>
    previous.property.id === next.property.id &&
    previous.liked === next.liked &&
    previous.onToggle === next.onToggle &&
    previous.onOpen === next.onOpen
)