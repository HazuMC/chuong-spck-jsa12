import { Info, Play, Ticket } from 'lucide-react'
import Button from './ui/Button'
import CinemaScene from './CinemaScene'

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden pt-[76px]">
      <div className="hero-ambient absolute inset-0 -z-10" aria-hidden="true" />
      <div className="pointer-events-none absolute top-24 right-0 -z-10 h-[520px] w-[520px] translate-x-1/3 rounded-full bg-signal/10 blur-[130px]" aria-hidden="true" />

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 px-5 pt-9 pb-14 sm:px-8 sm:pt-12 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-6 lg:px-12 lg:pt-10 lg:pb-16">
        <div className="relative z-10">
          <h1 className="font-display text-[clamp(3.25rem,7vw,7rem)] leading-[0.84] tracking-[-0.012em] text-bone">
            <span className="block">EVERY MOVIE.</span>
            <span className="block">EVERY MOMENT.</span>
            <span className="block">ONE</span>
            <span className="block">DESTINATION.</span>
          </h1>

          <p className="mt-7 max-w-[50ch] text-[15px] leading-7 text-mist sm:text-base">
            Khám phá những bộ phim hấp dẫn nhất, lựa chọn chỗ ngồi yêu thích và đặt vé xem phim chỉ trong vài thao tác.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button as="a" href="#booking" size="xl" className="w-full sm:w-auto">
              ĐẶT VÉ NGAY
              <Ticket className="size-4" aria-hidden="true" />
            </Button>
            <Button as="a" href="#now-showing" size="xl" variant="secondary" className="w-full sm:w-auto">
              <Play className="size-4 fill-current" aria-hidden="true" />
              KHÁM PHÁ PHIM
            </Button>
          </div>

          <p className="mt-6 flex max-w-[54ch] items-start gap-2 text-xs leading-5 text-mist/85">
            <Info className="mt-0.5 size-3.5 shrink-0 text-amber" aria-hidden="true" />
            Dữ liệu phim, rạp và suất chiếu trong bản demo này là dữ liệu mẫu, không phải lịch chiếu thực tế.
          </p>
        </div>

        <div className="relative min-w-0">
          <div
            className="pointer-events-none absolute inset-x-6 top-16 -z-10 h-[70%] rounded-full bg-signal/20 blur-[100px]"
            aria-hidden="true"
          />
          <CinemaScene className="relative mx-auto w-full max-w-[600px] drop-shadow-[0_35px_70px_rgba(0,0,0,0.55)]" />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-ink" aria-hidden="true" />
    </section>
  )
}
