import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Clock, Play, Star, Ticket } from 'lucide-react'
import { backdropUrl, featuredMovies, posterUrl } from '../data/movies'
import Button from './ui/Button'

const AUTOPLAY_MS = 7000

export default function Hero({ onBookMovie }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const movie = featuredMovies[index]

  const go = useCallback((delta) => {
    setIndex((current) => (current + delta + featuredMovies.length) % featuredMovies.length)
  }, [])

  useEffect(() => {
    if (paused) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const timer = window.setTimeout(() => go(1), AUTOPLAY_MS)
    return () => window.clearTimeout(timer)
  }, [index, paused, go])

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[640px] items-end overflow-hidden pt-[76px] sm:min-h-[720px] lg:min-h-[min(860px,100dvh)]"
      aria-roledescription="carousel"
      aria-label="Phim nổi bật"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Ảnh banner */}
      <div className="absolute inset-0 -z-20" aria-hidden="true">
        {featuredMovies.map((item, itemIndex) => (
          <img
            key={item.id}
            src={backdropUrl(item.backdrop)}
            srcSet={`${backdropUrl(item.backdrop, 'w780')} 780w, ${backdropUrl(item.backdrop, 'w1280')} 1280w, ${backdropUrl(item.backdrop, 'original')} 1920w`}
            sizes="100vw"
            alt=""
            loading={itemIndex === 0 ? 'eager' : 'lazy'}
            fetchPriority={itemIndex === 0 ? 'high' : 'auto'}
            className={`hero-backdrop absolute inset-0 size-full object-cover object-[70%_center] transition-opacity duration-1000 ${
              itemIndex === index ? 'is-active opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink/10 lg:via-ink/55"
        aria-hidden="true"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/20 to-ink/40" aria-hidden="true" />

      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-end gap-10 px-5 pt-16 pb-12 sm:px-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:px-12 lg:pb-16">
        <div key={movie.id} className="hero-copy relative z-10 max-w-[760px]" aria-live="polite">
          <p className="inline-flex items-center gap-2 rounded-full border border-signal/40 bg-signal/15 px-3 py-1.5 text-[11px] font-bold tracking-[0.08em] text-white uppercase">
            <span className="size-1.5 rounded-full bg-signal" aria-hidden="true" />
            Đang chiếu
          </p>

          <h1 className="mt-5 font-display text-[clamp(2.4rem,4.8vw,4.6rem)] leading-[1.02] tracking-[-0.005em] text-bone uppercase">
            {movie.title}
          </h1>
          <p className="mt-2 text-sm font-medium text-mist sm:text-base">{movie.originalTitle}</p>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-bone/90">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Star className="size-4 fill-amber text-amber" aria-hidden="true" />
              {movie.rating.toFixed(1)}
            </span>
            <span className="rounded-[3px] border border-white/30 px-1.5 py-0.5 text-xs font-bold">{movie.age}</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4 text-mist" aria-hidden="true" />
              {movie.duration} phút
            </span>
            <span className="text-mist">{movie.genres.join(' · ')}</span>
          </div>

          <p className="mt-5 max-w-[58ch] text-[15px] leading-7 text-bone/80 sm:text-base">{movie.overview}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="xl" className="w-full sm:w-auto" onClick={() => onBookMovie(movie.id)}>
              ĐẶT VÉ NGAY
              <Ticket className="size-4" aria-hidden="true" />
            </Button>
            <Button
              as="a"
              href={`https://www.youtube.com/watch?v=${movie.trailer}`}
              target="_blank"
              rel="noopener noreferrer"
              size="xl"
              variant="secondary"
              className="w-full backdrop-blur-sm sm:w-auto"
            >
              <Play className="size-4 fill-current" aria-hidden="true" />
              XEM TRAILER
            </Button>
          </div>
        </div>

        {/* Danh sách poster nhỏ để chuyển phim */}
        <div className="relative z-10 flex items-center gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-ink/50 text-bone backdrop-blur transition-colors hover:border-white/50"
            aria-label="Phim trước"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>

          <div className="no-scrollbar flex gap-2.5 overflow-x-auto py-1">
            {featuredMovies.map((item, itemIndex) => {
              const active = itemIndex === index
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIndex(itemIndex)}
                  aria-label={`Xem ${item.title}`}
                  aria-current={active ? 'true' : undefined}
                  className={`relative w-[58px] shrink-0 overflow-hidden rounded-[6px] border-2 transition-all duration-300 sm:w-[72px] ${
                    active ? 'border-signal opacity-100' : 'border-transparent opacity-55 hover:opacity-90'
                  }`}
                >
                  <img
                    src={posterUrl(item.poster, 'w154')}
                    alt=""
                    loading="lazy"
                    className="aspect-[2/3] w-full object-cover"
                  />
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => go(1)}
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-ink/50 text-bone backdrop-blur transition-colors hover:border-white/50"
            aria-label="Phim tiếp theo"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
