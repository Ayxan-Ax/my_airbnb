import { useLocalStorage } from '@/hooks/useLocalStorage'
import { useSearch } from '@/context/SearchContext'
import { useToast } from '@/context/ToastContext'
import Button from '@/components/shared/Button'
import type { Filters } from '@/types'

interface Saved {
  id: number
  filters: Filters
}

export default function SavedSearches() {
  const { filters, update } = useSearch()
  const [saved, setSaved] = useLocalStorage<Saved[]>('saved-searches', [])
  const toast = useToast()

  const save = () => {
    setSaved((current) => [...current, { id: Date.now(), filters: { ...filters } }])
    toast('Search saved')
  }

  return (
    <div className="flex flex-wrap items-center gap-2 mb-6 text-sm">
      <Button variant="outline" onClick={save}>Save search</Button>
      {saved.map((entry) => (
        <span key={entry.id} className="border rounded-full px-3 py-1 flex gap-2">
          <button onClick={() => update(entry.filters)}>
            {entry.filters.query || 'Any'} · ≤${entry.filters.maxPrice} · {entry.filters.minRating}+
          </button>
          <button
            aria-label="Delete saved search"
            onClick={() => setSaved((current) => current.filter((item) => item.id !== entry.id))}
          >
            ×
          </button>
        </span>
      ))}
    </div>
  )
}