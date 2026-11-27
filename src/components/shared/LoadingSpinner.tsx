export default function LoadingSpinner() {
  return (
    <div role="status" aria-label="Loading" className="flex justify-center p-10">
      <div className="w-8 h-8 border-4 border-gray-300 border-t-rose-500 rounded-full animate-spin" />
    </div>
  )
}
