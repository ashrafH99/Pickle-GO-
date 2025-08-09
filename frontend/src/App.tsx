import { Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'

// Pages
import HomePage from '@/pages/HomePage'
import BookingPage from '@/pages/BookingPage'
import ConfirmationPage from '@/pages/ConfirmationPage'
import NotFoundPage from '@/pages/NotFoundPage'

// Components
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

// Hooks
import { useBookingStore } from '@/store/bookingStore'

function App() {
  const initializeApp = useBookingStore((state) => state.initializeApp)

  useEffect(() => {
    initializeApp()
  }, [initializeApp])

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/book" element={<BookingPage />} />
          <Route path="/booking/:locationId/:venueId" element={<BookingPage />} />
          <Route path="/confirmation/:bookingId" element={<ConfirmationPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App 