import { useBooking } from '@/context/BookingContext'

export function useBookingForm() {
  const { state, dispatch } = useBooking()

  const nights =
    state.checkIn && state.checkOut
      ? Math.round((+new Date(state.checkOut) - +new Date(state.checkIn)) / 86400000)
      : 0

  const stepError =
    state.step === 1 && nights < 1
      ? 'Select check-in and check-out dates'
      : state.step === 2 && state.guests < 1
        ? 'At least 1 guest required'
        : ''

  return {
    state,
    nights,
    stepError,
    canNext: stepError === '',
    setDates: (checkIn: string, checkOut: string) => dispatch({ type: 'set_dates', checkIn, checkOut }),
    setGuests: (guests: number) => dispatch({ type: 'set_guests', guests }),
    next: () => dispatch({ type: 'next' }),
    back: () => dispatch({ type: 'back' }),
    reset: () => dispatch({ type: 'reset' }),
  }
}
