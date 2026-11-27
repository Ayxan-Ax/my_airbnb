import { useState } from 'react'

export default function PropertyGallery({ images }: { images: string[] }) {
  const [index, setIndex] = useState(0)
  const prev = () => setIndex((i) => (i === 0 ? images.length - 1 : i - 1))
  const next = () => setIndex((i) => (i === images.length - 1 ? 0 : i + 1))

  return (
    <div className="relative">
      <img src={images[index]} alt={`Photo ${index + 1}`} className="w-full h-64 object-cover rounded-xl" />
      <button onClick={prev} aria-label="Previous photo" className="absolute left-2 top-1/2 bg-white/80 rounded-full px-3">‹</button>
      <button onClick={next} aria-label="Next photo" className="absolute right-2 top-1/2 bg-white/80 rounded-full px-3">›</button>
      <span className="absolute bottom-2 right-3 text-white text-sm">{index + 1}/{images.length}</span>
    </div>
  )
}