import { useCallback, useEffect, useRef, useState } from 'react'
import Booking from './components/Booking'
import CtaSection from './components/CtaSection'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import MovieList from './components/MovieList'

export default function App() {
  const [bookingRequest, setBookingRequest] = useState(null)
  const requestSequence = useRef(0)

  const handleBookMovie = useCallback((movieId) => {
    requestSequence.current += 1
    setBookingRequest({ movieId, requestId: requestSequence.current })
  }, [])

  useEffect(() => {
    if (!bookingRequest) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('booking')?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }, [bookingRequest])

  return (
    <div className="min-h-screen bg-ink">
      <Header />
      <main>
        <Hero onBookMovie={handleBookMovie} />
        <MovieList onBookMovie={handleBookMovie} />
        <Booking request={bookingRequest} />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}
