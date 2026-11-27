import { useState, type FormEvent } from 'react'
import Button from '@/components/shared/Button'

export default function PaymentForm({ onPaid }: { onPaid: () => void }) {
  const [name, setName] = useState('')
  const [card, setCard] = useState('')
  const [error, setError] = useState('')

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!name.trim()) {
      setError('Name is required')
      return
    }
    if (card.replace(/\s/g, '').length !== 16) {
      setError('Card number must be 16 digits')
      return
    }
    setError('')
    onPaid()
  }

  return (
    <form onSubmit={submit} className="space-y-2 mt-4">
      <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Name on card"
        autoComplete="cc-name" className="border rounded p-2 w-full dark:bg-gray-800" />
      <input value={card} onChange={(event) => setCard(event.target.value.replace(/[^\d ]/g, ''))}
        inputMode="numeric" autoComplete="cc-number" maxLength={19} placeholder="1234 5678 9012 3456"
        className="border rounded p-2 w-full dark:bg-gray-800" />
      {error && <p role="alert" className="text-sm text-red-500">{error}</p>}
      <Button type="submit">Pay &amp; confirm</Button>
    </form>
  )
}