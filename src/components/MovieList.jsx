import { useMemo, useState } from 'react'
import { Clock, Star, Ticket } from 'lucide-react'
import { GENRE_FILTERS, nowShowingMovies } from '../data/movies'
import MoviePoster from './MoviePoster'
import Button from './ui/Button'

export default function MovieList({ onBookMovie }) {
  const [activeGenre, setActiveGenre] = useState('Tất cả')

  const filteredMovies = useMemo(() => {
    if (activeGenre === 'Tất cả') return nowShowingMovies
    return nowShowingMovies.filter((movie) => movie.primaryGenre === activeGenre)
  }, [activeGenre])

  return (
    <section id="now-showing" className="relative bg-ink py-20 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="border-b border-white/10 pb-7">
          <div>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <h2 className="font-display text-[clamp(3.1rem,6vw,5.6rem)] leading-none text-bone">
                NOW SHOWING
              </h2>
              <span className="rounded-full border border-amber/30 bg-amber/[0.07] px-3 py-1.5 text-[11px] font-semibold text-amber">
                Dữ liệu demo
              </span>
            </div>
            <p className="mt-4 max-w-[62ch] text-sm leading-6 text-mist">
              Phim, thể loại và đánh giá là dữ liệu mẫu để kiểm thử giao diện, không phải lịch chiếu thực tế.
            </p>
          </div>
        </div>

        <div
          className="flex flex-wrap gap-2 py-7"
          role="group"
          aria-label="Lọc phim theo thể loại"
        >
          {GENRE_FILTERS.map((genre) => {
            const active = activeGenre === genre

            return (
              <button
                key={genre}
                type="button"
                onClick={() => setActiveGenre(genre)}
                aria-pressed={active}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors duration-200 sm:text-[13px] ${
                  active
                    ? 'border-signal bg-signal text-white'
                    : 'border-white/12 text-mist hover:border-white/35 hover:text-bone'
                }`}
              >
                {genre}
              </button>
            )
          })}
        </div>

        {filteredMovies.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-5 md:grid-cols-3 md:gap-x-6 xl:grid-cols-5">
            {filteredMovies.map((movie) => (
                <article key={movie.id} className="group flex h-full flex-col">
                  <div className="relative overflow-hidden rounded-[2px] bg-ink-raised">
                    <MoviePoster
                      variant={movie.poster}
                      title={movie.title}
                      className="aspect-[2/3] w-full transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col pt-4">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-[1.35rem] leading-[1.04] text-bone sm:text-[1.55rem]">
                        {movie.title}
                      </h3>
                      <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-bone">
                        <Star className="size-3.5 fill-amber text-amber" aria-hidden="true" />
                        {movie.rating.toFixed(1)}
                      </span>
                    </div>

                    <p className="mt-2 text-xs leading-5 text-mist sm:text-[13px]">
                      {movie.genres.join(', ')}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-mist">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="size-3.5" aria-hidden="true" />
                        {movie.duration} phút
                      </span>
                      <span className="h-3 w-px bg-white/15" aria-hidden="true" />
                      <span>Độ tuổi {movie.age}</span>
                    </div>

                    <div className="mt-auto pt-4">
                      <Button
                        variant="ticket"
                        size="md"
                        className="w-full justify-between"
                        onClick={() => onBookMovie(movie.id)}
                      >
                        BOOK TICKET
                        <Ticket className="size-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </article>
            ))}
          </div>
        ) : (
          <div className="rounded-[12px] border border-white/10 bg-white/[0.02] px-6 py-12 text-center">
            <p className="text-base font-semibold text-bone">Chưa có phim nào trong thể loại này.</p>
            <p className="mt-2 text-sm text-mist">Chọn một thể loại khác để xem danh sách phim đang chiếu.</p>
            <Button className="mt-5" variant="secondary" onClick={() => setActiveGenre('Tất cả')}>
              Xem tất cả phim
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
