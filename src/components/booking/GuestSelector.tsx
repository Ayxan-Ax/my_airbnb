import { useBookingForm } from '@/hooks/useBookingForm'

export default function GuestSelector() {
  const { state, setGuests } = useBookingForm()

  return (
    <div className="flex items-center gap-3">
      <span>Guests</span>
      <button onClick={() => setGuests(state.guests - 1)} aria-label="Remove guest" className="border rounded px-3">−</button>
      <span>{state.guests}</span>
      <button onClick={() => setGuests(state.guests + 1)} aria-label="Add guest" className="border rounded px-3">+</button>
    </div>
  )
}