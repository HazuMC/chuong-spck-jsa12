import { ArrowRight } from 'lucide-react'
import Button from './ui/Button'

export default function CtaSection() {
  return (
    <section className="relative bg-ink py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="cta-panel relative overflow-hidden rounded-[22px] border border-white/10 px-6 py-16 sm:px-12 sm:py-20 lg:px-16">
          <div className="film-strip-band absolute inset-x-0 top-0 h-5 opacity-70" aria-hidden="true" />
          <div className="film-strip-band absolute inset-x-0 bottom-0 h-5 opacity-70" aria-hidden="true" />
          <div
            className="pointer-events-none absolute top-1/2 right-[-80px] size-[380px] -translate-y-1/2 rounded-full border border-white/10 opacity-50"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute top-1/2 right-[25px] size-[230px] -translate-y-1/2 rounded-full border border-signal/40 opacity-70"
            aria-hidden="true"
          />
          <div className="relative z-10 max-w-[900px]">
            <h2 className="font-display text-[clamp(2.75rem,5.8vw,5.8rem)] leading-[0.88] text-bone">
              YOUR NEXT MOVIE EXPERIENCE STARTS HERE.
            </h2>
            <p className="mt-6 max-w-[62ch] text-[15px] leading-7 text-bone/75 sm:text-base">
              Đừng bỏ lỡ những siêu phẩm điện ảnh mới nhất. Đặt vé ngay hôm nay và tận hưởng thế giới điện ảnh theo cách của bạn!
            </p>
            <div className="mt-8">
              <Button as="a" href="#booking" variant="light" size="xl">
                BOOK YOUR TICKET NOW
                <ArrowRight className="size-5" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
