import { useMemo } from 'react'
import { useWishlist } from '@/context/WishlistContext'
import PropertyCard from '@/components/property/PropertyCard'
import Button from '@/components/shared/Button'
import type { Property } from '@/types'

export default function Wishlist({
  properties,
  onOpen,
}: {
  properties: Property[]
  onOpen: (property: Property) => void
}) {
  const { ids, toggle, clear } = useWishlist()
  const saved = useMemo(() => properties.filter((property) => ids.includes(property.id)), [properties, ids])

  if (saved.length === 0) return <p className="text-gray-500">No favorites yet.</p>

  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <p>{saved.length} saved</p>
        <Button variant="outline" onClick={clear}>Clear all</Button>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {saved.map((property) => (
          <PropertyCard
            key={property.id}
            property={property}
            liked
            onToggle={toggle}
            onOpen={onOpen}
          />
        ))}
      </div>
    </>
  )
}