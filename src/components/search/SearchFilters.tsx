import { useSearch } from '@/context/SearchContext'

export default function SearchFilters() {
  const { filters, update, reset } = useSearch()

  return (
    <div className="flex flex-wrap gap-4 items-end mb-6">
      <input placeholder="Search location..." value={filters.query}
        onChange={(e) => update({ query: e.target.value })}
        className="border rounded p-2 dark:bg-gray-800" />
      <label>
        Max price: ${filters.maxPrice}
        <input type="range" min={20} max={200} value={filters.maxPrice}
          onChange={(e) => update({ maxPrice: +e.target.value })}
          className="block" />
      </label>
      <select value={filters.minRating}
        onChange={(e) => update({ minRating: +e.target.value })}
        className="border rounded p-2 dark:bg-gray-800">
        <option value={0}>Any rating</option>
        <option value={4}>4+</option>
        <option value={4.5}>4.5+</option>
      </select>
      <button onClick={reset} className="border rounded px-3 py-2">Reset</button>
    </div>
  )
}