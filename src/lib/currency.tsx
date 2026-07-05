import { createContext, useContext, useEffect, useState } from 'react'

export const CURRENCIES = ['DZD', 'EUR', 'USD'] as const
export type Currency = (typeof CURRENCIES)[number]

const symbols: Record<Currency, string> = { DZD: 'DA', EUR: '€', USD: '$' }
const priceKey: Record<Currency, 'priceDzd' | 'priceEur' | 'priceUsd'> = {
  DZD: 'priceDzd',
  EUR: 'priceEur',
  USD: 'priceUsd',
}

const CurrencyContext = createContext<{
  currency: Currency
  setCurrency: (c: Currency) => void
  format: (book: Record<string, any>) => string
}>({
  currency: 'USD',
  setCurrency: () => {},
  format: () => '',
})

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>('USD')

  useEffect(() => {
    const stored = window.localStorage.getItem('wr-currency') as Currency | null
    if (stored && CURRENCIES.includes(stored)) setCurrencyState(stored)
  }, [])

  const setCurrency = (c: Currency) => {
    setCurrencyState(c)
    window.localStorage.setItem('wr-currency', c)
  }

  const format = (book: Record<string, any>) => {
    const value = Number(book[priceKey[currency]] ?? 0)
    return `${symbols[currency]} ${value.toFixed(2)}`
  }

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, format }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  return useContext(CurrencyContext)
}
