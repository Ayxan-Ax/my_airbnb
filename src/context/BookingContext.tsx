import { createContext, useContext, useMemo, useReducer, type Dispatch, type ReactNode } from 'react'

export interface BookingState {
  step: 1 | 2 | 3
  propertyId: number | null
  checkIn: string
  checkOut: string
  guests: number
}

export type BookingAction =
  | { type: 'select_property'; id: number }
  | { type: 'set_dates'; checkIn: string; checkOut: string }
  | { type: 'set_guests'; guests: number }
  | { type: 'next' }
  | { type: 'back' }
  | { type: 'reset' }

const initial: BookingState = { step: 1, propertyId: null, checkIn: '', checkOut: '', guests: 1 }

function reducer(state: BookingState, action: BookingAction): BookingState {
  switch (action.type) {
    case 'select_property':
      return { ...initial, propertyId: action.id }
    case 'set_dates':
      return { ...state, checkIn: action.checkIn, checkOut: action.checkOut }
    case 'set_guests':
      return { ...state, guests: Math.min(10, Math.max(1, action.guests)) }
    case 'next':
      return { ...state, step: Math.min(3, state.step + 1) as BookingState['step'] }
    case 'back':
      return { ...state, step: Math.max(1, state.step - 1) as BookingState['step'] }
    case 'reset':
      return initial
  }
}

interface BookingCtx {
  state: BookingState
  dispatch: Dispatch<BookingAction>
}

const BookingContext = createContext<BookingCtx | null>(null)

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial)
  const value = useMemo(() => ({ state, dispatch }), [state])

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking must be used inside BookingProvider')
  return ctx
}