import { useState, type FormEvent } from 'react'
import Button from '@/components/shared/Button'
import type { Review } from '@/types'

export default function ReviewSystem({ onSubmit }: { onSubmit: (review: Omit<Review, 'id'>) => void }) {
  const [author, setAuthor] = useState('')
  const [rating, setRating] = useState(5)
  const [text, setText] = useState('')
  const valid = author.trim() !== '' && text.trim().length >= 10

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!valid) return
    onSubmit({ author: author.trim(), rating, text: text.trim() })
    setText('')
  }

  return (
    <form onSubmit={submit} className="space-y-2">
      <input value={author} onChange={(event) => setAuthor(event.target.value)} placeholder="Your name"
        className="border rounded p-2 w-full dark:bg-gray-800" />
      <select value={rating} onChange={(event) => setRating(Number(event.target.value))}
        className="border rounded p-2 dark:bg-gray-800">
        {[5, 4, 3, 2, 1].map((stars) => <option key={stars} value={stars}>{stars} stars</option>)}
      </select>
      <textarea value={text} onChange={(event) => setText(event.target.value)} placeholder="Write a review (min 10 chars)"
        className="border rounded p-2 w-full dark:bg-gray-800" />
      <Button type="submit" disabled={!valid}>Submit review</Button>
    </form>
  )
}