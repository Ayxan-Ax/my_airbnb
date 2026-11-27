import { useLocalStorage } from '@/hooks/useLocalStorage'
import { useCurrency } from '@/context/CurrencyContext'
import type { Booking } from '@/types'

export default function BookingHistory() {
  const [bookings, setBookings] = useLocalStorage<Booking[]>('bookings', [])
  const { format } = useCurrency()

  if (bookings.length === 0) return <p className="text-gray-500">No bookings yet.</p>

  return (
    <ul className="space-y-3">
      {bookings.map((booking) => (
        <li key={booking.id} className="border rounded-xl p-4 flex justify-between items-center">
          <div>
            <p className="font-semibold">{booking.title}</p>
            <p className="text-sm text-gray-500">
              {booking.checkIn} → {booking.checkOut} · {booking.guests} guest(s)
            </p>
          </div>
          <div className="text-right">
            <p className="font-bold">{format(booking.total)}</p>
            <button
              onClick={() => setBookings((current) => current.filter((item) => item.id !== booking.id))}
              className="text-sm text-rose-500"
            >
              Cancel
            </button>
          </div>
        </li>
      ))}
    </ul>
  )
}