import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import Toast, { type ToastItem } from '@/components/shared/Toast'

const ToastContext = createContext<((message: string) => void) | null>(null)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const show = useCallback((message: string) => {
    const id = Date.now() + Math.random()
    setToasts((current) => [...current, { id, message }])
    const timer = setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id))
      timers.current = timers.current.filter((entry) => entry !== timer)
    }, 3000)
    timers.current.push(timer)
  }, [])

  return (
    <ToastContext.Provider value={show}>
      {children}
      <Toast toasts={toasts} />
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used inside ToastProvider')
  return context
}
