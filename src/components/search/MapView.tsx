import { useMemo } from 'react'
import { useSearch } from '@/context/SearchContext'
import type { Property } from '@/types'

export default function MapView({ properties }: { properties: Property[] }) {
  const { filters, update } = useSearch()

  const counts = useMemo(() => {
    const locations = new Map<string, number>()
    for (const property of properties) {
      locations.set(property.location, (locations.get(property.location) ?? 0) + 1)
    }
    return [...locations]
  }, [properties])

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {counts.map(([location, count]) => {
        const active = filters.query === location
        return (
          <button
            key={location}
            aria-pressed={active}
            onClick={() => update({ query: active ? '' : location })}
            className={`border rounded-full px-3 py-1 text-sm ${active ? 'bg-rose-500 text-white' : ''}`}
          >
            📍 {location} ({count})
          </button>
        )
      })}
    </div>
  )
}