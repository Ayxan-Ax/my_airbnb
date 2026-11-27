import { useBookingForm } from '@/hooks/useBookingForm'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { useToast } from '@/context/ToastContext'
import { calcPrice } from '@/utils/price'
import type { Booking, Property } from '@/types'
import Button from '@/components/shared/Button'
import DatePicker from './DatePicker'
import GuestSelector from './GuestSelector'
import PriceCalculator from './PriceCalculator'
import PaymentForm from './PaymentForm'

const labels = ['Dates', 'Guests', 'Payment']

export default function BookingForm({ property, onDone }: { property: Property; onDone: () => void }) {
  const { state, nights, stepError, canNext, next, back, reset } = useBookingForm()
  const [, setBookings] = useLocalStorage<Booking[]>('bookings', [])
  const toast = useToast()

  const pay = () => {
    const price = calcPrice(state.checkIn, state.checkOut, property.price)
    if (!price) {
      throw new Error('Cannot complete booking without valid check-in and check-out dates')
    }

    setBookings((bookings) => [
      ...bookings,
      {
        id: Date.now(),
        title: property.title,
        checkIn: state.checkIn,
        checkOut: state.checkOut,
        guests: state.guests,
        total: price.total,
      },
    ])
    toast(`Booked ${property.title}`)
    reset()
    onDone()
  }

  return (
    <div className="border rounded-xl p-4">
      <ol className="flex gap-2 mb-4 text-sm">
        {labels.map((l, i) => (
          <li key={l} className={i + 1 <= state.step ? 'font-bold text-rose-500' : 'text-gray-400'}>
            {i + 1}. {l}
          </li>
        ))}
      </ol>

      {state.step === 1 && <DatePicker />}
      {state.step === 2 && <GuestSelector />}
      {state.step === 3 && (
        <>
          <p>{state.checkIn} → {state.checkOut} ({nights} nights), {state.guests} guest(s)</p>
          <PriceCalculator pricePerNight={property.price} />
          <PaymentForm onPaid={pay} />
        </>
      )}

      {stepError && <p role="alert" className="text-sm text-red-500 mt-2">{stepError}</p>}

      <div className="flex gap-2 mt-4">
        {state.step > 1 && <Button variant="outline" onClick={back}>Back</Button>}
        {state.step < 3 && <Button onClick={next} disabled={!canNext}>Next</Button>}
      </div>
    </div>
  )
}