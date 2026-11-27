import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'

type Action = { type: 'toggle'; id: number } | { type: 'clear' }

function reducer(state: number[], action: Action): number[] {
  switch (action.type) {
    case 'toggle':
      return state.includes(action.id) ? state.filter((i) => i !== action.id) : [...state, action.id]
    case 'clear':
      return []
  }
}

interface WishlistCtx {
  ids: number[]
  toggle: (id: number) => void
  clear: () => void
  has: (id: number) => boolean
}

const WishlistContext = createContext<WishlistCtx | null>(null)

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useLocalStorage<number[]>('wishlist', [])
  const [ids, dispatch] = useReducer(reducer, saved)

  useEffect(() => setSaved(ids), [ids, setSaved])

  const toggle = useCallback((id: number) => dispatch({ type: 'toggle', id }), [])
  const clear = useCallback(() => dispatch({ type: 'clear' }), [])
  const value = useMemo(
    () => ({
      ids,
      toggle,
      clear,
      has: (id: number) => ids.includes(id),
    }),
    [ids, toggle, clear]
  )

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist must be used inside WishlistProvider')
  return ctx
}