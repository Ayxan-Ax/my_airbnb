import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import ErrorBoundary from '@/components/shared/ErrorBoundary'
import { ThemeProvider } from '@/context/ThemeContext'
import { CurrencyProvider } from '@/context/CurrencyContext'
import { WishlistProvider } from '@/context/WishlistContext'
import { SearchProvider } from '@/context/SearchContext'
import { BookingProvider } from '@/context/BookingContext'
import { ToastProvider } from '@/context/ToastContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <ThemeProvider>
        <CurrencyProvider>
          <WishlistProvider>
            <SearchProvider>
              <BookingProvider>
                <ToastProvider>
                  <App />
                </ToastProvider>
              </BookingProvider>
            </SearchProvider>
          </WishlistProvider>
        </CurrencyProvider>
      </ThemeProvider>
    </ErrorBoundary>
  </StrictMode>
)