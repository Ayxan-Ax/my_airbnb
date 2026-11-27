export default function PropertyMap({ location }: { location: string }) {
  const query = encodeURIComponent(`${location}, Azerbaijan`)

  return (
    <iframe
      title={`Map of ${location}`}
      loading="lazy"
      src={`https://maps.google.com/maps?q=${query}&output=embed`}
      className="w-full h-48 rounded-xl border-0"
    />
  )
}