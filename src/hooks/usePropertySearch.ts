import { useCallback, useMemo, useState } from 'react'
import type { Filters, Property } from '@/types'

export function usePropertySearch(properties: Property[], filters: Filters, pageSize = 12) {
  const filterKey = JSON.stringify([filters, pageSize])
  const [pagination, setPagination] = useState({ filterKey, count: pageSize })
  const count = pagination.filterKey === filterKey ? pagination.count : pageSize

  const results = useMemo(
    () =>
      properties.filter(
        (p) =>
          p.price <= filters.maxPrice &&
          p.rating >= filters.minRating &&
          p.location.toLowerCase().includes(filters.query.toLowerCase())
      ),
    [properties, filters]
  )

  const items = useMemo(() => results.slice(0, count), [results, count])
  const loadMore = useCallback(
    () =>
      setPagination((current) => ({
        filterKey,
        count: (current.filterKey === filterKey ? current.count : pageSize) + pageSize,
      })),
    [filterKey, pageSize]
  )

  return { items, total: results.length, hasMore: count < results.length, loadMore }
}
