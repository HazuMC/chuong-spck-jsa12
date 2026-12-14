import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  MapPin,
  Star,
  Ticket,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { cinemas } from '../data/cinemas'
import { nowShowingMovies, posterUrl } from '../data/movies'
import {
  buildBooking,
  buildSeatMap,
  calculateSeatTotal,
  formatVnd,
  getBookedSeatsForScreening,
  getSeatDetails,
  getUpcomingDates,
  loadStoredBookings,
  saveStoredBookings,
  SEAT_PRICES,
} from '../lib/booking'
import UserAvatar from './UserAvatar'
import BookingSuccessDialog from './booking/BookingSuccessDialog'
import SeatMap from './booking/SeatMap'
import Button from './ui/Button'

const steps = [
  {
    id: 1,
    shortLabel: 'Phim',
    title: 'Chọn phim',
    description: 'Chọn một phim đang chiếu tại rạp. Bạn có thể đổi phim bất cứ lúc nào trước khi xác nhận.',
  },
  {
    id: 2,
    shortLabel: 'Rạp',
    title: 'Chọn rạp',
    description: 'Bốn rạp demo, mỗi rạp có lịch suất chiếu riêng.',
  },
  {
    id: 3,
    shortLabel: 'Ngày & giờ',
    title: 'Chọn ngày và giờ chiếu',
    description: 'Chọn một ngày trong 7 ngày tới và suất chiếu phù hợp. Toàn bộ lịch là dữ liệu demo.',
  },
  {
    id: 4,
    shortLabel: 'Ghế',
    title: 'Chọn ghế',
    description: 'Chọn chỗ ngồi yêu thích. Ghế đã được đặt sẽ không thể chọn.',
  },
  {
    id: 5,
    shortLabel: 'Xác nhận',
    title: 'Xác nhận đặt vé',
    description: 'Kiểm tra lại thông tin trước khi tạo đơn demo được lưu trên thiết bị của bạn.',
  },
]

const nextActionLabels = {
  1: 'Chọn rạp',
  2: 'Chọn ngày & giờ',
  3: 'Chọn ghế',
  4: 'Xem lại đơn',
}

function BookingStepper({ step, onSelect }) {
  return (
    <ol className="no-scrollbar flex items-center gap-1 overflow-x-auto pb-1" aria-label="Các bước đặt vé">
      {steps.map((item, index) => {
        const completed = step > item.id
        const current = step === item.id

        return (
          <li key={item.id} className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => onSelect(item.id)}
              aria-current={current ? 'step' : undefined}
              className="flex items-center gap-2 rounded-full px-2 py-1.5 transition-colors hover:bg-white/[0.05]"
            >
              <span
                className={`flex size-7 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold transition-colors ${
                  current
                    ? 'border-signal bg-signal text-white'
                    : completed
                      ? 'border-signal/50 bg-signal/10 text-bone'
                      : 'border-white/15 text-mist'
                }`}
              >
                {completed ? <Check className="size-3.5" aria-hidden="true" /> : item.id}
              </span>
              <span
                className={`text-xs font-semibold whitespace-nowrap transition-colors ${
                  current ? 'text-bone' : 'text-mist'
                }`}
              >
                {item.shortLabel}
              </span>
            </button>
            {index < steps.length - 1 ? (
              <span
                className={`h-px w-5 shrink-0 sm:w-7 ${step > item.id ? 'bg-signal/60' : 'bg-white/10'}`}
                aria-hidden="true"
              />
            ) : null}
          </li>
        )
      })}
    </ol>
  )
}

function StepHeading({ step }) {
  return (
    <div>
      <p className="text-xs font-semibold text-[#FF8086]">
        Bước {step.id} / {steps.length}
      </p>
      <h3 className="mt-2 font-display text-[clamp(2.1rem,3.3vw,2.9rem)] leading-none text-bone">
        {step.title}
      </h3>
      <p className="mt-3 max-w-[58ch] text-sm leading-6 text-mist">{step.description}</p>
    </div>
  )
}

export default function Booking({ request }) {
  const { user } = useAuth()
  const dateOptions = useMemo(() => getUpcomingDates(7), [])
  const [step, setStep] = useState(1)
  const [movieId, setMovieId] = useState(nowShowingMovies[0].id)
  const [cinemaId, setCinemaId] = useState(cinemas[0].id)
  const [dateIso, setDateIso] = useState(dateOptions[0].iso)
  const [time, setTime] = useState(cinemas[0].showtimes[0])
  const [selectedSeats, setSelectedSeats] = useState([])
  const [bookings, setBookings] = useState(loadStoredBookings)
  const [confirmation, setConfirmation] = useState(null)
  const [storageWarning, setStorageWarning] = useState(false)
  const [confirmError, setConfirmError] = useState(null)

  const currentMovie = nowShowingMovies.find((movie) => movie.id === movieId) || nowShowingMovies[0]
  const currentCinema = cinemas.find((cinema) => cinema.id === cinemaId) || cinemas[0]
  const currentDate = dateOptions.find((option) => option.iso === dateIso) || dateOptions[0]
  const currentStep = steps.find((item) => item.id === step) || steps[0]

  const seatMap = useMemo(() => {
    const extraBookedSeats = getBookedSeatsForScreening(bookings, {
      movieId: currentMovie.id,
      cinemaId: currentCinema.id,
      dateIso: currentDate.iso,
      time,
    })
    return buildSeatMap(
      `${currentMovie.id}|${currentCinema.id}|${currentDate.iso}|${time}`,
      extraBookedSeats,
    )
  }, [bookings, currentCinema.id, currentDate.iso, currentMovie.id, time])

  const availableSeatIds = useMemo(
    () =>
      new Set(
        seatMap
          .flatMap((row) => row.seats)
          .filter((seat) => seat.status === 'available')
          .map((seat) => seat.id),
      ),
    [seatMap],
  )

  const selectedSeatDetails = useMemo(() => getSeatDetails(selectedSeats), [selectedSeats])
  const total = useMemo(() => calculateSeatTotal(selectedSeats), [selectedSeats])
  const canConfirm =
    selectedSeats.length > 0 && selectedSeats.every((seatId) => availableSeatIds.has(seatId))

  useEffect(() => {
    if (!request?.movieId) return

    const nextMovie = nowShowingMovies.find((movie) => movie.id === request.movieId)
    if (!nextMovie) return

    setMovieId(nextMovie.id)
    setSelectedSeats([])
    setConfirmError(null)
    setStep(2)
  }, [request])

  const handleMovieChange = (nextMovieId) => {
    if (nextMovieId === currentMovie.id) return
    setMovieId(nextMovieId)
    setSelectedSeats([])
    setConfirmError(null)
  }

  const handleCinemaChange = (nextCinemaId) => {
    if (nextCinemaId === currentCinema.id) return
    const nextCinema = cinemas.find((cinema) => cinema.id === nextCinemaId)
    if (!nextCinema) return

    setCinemaId(nextCinema.id)
    setSelectedSeats([])
    setConfirmError(null)
    if (!nextCinema.showtimes.includes(time)) setTime(nextCinema.showtimes[0])
  }

  const handleDateChange = (nextDateIso) => {
    if (nextDateIso === currentDate.iso) return
    setDateIso(nextDateIso)
    setSelectedSeats([])
    setConfirmError(null)
  }

  const handleTimeChange = (nextTime) => {
    if (nextTime === time) return
    setTime(nextTime)
    setSelectedSeats([])
    setConfirmError(null)
  }

  const handleToggleSeat = (seatId) => {
    const alreadySelected = selectedSeats.includes(seatId)

    if (!alreadySelected && !availableSeatIds.has(seatId)) return

    setSelectedSeats((current) =>
      alreadySelected ? current.filter((id) => id !== seatId) : [...current, seatId],
    )
    setConfirmError(null)
  }

  const handleNext = () => {
    if (step === 4 && selectedSeats.length === 0) return
    setStep((current) => Math.min(current + 1, steps.length))
  }

  const handleConfirm = () => {
    const unavailableSeats = selectedSeats.filter((seatId) => !availableSeatIds.has(seatId))

    if (unavailableSeats.length > 0) {
      setSelectedSeats((current) => current.filter((seatId) => availableSeatIds.has(seatId)))
      setConfirmError(`Ghế ${unavailableSeats.join(', ')} vừa được đặt. Hãy chọn ghế khác trước khi xác nhận.`)
      return
    }

    if (!canConfirm) {
      setConfirmError('Hãy chọn ít nhất một ghế còn trống trước khi xác nhận.')
      return
    }

    const booking = buildBooking({
      movie: currentMovie,
      cinema: currentCinema,
      dateOption: currentDate,
      time,
      seats: selectedSeats,
      user,
    })
    const nextBookings = [...bookings, booking]
    const persisted = saveStoredBookings(nextBookings)

    setBookings(nextBookings)
    setStorageWarning(!persisted)
    setConfirmError(null)
    setConfirmation(booking)
  }

  const handleSuccessClose = () => {
    setConfirmation(null)
    setStorageWarning(false)
    setConfirmError(null)
    setSelectedSeats([])
    setStep(1)
  }

  return (
    <section id="booking" className="relative overflow-x-clip border-y border-white/[0.06] bg-[#06070B] py-20 sm:py-24">
      <div
        className="pointer-events-none absolute top-0 right-0 h-[520px] w-[520px] translate-x-1/3 -translate-y-1/3 rounded-full bg-signal/[0.09] blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="border-b border-white/10 pb-7">
          <div>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <h2 className="font-display text-[clamp(3.1rem,5.8vw,5.4rem)] leading-none text-bone">
                ĐẶT VÉ XEM PHIM
              </h2>
              <span className="rounded-full border border-amber/30 bg-amber/[0.07] px-3 py-1.5 text-[11px] font-semibold text-amber">
                Dữ liệu demo
              </span>
            </div>
            <p className="mt-4 max-w-[62ch] text-sm leading-6 text-mist">
              Năm bước từ chọn phim đến xác nhận ghế. Đăng nhập Google là tùy chọn; đơn demo được lưu trên trình duyệt.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-9 max-w-[1040px]">
          <div className="min-w-0 rounded-[18px] border border-white/10 bg-white/[0.025] p-4 sm:p-6 lg:p-7">
            <BookingStepper step={step} onSelect={setStep} />

            <div key={step} className="step-panel mt-8">
              <StepHeading step={currentStep} />

              {step === 1 ? (
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {nowShowingMovies.map((movie) => {
                    const selected = movie.id === currentMovie.id

                    return (
                      <button
                        key={movie.id}
                        type="button"
                        onClick={() => handleMovieChange(movie.id)}
                        aria-pressed={selected}
                        className={`flex w-full gap-4 rounded-[12px] border p-3 text-left transition-colors duration-200 ${
                          selected
                            ? 'border-signal bg-signal/[0.08]'
                            : 'border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]'
                        }`}
                      >
                        <img
                          src={posterUrl(movie.poster, 'w154')}
                          alt=""
                          loading="lazy"
                          className="aspect-[2/3] w-[68px] shrink-0 rounded-[6px] object-cover"
                        />
                        <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex w-full items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-[11px] font-semibold text-[#FF8086]">{movie.primaryGenre}</p>
                            <p className="mt-1 font-display text-lg leading-tight text-bone uppercase">{movie.title}</p>
                          </div>
                          <span
                            className={`flex size-5 shrink-0 items-center justify-center rounded-full border ${
                              selected
                                ? 'border-signal bg-signal text-white'
                                : 'border-white/20 text-transparent'
                            }`}
                          >
                            <Check className="size-3" aria-hidden="true" />
                          </span>
                        </div>
                        <p className="mt-3 text-xs text-mist">{movie.genres.join(', ')}</p>
                        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-mist">
                          <span>{movie.duration} phút</span>
                          <span>{movie.age}</span>
                          <span className="inline-flex items-center gap-1">
                            <Star className="size-3 fill-amber text-amber" aria-hidden="true" />
                            {movie.rating.toFixed(1)}
                          </span>
                        </div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              ) : null}

              {step === 2 ? (
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {cinemas.map((cinema) => {
                    const selected = cinema.id === currentCinema.id

                    return (
                      <button
                        key={cinema.id}
                        type="button"
                        onClick={() => handleCinemaChange(cinema.id)}
                        aria-pressed={selected}
                        className={`flex w-full flex-col rounded-[12px] border p-4 text-left transition-colors duration-200 ${
                          selected
                            ? 'border-signal bg-signal/[0.08]'
                            : 'border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]'
                        }`}
                      >
                        <div className="flex w-full items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-[11px] font-semibold text-[#FF8086]">{cinema.region}</p>
                            <p className="mt-1 font-display text-xl leading-none text-bone">{cinema.name}</p>
                          </div>
                          <span
                            className={`flex size-5 shrink-0 items-center justify-center rounded-full border ${
                              selected
                                ? 'border-signal bg-signal text-white'
                                : 'border-white/20 text-transparent'
                            }`}
                          >
                            <Check className="size-3" aria-hidden="true" />
                          </span>
                        </div>
                        <p className="mt-3 flex items-start gap-1.5 text-xs leading-5 text-mist">
                          <MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                          {cinema.address}
                        </p>
                        <p className="mt-2 text-[11px] text-mist">{cinema.screens}</p>
                      </button>
                    )
                  })}
                </div>
              ) : null}

              {step === 3 ? (
                <div className="mt-6 space-y-7">
                  <div>
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-bone">
                      <CalendarDays className="size-4 text-amber" aria-hidden="true" />
                      Ngày chiếu
                    </h4>
                    <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-2">
                      {dateOptions.map((option) => {
                        const selected = option.iso === currentDate.iso

                        return (
                          <button
                            key={option.iso}
                            type="button"
                            onClick={() => handleDateChange(option.iso)}
                            aria-pressed={selected}
                            className={`min-w-[82px] shrink-0 rounded-[8px] border px-3 py-3 text-center transition-colors duration-200 ${
                              selected
                                ? 'border-signal bg-signal text-white'
                                : 'border-white/10 bg-white/[0.02] text-mist hover:border-white/30 hover:text-bone'
                            }`}
                          >
                            <span className="block text-[11px] leading-4">{option.weekday}</span>
                            <span className="mt-1 block text-sm font-bold">{option.date}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-bone">
                      <Clock className="size-4 text-amber" aria-hidden="true" />
                      Suất chiếu tại {currentCinema.name}
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {currentCinema.showtimes.map((showtime) => {
                        const selected = showtime === time

                        return (
                          <button
                            key={showtime}
                            type="button"
                            onClick={() => handleTimeChange(showtime)}
                            aria-pressed={selected}
                            className={`rounded-[6px] border px-4 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                              selected
                                ? 'border-signal bg-signal text-white'
                                : 'border-white/12 bg-white/[0.02] text-bone hover:border-white/30 hover:bg-white/[0.06]'
                            }`}
                          >
                            {showtime}
                          </button>
                        )
                      })}
                    </div>
                    <p className="mt-3 text-xs text-mist">
                      Đã chọn {currentDate.fullLabel} lúc {time}. Lịch chiếu là dữ liệu demo.
                    </p>
                  </div>
                </div>
              ) : null}

              {step === 4 ? (
                <div className="mt-6">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm text-mist">
                      Đã chọn <span className="font-semibold text-bone">{selectedSeats.length}</span> ghế
                    </p>
                    <p className="text-sm text-mist">
                      Tạm tính <span className="font-semibold text-bone">{formatVnd(total)}</span>
                    </p>
                  </div>

                  <SeatMap
                    rows={seatMap}
                    selectedSeats={selectedSeats}
                    onToggleSeat={handleToggleSeat}
                  />

                  <p className="mt-4 text-xs leading-5 text-mist">
                    Ghế thường {formatVnd(SEAT_PRICES.standard)}, ghế VIP {formatVnd(SEAT_PRICES.vip)} (giá demo). Ghế đã đặt không thể chọn.
                  </p>
                  {selectedSeats.length === 0 ? (
                    <p className="mt-2 text-xs text-amber">Chọn ít nhất một ghế để tiếp tục.</p>
                  ) : null}
                </div>
              ) : null}

              {step === 5 ? (
                <div className="mt-6">
                  {selectedSeats.length === 0 ? (
                    <div className="rounded-[12px] border border-white/10 bg-white/[0.02] px-5 py-8 text-center">
                      <p className="text-sm font-semibold text-bone">Chưa có ghế nào được chọn.</p>
                      <p className="mt-2 text-sm leading-6 text-mist">
                        Quay lại bước chọn ghế để chọn ít nhất một chỗ ngồi còn trống.
                      </p>
                      <Button className="mt-5" variant="secondary" onClick={() => setStep(4)}>
                        Quay lại chọn ghế
                      </Button>
                    </div>
                  ) : (
                    <div className="rounded-[14px] border border-white/10 bg-white/[0.025] p-4 sm:p-5">
                      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
                        <div className="min-w-0">
                          <p className="text-xs text-mist">Phim</p>
                          <p className="mt-1 font-display text-2xl leading-none text-bone">
                            {currentMovie.title}
                          </p>
                          <p className="mt-2 text-xs text-mist">
                            {currentMovie.genres.join(', ')} / {currentMovie.duration} phút / {currentMovie.age}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-bone">
                          <Star className="size-4 fill-amber text-amber" aria-hidden="true" />
                          {currentMovie.rating.toFixed(1)}
                        </span>
                      </div>

                      <dl className="grid gap-5 py-5 sm:grid-cols-2">
                        <div>
                          <dt className="text-xs text-mist">Rạp</dt>
                          <dd className="mt-1.5 text-sm font-semibold text-bone">{currentCinema.name}</dd>
                          <dd className="mt-1 text-xs leading-5 text-mist">{currentCinema.address}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-mist">Ngày và giờ chiếu</dt>
                          <dd className="mt-1.5 text-sm font-semibold text-bone">
                            {currentDate.fullLabel} lúc {time}
                          </dd>
                          <dd className="mt-1 text-xs leading-5 text-mist">Suất chiếu demo</dd>
                        </div>
                        <div className="sm:col-span-2">
                          <dt className="text-xs text-mist">Ghế đã chọn</dt>
                          <dd className="mt-2 flex flex-wrap gap-2">
                            {selectedSeatDetails.map((seat) => (
                              <span
                                key={seat.id}
                                className="rounded-[4px] border border-white/15 bg-white/[0.04] px-2.5 py-1.5 text-xs font-semibold text-bone"
                              >
                                {seat.label}
                                <span className="ml-1.5 text-[10px] font-normal text-mist">
                                  {formatVnd(seat.price)}
                                </span>
                              </span>
                            ))}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-mist">Người đặt</dt>
                          <dd className="mt-2">
                            {user ? (
                              <span className="flex items-center gap-3">
                                <UserAvatar user={user} />
                                <span className="min-w-0">
                                  <span className="block truncate text-sm font-semibold text-bone">
                                    {user.displayName || 'Khách Google'}
                                  </span>
                                  <span className="mt-0.5 block truncate text-xs text-mist">
                                    {user.email}
                                  </span>
                                </span>
                              </span>
                            ) : (
                              <span className="text-sm leading-6 text-mist">
                                Khách chưa đăng nhập. Đăng nhập bằng Google ở thanh điều hướng nếu bạn muốn tên và email xuất hiện trên đơn demo.
                              </span>
                            )}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-mist">Tổng tiền</dt>
                          <dd className="mt-1.5 font-display text-4xl leading-none text-bone">
                            {formatVnd(total)}
                          </dd>
                          <dd className="mt-2 text-xs text-mist">
                            {selectedSeats.length} ghế, giá demo, chưa có giao dịch thật.
                          </dd>
                        </div>
                      </dl>

                      {confirmError ? (
                        <div
                          role="alert"
                          className="mt-1 rounded-[8px] border border-signal/35 bg-signal/[0.08] px-4 py-3 text-sm leading-6 text-bone"
                        >
                          {confirmError}
                        </div>
                      ) : null}
                    </div>
                  )}
                </div>
              ) : null}
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              {step > 1 ? (
                <Button
                  variant="ghost"
                  className="w-full justify-start sm:w-auto"
                  onClick={() => setStep((current) => Math.max(current - 1, 1))}
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Quay lại
                </Button>
              ) : (
                <span className="hidden sm:block" />
              )}

              {step < 5 ? (
                <Button
                  size="lg"
                  className="w-full sm:w-auto"
                  onClick={handleNext}
                  disabled={step === 4 && selectedSeats.length === 0}
                >
                  {nextActionLabels[step]}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              ) : (
                <Button
                  size="lg"
                  className="w-full sm:w-auto"
                  onClick={handleConfirm}
                  disabled={!canConfirm}
                >
                  XÁC NHẬN ĐẶT VÉ
                  <Ticket className="size-4" aria-hidden="true" />
                </Button>
              )}
            </div>
          </div>

        </div>
      </div>

      <BookingSuccessDialog
        booking={confirmation}
        storageWarning={storageWarning}
        onClose={handleSuccessClose}
      />
    </section>
  )
}
