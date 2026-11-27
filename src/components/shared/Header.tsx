import { useCurrency, type Currency } from '@/context/CurrencyContext'
import { useWishlist } from '@/context/WishlistContext'
import ThemeToggle from '@/components/shared/ThemeToggle'

export default function Header() {
  const { currency, setCurrency } = useCurrency()
  const { ids } = useWishlist()

  return (
    <header className="flex items-center justify-between mb-6">
      <h1 className="text-2xl font-bold text-rose-500">airbnb</h1>
      <div className="flex items-center gap-3">
        <span>❤️ {ids.length}</span>
        <select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)}
          className="border rounded p-1 dark:bg-gray-800">
          <option>USD</option>
          <option>EUR</option>
          <option>AZN</option>
        </select>
        <ThemeToggle />
      </div>
    </header>
  )
}