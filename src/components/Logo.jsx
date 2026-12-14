export default function Logo({ className = '', compact = false, href = '#home' }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2.5 text-bone ${className}`}
      aria-label="CINEVERSE — về đầu trang"
    >
      <svg viewBox="0 0 44 44" className="size-8 shrink-0" aria-hidden="true">
        <circle cx="22" cy="22" r="18" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="22" cy="22" r="10.5" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.35" />
        <circle cx="22" cy="12.5" r="3.1" fill="currentColor" />
        <circle cx="31.1" cy="19" r="3.1" fill="currentColor" />
        <circle cx="28.6" cy="29.7" r="3.1" fill="currentColor" />
        <circle cx="15.4" cy="29.7" r="3.1" fill="currentColor" />
        <circle cx="12.9" cy="19" r="3.1" fill="currentColor" />
        <path d="M18.8 18.2v7.6L25.8 22z" fill="#E50914" />
      </svg>
      {compact ? null : (
        <span className="font-display text-[1.35rem] leading-none tracking-[0.055em]">
          CINE<span className="text-signal">VERSE</span>
        </span>
      )}
    </a>
  )
}
