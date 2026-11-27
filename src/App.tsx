import { lazy, Suspense, useCallback, useState } from 'react'
import { useSearch } from '@/context/SearchContext'
import { useWishlist } from '@/context/WishlistContext'
import type { Property } from '@/types'
import Header from '@/components/shared/Header'
import LoadingSpinner from '@/components/shared/LoadingSpinner'
import SearchFilters from '@/components/search/SearchFilters'
import SavedSearches from '@/components/search/SavedSearches'
import MapView from '@/components/search/MapView'
import { useFetch } from '@/hooks/useFetch'
import { useDebounce } from '@/hooks/useDebounce'
import { usePropertySearch } from '@/hooks/usePropertySearch'
import SearchResults from '@/components/search/SearchResults'
import Wishlist from '@/components/user/Wishlist'
import BookingHistory from '@/components/user/BookingHistory'
import UserProfile from '@/components/user/UserProfile'

const PropertyDetails = lazy(() => import('@/components/property/PropertyDetails'))

type Tab = 'explore' | 'wishlist' | 'bookings' | 'profile'
const tabs: Tab[] = ['explore', 'wishlist', 'bookings', 'profile']
const EMPTY: Property[] = []

export default function App() {
  const [tab, setTab] = useState<Tab>('explore')
  const [selected, setSelected] = useState<Property | null>(null)
  const openDetails = useCallback((property: Property) => setSelected(property), [])
  const closeDetails = useCallback(() => setSelected(null), [])
  const { filters } = useSearch()
  const debounced = useDebounce(filters)
  const { ids, toggle } = useWishlist()
  const { data, loading, error } = useFetch<Property[]>('/properties.json')
  const { items, total, hasMore, loadMore } = usePropertySearch(data ?? EMPTY, debounced)

  return (
    <main className="min-h-screen max-w-5xl mx-auto p-6 bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100">
      <Header />

      <nav aria-label="Sections" className="flex gap-2 mb-6">
        {tabs.map((currentTab) => (
          <button
            key={currentTab}
            onClick={() => setTab(currentTab)}
            aria-current={tab === currentTab ? 'page' : undefined}
            className={`px-3 py-1 rounded-full capitalize ${tab === currentTab ? 'bg-rose-500 text-white' : 'border'}`}
          >
            {currentTab}
          </button>
        ))}
      </nav>

      {loading && <LoadingSpinner />}
      {error && <p role="alert" className="text-red-500">Failed to load: {error}</p>}

      {data && tab === 'explore' && (
        <>
          <SearchFilters />
          <SavedSearches />
          <MapView properties={data} />
          <p className="mb-3 text-sm text-gray-500">{total} stays found</p>
          <SearchResults
            items={items}
            likedIds={ids}
            onToggle={toggle}
            onOpen={openDetails}
            hasMore={hasMore}
            onLoadMore={loadMore}
          />
        </>
      )}
      {data && tab === 'wishlist' && <Wishlist properties={data} onOpen={openDetails} />}
      {tab === 'bookings' && <BookingHistory />}
      {tab === 'profile' && <UserProfile />}

      {selected && (
        <Suspense fallback={<LoadingSpinner />}>
          <PropertyDetails property={selected} onClose={closeDetails} />
        </Suspense>
      )}
    </main>
  )
}