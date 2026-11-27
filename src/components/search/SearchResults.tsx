import { memo, useMemo } from 'react'
import type { Property } from '@/types'
import PropertyCard from '@/components/property/PropertyCard'
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll'

interface Props {
  items: Property[]
  likedIds: number[]
  onToggle: (id: number) => void
  onOpen: (property: Property) => void
  hasMore: boolean
  onLoadMore: () => void
}

function SearchResults({ items, likedIds, onToggle, onOpen, hasMore, onLoadMore }: Props) {
  const liked = useMemo(() => new Set(likedIds), [likedIds])
  const sentinelRef = useInfiniteScroll(onLoadMore, hasMore)

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((property) => (
          <PropertyCard
            key={property.id}
            property={property}
            liked={liked.has(property.id)}
            onToggle={onToggle}
            onOpen={onOpen}
          />
        ))}
      </div>
      {hasMore && <div ref={sentinelRef} key={items.length} aria-hidden="true" className="h-10" />}
    </>
  )
}

export default memo(SearchResults)