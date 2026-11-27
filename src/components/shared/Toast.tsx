export interface ToastItem {
  id: number
  message: string
}

export default function Toast({ toasts }: { toasts: ToastItem[] }) {
  return (
    <div aria-live="polite" className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2">
      {toasts.map((toast) => (
        <div key={toast.id} className="rounded-lg px-4 py-2 shadow bg-gray-900 text-white dark:bg-white dark:text-gray-900">
          {toast.message}
        </div>
      ))}
    </div>
  )
}