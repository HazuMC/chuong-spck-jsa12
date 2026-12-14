import { hashString, mulberry32 } from './random'

export const SEAT_ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
export const SEATS_PER_ROW = 10
export const VIP_ROWS = new Set(['E', 'F', 'G', 'H'])
export const SEAT_PRICES = {
  standard: 90000,
  vip: 130000,
}

export const BOOKING_STORAGE_KEY = 'cineverse-demo-bookings-v1'

const vndFormatter = new Intl.NumberFormat('vi-VN', {
  style: 'currency',
  currency: 'VND',
  maximumFractionDigits: 0,
})

const weekdayFormatter = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' })

function capitalize(value) {
  return value.charAt(0).toLocaleUpperCase('vi-VN') + value.slice(1)
}

function toIsoDate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function formatVnd(value) {
  return vndFormatter.format(value)
}

export function formatDuration(minutes) {
  return `${minutes} phút`
}

export function getUpcomingDates(count = 7) {
  const start = new Date()
  start.setHours(0, 0, 0, 0)

  return Array.from({ length: count }, (_, index) => {
    const date = new Date(start)
    date.setDate(start.getDate() + index)
    const weekday = index === 0 ? 'Hôm nay' : index === 1 ? 'Ngày mai' : capitalize(weekdayFormatter.format(date))
    const day = String(date.getDate()).padStart(2, '0')
    const month = String(date.getMonth() + 1).padStart(2, '0')

    return {
      iso: toIsoDate(date),
      weekday,
      date: `${day}/${month}`,
      fullLabel: `${weekday}, ${day}/${month}`,
    }
  })
}

export function getSeatPrice(row) {
  return VIP_ROWS.has(row) ? SEAT_PRICES.vip : SEAT_PRICES.standard
}

export function getSeatType(row) {
  return VIP_ROWS.has(row) ? 'vip' : 'standard'
}

export function buildSeatMap(seedValue, extraBookedSeats = []) {
  const random = mulberry32(hashString(seedValue))
  const extraBooked = new Set(extraBookedSeats)

  return SEAT_ROWS.map((row) => {
    const type = getSeatType(row)

    return {
      row,
      type,
      seats: Array.from({ length: SEATS_PER_ROW }, (_, index) => {
        const number = index + 1
        const id = `${row}${number}`
        const sampledBooked = random() < 0.22

        return {
          id,
          row,
          number,
          type,
          price: getSeatPrice(row),
          status: sampledBooked || extraBooked.has(id) ? 'booked' : 'available',
        }
      }),
    }
  })
}

export function getSeatDetails(seatIds) {
  return seatIds.map((id) => {
    const row = id.charAt(0)
    const number = Number(id.slice(1))

    return {
      id,
      row,
      number,
      type: getSeatType(row),
      price: getSeatPrice(row),
      label: `Ghế ${row}${number}`,
    }
  })
}

export function calculateSeatTotal(seatIds) {
  return getSeatDetails(seatIds).reduce((total, seat) => total + seat.price, 0)
}

export function buildBooking({ movie, cinema, dateOption, time, seats, user }) {
  const seatDetails = getSeatDetails(seats)
  const bookingId =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? `CV-DEMO-${crypto.randomUUID().replaceAll('-', '').slice(0, 8).toUpperCase()}`
      : `CV-DEMO-${Date.now().toString(36).toUpperCase()}`

  return {
    id: bookingId,
    createdAt: new Date().toISOString(),
    status: 'demo',
    movieId: movie.id,
    movieTitle: movie.title,
    cinemaId: cinema.id,
    cinemaName: cinema.name,
    dateIso: dateOption.iso,
    dateLabel: dateOption.fullLabel,
    time,
    seats,
    seatDetails,
    total: seatDetails.reduce((sum, seat) => sum + seat.price, 0),
    user: user
      ? {
          displayName: user.displayName || 'Khách Google',
          email: user.email || '',
        }
      : {
          displayName: 'Khách',
          email: '',
        },
  }
}

export function loadStoredBookings() {
  if (typeof window === 'undefined') return []

  try {
    const raw = window.localStorage.getItem(BOOKING_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveStoredBookings(bookings) {
  if (typeof window === 'undefined') return false

  try {
    window.localStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(bookings))
    return true
  } catch {
    return false
  }
}

export function getBookedSeatsForScreening(bookings, screening) {
  return bookings
    .filter(
      (booking) =>
        booking.movieId === screening.movieId &&
        booking.cinemaId === screening.cinemaId &&
        booking.dateIso === screening.dateIso &&
        booking.time === screening.time,
    )
    .flatMap((booking) => booking.seats || [])
}
