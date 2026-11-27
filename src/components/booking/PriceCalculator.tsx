import { useMemo } from 'react'
import { useBookingForm } from '@/hooks/useBookingForm'
import { useCurrency } from '@/context/CurrencyContext'
import { calcPrice } from '@/utils/price'

export default function PriceCalculator({ pricePerNight }: { pricePerNight: number }) {
  const { state } = useBookingForm()
  const { format } = useCurrency()

  const price = useMemo(
    () => calcPrice(state.checkIn, state.checkOut, pricePerNight),
    [state.checkIn, state.checkOut, pricePerNight]
  )

  if (!price) return null

  return (
    <dl className="mt-3 space-y-1 text-sm">
      <div className="flex justify-between"><dt>Stay</dt><dd>{format(price.subtotal)}</dd></div>
      <div className="flex justify-between"><dt>Cleaning</dt><dd>{format(price.cleaning)}</dd></div>
      <div className="flex justify-between"><dt>Service fee</dt><dd>{format(price.service)}</dd></div>
      <div className="flex justify-between border-t pt-1 font-bold"><dt>Total</dt><dd>{format(price.total)}</dd></div>
    </dl>
  )
}