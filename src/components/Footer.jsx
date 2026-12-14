import { ArrowUp } from 'lucide-react'
import { navigationLinks } from '../data/navigation'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#05060A] py-10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-7 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Logo />
            <p className="mt-4 max-w-[52ch] text-sm leading-6 text-mist">
              Bản demo giao diện đặt vé xem phim trực tuyến. Rạp, suất chiếu và giá vé là dữ liệu mẫu.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-mist" aria-label="Liên kết chân trang">
            {navigationLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition-colors hover:text-bone">
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-5 text-xs text-mist sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <p>© {new Date().getFullYear()} CINEVERSE. Bản demo, không tạo vé thật hay giao dịch thanh toán.</p>
            <p>
              Thông tin và hình ảnh phim từ{' '}
              <a
                href="https://www.themoviedb.org"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-bone underline-offset-2 hover:underline"
              >
                TMDB
              </a>
              . Sản phẩm không được TMDB xác nhận hay chứng nhận.
            </p>
          </div>
          <a
            href="#home"
            className="inline-flex w-fit items-center gap-2 rounded-[4px] border border-white/10 px-3 py-2 text-xs font-semibold text-mist transition-colors hover:border-white/30 hover:text-bone"
          >
            Về đầu trang
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
