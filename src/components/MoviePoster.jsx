import { useId } from 'react'

const POSTER_THEMES = {
  'blood-moon': {
    title: ['BLOOD', 'MOON'],
    genre: 'KINH DỊ',
    titleSize: 112,
    motif: 'moon',
    bg: ['#06070D', '#28070D', '#05060A'],
    accent: '#D8141F',
    soft: '#FF8B6A',
  },
  'the-last-orbit': {
    title: ['THE LAST', 'ORBIT'],
    genre: 'KHOA HỌC VIỄN TƯỞNG',
    titleSize: 92,
    motif: 'orbit',
    bg: ['#03040A', '#0D132B', '#04050A'],
    accent: '#D97B4A',
    soft: '#FFD7A3',
  },
  'saigon-noir': {
    title: ['SAIGON', 'NOIR'],
    genre: 'HÀNH ĐỘNG',
    titleSize: 108,
    motif: 'city',
    bg: ['#04080E', '#0A1D28', '#03050A'],
    accent: '#E50914',
    soft: '#FFB35C',
  },
  'paper-hearts': {
    title: ['PAPER', 'HEARTS'],
    genre: 'TÌNH CẢM',
    titleSize: 108,
    motif: 'hearts',
    bg: ['#1B0A10', '#42161A', '#08050A'],
    accent: '#E9988D',
    soft: '#FFD4C6',
  },
  'little-star': {
    title: ['LITTLE', 'STAR'],
    genre: 'HOẠT HÌNH',
    titleSize: 112,
    motif: 'star',
    bg: ['#06122C', '#0B2048', '#03050D'],
    accent: '#FFC24A',
    soft: '#FFE5A6',
  },
}

function PosterMotif({ type, theme, p }) {
  const { accent, soft, bg } = theme

  switch (type) {
    case 'moon':
      return (
        <>
          <circle cx="372" cy="310" r="196" fill={accent} opacity="0.09" />
          <circle cx="372" cy="310" r="152" fill={`url(#${p('main')})`} />
          <circle cx="316" cy="278" r="133" fill={bg[0]} opacity="0.92" />
          <circle cx="486" cy="180" r="5" fill={soft} opacity="0.7" />
          <path d="M88 606H512" stroke={soft} strokeWidth="1.5" opacity="0.3" />
        </>
      )
    case 'orbit':
      return (
        <>
          <circle cx="300" cy="340" r="230" fill={accent} opacity="0.07" />
          <g transform="rotate(-18 300 340)" fill="none">
            <ellipse cx="300" cy="340" rx="270" ry="84" stroke={soft} strokeWidth="1.5" opacity="0.35" />
            <ellipse cx="300" cy="340" rx="212" ry="62" stroke={accent} strokeWidth="2.5" opacity="0.75" />
            <ellipse cx="300" cy="340" rx="152" ry="40" stroke={soft} strokeWidth="1" opacity="0.25" />
          </g>
          <circle cx="300" cy="340" r="104" fill={`url(#${p('main')})`} />
          <circle cx="486" cy="226" r="6" fill={soft} />
        </>
      )
    case 'city':
      return (
        <>
          <circle cx="386" cy="316" r="184" fill="none" stroke={accent} strokeWidth="2" opacity="0.45" />
          <g fill={bg[0]} stroke={soft} strokeOpacity="0.28" strokeWidth="1.5">
            <rect x="82" y="232" width="64" height="378" />
            <rect x="164" y="286" width="54" height="324" />
            <rect x="236" y="206" width="68" height="404" />
            <rect x="322" y="270" width="56" height="340" />
            <rect x="396" y="224" width="72" height="386" />
            <rect x="486" y="304" width="42" height="306" />
          </g>
          <g fill={accent}>
            <rect x="118" y="262" width="10" height="130" />
            <rect x="252" y="240" width="10" height="170" />
            <rect x="422" y="262" width="12" height="148" />
            <rect x="454" y="246" width="8" height="72" />
          </g>
          <g fill={soft} opacity="0.52">
            <rect x="186" y="322" width="8" height="18" />
            <rect x="186" y="366" width="8" height="18" />
            <rect x="348" y="308" width="7" height="16" />
            <rect x="348" y="352" width="7" height="16" />
            <rect x="504" y="338" width="6" height="14" />
          </g>
          <path d="M70 610H530" stroke={soft} strokeWidth="1.5" opacity="0.28" />
        </>
      )
    case 'hearts':
      return (
        <>
          <g transform="translate(366 334) rotate(12) scale(1.85)">
            <path
              d="M0 120C-12 80-72 40-72-10C-72-72 0-86 0-30C0-86 72-72 72-10C72 40 12 80 0 120Z"
              fill="none"
              stroke={soft}
              strokeWidth="3"
              opacity="0.48"
            />
          </g>
          <g transform="translate(278 362) rotate(-10) scale(2.02)">
            <path
              d="M0 120C-12 80-72 40-72-10C-72-72 0-86 0-30C0-86 72-72 72-10C72 40 12 80 0 120Z"
              fill={`url(#${p('main')})`}
            />
            <path
              d="M0 84C-6 60-40 36-40 4"
              fill="none"
              stroke="#7C2F35"
              strokeWidth="1.4"
              opacity="0.38"
            />
          </g>
          <circle cx="132" cy="192" r="9" fill="none" stroke={soft} strokeWidth="2" opacity="0.4" />
          <circle cx="474" cy="522" r="7" fill={accent} opacity="0.45" />
        </>
      )
    case 'star':
      return (
        <>
          <circle cx="300" cy="334" r="206" fill={accent} opacity="0.08" />
          <ellipse
            cx="300"
            cy="334"
            rx="252"
            ry="68"
            fill="none"
            stroke={soft}
            strokeWidth="1.5"
            opacity="0.35"
            transform="rotate(-15 300 334)"
          />
          <path
            d="M300 184L349 289L464 304L379 383L402 497L300 436L198 497L221 383L136 304L251 289Z"
            fill={`url(#${p('main')})`}
            stroke={soft}
            strokeWidth="1.5"
          />
          <circle cx="272" cy="338" r="10" fill="#3A220B" />
          <circle cx="328" cy="338" r="10" fill="#3A220B" />
          <path
            d="M276 370Q300 390 324 370"
            fill="none"
            stroke="#7A4212"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </>
      )
    default:
      return null
  }
}

function PosterMeta() {
  return (
    <g
      fontFamily="Manrope Variable, sans-serif"
      fontSize="13"
      fontWeight="600"
      letterSpacing="2.2"
      fill="#F5F0E6"
    >
      <text x="44" y="54" opacity="0.6">
        CINEVERSE
      </text>
      <text x="556" y="54" textAnchor="end" fill="#FFB35C" opacity="0.9">
        DEMO
      </text>
    </g>
  )
}

export default function MoviePoster({ variant, title, className = 'aspect-[2/3]' }) {
  const uid = useId().replaceAll(':', '')
  const p = (name) => `${uid}-${name}`
  const theme = POSTER_THEMES[variant] || POSTER_THEMES['blood-moon']
  const lineHeight = theme.titleSize * 0.84
  const lastLineBaseline = 836
  const firstLineBaseline = lastLineBaseline - lineHeight

  return (
    <div
      className={`relative overflow-hidden bg-ink ${className}`}
      role="img"
      aria-label={`Áp phích demo cho phim ${title}`}
    >
      <svg
        viewBox="0 0 600 900"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={p('bg')} x1="0" y1="0" x2="0.7" y2="1">
            <stop offset="0" stopColor={theme.bg[0]} />
            <stop offset="0.58" stopColor={theme.bg[1]} />
            <stop offset="1" stopColor={theme.bg[2]} />
          </linearGradient>
          <radialGradient id={p('main')} cx="0.35" cy="0.3" r="0.85">
            <stop offset="0" stopColor={theme.soft} />
            <stop offset="0.5" stopColor={theme.accent} />
            <stop offset="1" stopColor={theme.bg[1]} />
          </radialGradient>
          <linearGradient id={p('fade')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={theme.bg[2]} stopOpacity="0" />
            <stop offset="0.72" stopColor="#05060A" stopOpacity="0.96" />
          </linearGradient>
        </defs>

        <rect width="600" height="900" fill={`url(#${p('bg')})`} />
        <circle cx="462" cy="190" r="280" fill={theme.accent} opacity="0.08" />

        <PosterMotif type={theme.motif} theme={theme} p={p} />

        <rect x="0" y="628" width="600" height="272" fill={`url(#${p('fade')})`} />
        <rect x="44" y="676" width="44" height="3" fill={theme.accent} />

        <text
          x="44"
          y={firstLineBaseline}
          fontFamily="Anton, sans-serif"
          fontSize={theme.titleSize}
          letterSpacing="0.6"
          fill="#F5F0E6"
        >
          {theme.title[0]}
        </text>
        <text
          x="44"
          y={lastLineBaseline}
          fontFamily="Anton, sans-serif"
          fontSize={theme.titleSize}
          letterSpacing="0.6"
          fill="#F5F0E6"
        >
          {theme.title[1]}
        </text>
        <text
          x="46"
          y="877"
          fontFamily="Manrope Variable, sans-serif"
          fontSize="13.5"
          fontWeight="600"
          letterSpacing="2.2"
          fill={theme.soft}
        >
          {theme.genre}
        </text>

        <rect x="18" y="18" width="564" height="864" fill="none" stroke="#F5F0E6" strokeOpacity="0.1" />
        <PosterMeta />
      </svg>
    </div>
  )
}
