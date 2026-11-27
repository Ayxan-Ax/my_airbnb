import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

const rates = { USD: 1, EUR: 0.92, AZN: 1.7 }
const symbols = { USD: '$', EUR: '€', AZN: '₼' }
export type Currency = keyof typeof rates

interface CurrencyCtx {
  currency: Currency
  setCurrency: (c: Currency) => void
  format: (usd: number) => string
}

const CurrencyContext = createContext<CurrencyCtx | null>(null)

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<Currency>('USD')

  const format = useCallback(
    (usd: number) => `${symbols[currency]}${Math.round(usd * rates[currency])}`,
    [currency]
  )
  const value = useMemo(() => ({ currency, setCurrency, format }), [currency, format])

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext)
  if (!ctx) throw new Error('useCurrency must be used inside CurrencyProvider')
  return ctx
}