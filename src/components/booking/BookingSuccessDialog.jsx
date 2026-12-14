import { Info, Ticket } from 'lucide-react'
import { formatVnd } from '../../lib/booking'
import Button from '../ui/Button'
import Modal from '../ui/Modal'

function Detail({ label, value, accent = false }) {
  return (
    <div>
      <p className="text-[11px] text-mist">{label}</p>
      <p className={`mt-1 text-sm leading-5 ${accent ? 'font-semibold text-amber' : 'text-bone'}`}>
        {value}
      </p>
    </div>
  )
}

export default function BookingSuccessDialog({ booking, storageWarning, onClose }) {
  if (!booking) return null

  return (
    <Modal
      open
      onClose={onClose}
      title="Đơn demo đã được tạo"
      kicker="Xác nhận đặt vé"
      size="lg"
      footer={
        <div className="flex justify-end">
          <Button size="lg" onClick={onClose}>
            Đặt đơn khác
            <Ticket className="size-4" aria-hidden="true" />
          </Button>
        </div>
      }
    >
      <div className="overflow-hidden rounded-[14px] border border-white/10 bg-[#090A0F]">
        <div className="border-b border-dashed border-white/15 bg-gradient-to-r from-signal/[0.18] via-signal/[0.05] to-transparent px-5 py-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-amber">Đơn demo</p>
              <p className="mt-1.5 font-display text-3xl leading-none text-bone">{booking.movieTitle}</p>
              <p className="mt-2 text-sm text-mist">{booking.cinemaName}</p>
            </div>
            <div className="shrink-0 sm:text-right">
              <p className="text-[11px] text-mist">Mã đơn demo</p>
              <p className="mt-1 text-sm font-bold tracking-[0.04em] text-bone">{booking.id}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-5 px-5 py-5 sm:grid-cols-3">
          <Detail label="Ngày chiếu" value={booking.dateLabel} />
          <Detail label="Giờ chiếu" value={booking.time} />
          <Detail label="Tổng tiền" value={formatVnd(booking.total)} accent />
          <Detail label="Người đặt" value={booking.user.displayName} />
          <Detail label="Email" value={booking.user.email || 'Không có'} />
          <Detail label="Số ghế" value={`${booking.seats.length} ghế`} />
        </div>

        <div className="border-t border-dashed border-white/15 px-5 py-4">
          <p className="text-[11px] text-mist">Ghế đã chọn</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {booking.seatDetails.map((seat) => (
              <span
                key={seat.id}
                className="rounded-[4px] border border-white/15 bg-white/[0.04] px-2.5 py-1.5 text-xs font-semibold text-bone"
              >
                {seat.label}
                <span className="ml-1.5 text-[10px] font-normal text-mist">
                  {seat.type === 'vip' ? 'VIP' : 'Thường'}
                </span>
              </span>
            ))}
          </div>
        </div>

        <div className="border-t border-dashed border-white/15 px-5 py-5">
          <p className="flex items-start gap-2 text-xs leading-5 text-mist">
            <Info className="mt-0.5 size-3.5 shrink-0 text-amber" aria-hidden="true" />
            Đây là bản demo giao diện. Không có vé thật hay khoản thanh toán nào được tạo. Mã đơn chỉ mang tính minh họa.
          </p>
        </div>
      </div>

      {storageWarning ? (
        <p className="mt-4 rounded-[8px] border border-amber/25 bg-amber/[0.06] px-4 py-3 text-xs leading-5 text-mist">
          Trình duyệt không cho phép lưu dữ liệu cục bộ. Đơn demo này chỉ tồn tại trong phiên hiện tại và sẽ mất khi tải lại trang.
        </p>
      ) : (
        <p className="mt-4 text-xs leading-5 text-mist">
          Đơn demo đã được lưu trên thiết bị này. Bạn có thể tải lại trang và các ghế đã đặt vẫn sẽ được giữ chỗ trong bản demo.
        </p>
      )}
    </Modal>
  )
}
