import { useCallback, useRef } from 'react'

export function useInfiniteScroll(onReach: () => void, enabled: boolean) {
  const observer = useRef<IntersectionObserver | null>(null)

  return useCallback(
    (node: HTMLElement | null) => {
      observer.current?.disconnect()
      if (!node || !enabled) return

      observer.current = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) onReach()
        },
        { rootMargin: '200px' }
      )
      observer.current.observe(node)
    },
    [onReach, enabled]
  )
}
