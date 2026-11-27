import { useState } from 'react'
import { useBookingForm } from '@/hooks/useBookingForm'

export default function DatePicker() {
  const { state, nights, setDates } = useBookingForm()
  const { checkIn, checkOut } = state
  const [today] = useState(() => new Date().toISOString().split('T')[0])

  return (
    <div className="flex flex-col gap-2 max-w-xs">
      <label>
        Check-in
        <input type="date" min={today} value={checkIn}
          onChange={(e) => setDates(e.target.value, e.target.value >= checkOut ? '' : checkOut)}
          className="block border rounded p-2 w-full dark:bg-gray-800" />
      </label>
      <label>
        Check-out
        <input type="date" min={checkIn || today} value={checkOut}
          onChange={(e) => setDates(checkIn, e.target.value)}
          className="block border rounded p-2 w-full dark:bg-gray-800" />
      </label>
      {nights > 0 && <p>{nights} night(s)</p>}
    </div>
  )
}