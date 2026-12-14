import { useId } from 'react'
import { formatVnd } from '../../lib/booking'

const legendItems = [
  { label: 'Ghế thường', swatch: 'border border-white/25 bg-white/[0.03]' },
  { label: 'Ghế VIP', swatch: 'border border-amber/55 bg-amber/[0.08]' },
  { label: 'Đang chọn', swatch: 'border border-signal bg-signal' },
  { label: 'Đã đặt', swatch: 'border border-transparent bg-white/[0.12]' },
]

export default function SeatMap({ rows, selectedSeats, onToggleSeat }) {
  const uid = useId().replaceAll(':', '')

  return (
    <div className="rounded-[14px] border border-white/10 bg-[#07080C] px-2 py-7 sm:px-6 sm:py-8">
      <div className="mb-6">
        <svg viewBox="0 0 620 72" className="mx-auto block w-full max-w-[560px]" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-screen`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#F5F0E6" stopOpacity="0" />
              <stop offset="0.5" stopColor="#F5F0E6" stopOpacity="0.72" />
              <stop offset="1" stopColor="#F5F0E6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M18 56Q310 4 602 56"
            fill="none"
            stroke={`url(#${uid}-screen)`}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M56 64Q310 22 564 64"
            fill="none"
            stroke="#E50914"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.4"
          />
        </svg>
        <p className="mt-1 text-center text-[11px] font-medium text-mist">Màn hình</p>
      </div>

      <div className="no-scrollbar overflow-x-auto pb-1">
        <div className="mx-auto flex w-max min-w-full flex-col gap-2 sm:gap-2.5">
          {rows.map((row) => {
            const leftSeats = row.seats.slice(0, 2)
            const centerSeats = row.seats.slice(2, row.seats.length - 2)
            const rightSeats = row.seats.slice(row.seats.length - 2)

            const renderSeat = (seat) => {
              const selected = selectedSeats.includes(seat.id)
              const booked = seat.status === 'booked'
              const base =
                'flex size-[22px] shrink-0 items-center justify-center rounded-[3px] text-[9px] font-semibold leading-none transition-colors duration-150 sm:size-7 sm:text-[10px] lg:size-8'
              const state = selected
                ? 'border border-signal bg-signal text-white shadow-[0_0_14px_rgba(229,9,20,0.35)]'
                : booked
                  ? 'cursor-not-allowed border border-transparent bg-white/[0.12] text-mist/25'
                  : seat.type === 'vip'
                    ? 'border border-amber/55 bg-amber/[0.07] text-amber/85 hover:border-amber hover:bg-amber/20'
                    : 'border border-white/20 bg-white/[0.025] text-mist hover:border-white/60 hover:bg-white/[0.1]'

              return (
                <button
                  key={seat.id}
                  type="button"
                  disabled={booked}
                  aria-pressed={!booked ? selected : undefined}
                  aria-label={
                    booked
                      ? `Ghế ${seat.id}, đã được đặt`
                      : `Ghế ${seat.id}, ${seat.type === 'vip' ? 'ghế VIP' : 'ghế thường'}, ${
                          selected ? 'đang chọn' : 'còn trống'
                        }, ${formatVnd(seat.price)}`
                  }
                  title={booked ? 'Ghế đã được đặt' : `${seat.id}, ${formatVnd(seat.price)}`}
                  onClick={() => !booked && onToggleSeat(seat.id)}
                  className={`${base} ${state}`}
                >
                  {seat.number}
                </button>
              )
            }

            return (
              <div key={row.row} className="flex items-center justify-center gap-1 sm:gap-2">
                <span className="w-4 shrink-0 text-center text-[10px] font-semibold text-mist">{row.row}</span>
                <div className="flex items-center gap-1 sm:gap-1.5">
                  {leftSeats.map(renderSeat)}
                  <span className="w-2 shrink-0 sm:w-4" aria-hidden="true" />
                  {centerSeats.map(renderSeat)}
                  <span className="w-2 shrink-0 sm:w-4" aria-hidden="true" />
                  {rightSeats.map(renderSeat)}
                </div>
                <span className="w-4 shrink-0" aria-hidden="true" />
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 border-t border-white/[0.07] pt-5">
        {legendItems.map((item) => (
          <span key={item.label} className="inline-flex items-center gap-2 text-[11px] text-mist">
            <span className={`inline-block size-3 rounded-[2px] ${item.swatch}`} aria-hidden="true" />
            {item.label}
          </span>
        ))}
      </div>
    </div>
  )
}
