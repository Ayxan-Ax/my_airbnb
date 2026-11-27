import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Filters } from '@/types'

const defaults: Filters = { query: '', maxPrice: 200, minRating: 0 }

interface SearchCtx {
  filters: Filters
  update: (patch: Partial<Filters>) => void
  reset: () => void
}

const SearchContext = createContext<SearchCtx | null>(null)

export function SearchProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<Filters>(defaults)

  const update = useCallback((patch: Partial<Filters>) => setFilters((f) => ({ ...f, ...patch })), [])
  const reset = useCallback(() => setFilters(defaults), [])
  const value = useMemo(() => ({ filters, update, reset }), [filters, update, reset])

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>
}

export function useSearch() {
  const ctx = useContext(SearchContext)
  if (!ctx) throw new Error('useSearch must be used inside SearchProvider')
  return ctx
}