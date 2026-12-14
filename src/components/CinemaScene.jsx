import { useId } from 'react'
import { mulberry32 } from '../lib/random'

const ARCH_PATH =
  'M44 820V330C44 166 176 48 360 48C544 48 676 166 676 330V820C676 838 664 850 646 850H74C56 850 44 838 44 820Z'
const SCREEN_OUTER_PATH = 'M160 152L562 130L606 390L114 410Z'
const SCREEN_INNER_PATH = 'M176 166L550 146L588 376L132 394Z'
const LEFT_CURTAIN_PATH =
  'M44 820V330C44 166 176 48 360 48C284 48 218 72 172 112C124 154 104 228 96 306V558C88 638 70 740 48 820Z'
const RIGHT_CURTAIN_PATH =
  'M676 820V330C676 166 544 48 360 48C436 48 502 72 548 112C596 154 616 228 624 306V558C632 638 650 740 672 820Z'

const seatRows = [
  { y: 548, scale: 0.78, opacity: 0.8, xs: [142, 215, 288, 361, 434, 507, 580] },
  { y: 650, scale: 0.98, opacity: 0.94, xs: [164, 264, 364, 464, 564] },
  { y: 790, scale: 1.22, opacity: 1, xs: [158, 282, 406, 530] },
]

const screenStars = (() => {
  const random = mulberry32(9241)
  return Array.from({ length: 34 }, () => ({
    x: 150 + random() * 450,
    y: 160 + random() * 155,
    radius: 0.6 + random() * 1.4,
    opacity: 0.25 + random() * 0.6,
  }))
})()

const dustMotes = (() => {
  const random = mulberry32(771)
  return Array.from({ length: 16 }, () => ({
    x: 190 + random() * 300,
    y: 175 + random() * 300,
    radius: 1 + random() * 1.8,
    opacity: 0.18 + random() * 0.35,
    delay: random() * 6,
    duration: 7 + random() * 7,
  }))
})()

const sprocketHoles = Array.from({ length: 38 }, (_, index) => -70 + index * 22)
const filmFrames = Array.from({ length: 12 }, (_, index) => -58 + index * 70)
const floorLampPositions = [
  [82, 514],
  [638, 514],
  [74, 596],
  [646, 596],
  [64, 688],
  [656, 688],
]

function Seat({ x, y, scale = 1, baseFill, backFill }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="22" rx="36" ry="8" fill="#000" opacity="0.45" />
      <rect x="-30" y="0" width="60" height="24" rx="8" fill={baseFill} />
      <rect x="-26" y="-42" width="52" height="54" rx="11" fill={backFill} />
      <rect x="-17" y="-39" width="34" height="6" rx="3" fill="#FF9A86" opacity="0.28" />
      <rect x="-27" y="-16" width="54" height="4" fill="#69050B" opacity="0.44" />
      <rect x="-35" y="-8" width="7" height="25" rx="3.5" fill="#2B0407" />
      <rect x="28" y="-8" width="7" height="25" rx="3.5" fill="#2B0407" />
      <path d="M0 -34V2" stroke="#5D050A" strokeWidth="2" opacity="0.55" />
      <ellipse cx="0" cy="-37" rx="17" ry="4" fill="#FFD5CA" opacity="0.14" />
    </g>
  )
}

function Reel({ cx, cy, radius, duration }) {
  const holes = Array.from({ length: 5 }, (_, index) => {
    const angle = (index / 5) * Math.PI * 2 - Math.PI / 2
    return {
      x: cx + Math.cos(angle) * radius * 0.56,
      y: cy + Math.sin(angle) * radius * 0.56,
    }
  })

  return (
    <g className="hero-reel" style={{ animationDuration: `${duration}s` }}>
      <circle cx={cx} cy={cy} r={radius} fill="#110E0C" stroke="#5D4C3D" strokeWidth="2.5" />
      <circle cx={cx} cy={cy} r={radius * 0.72} fill="none" stroke="#8A745F" strokeWidth="1" opacity="0.45" />
      {[0, 1, 2].map((index) => {
        const angle = (index / 3) * Math.PI * 2 + 0.4
        return (
          <line
            key={index}
            x1={cx}
            y1={cy}
            x2={cx + Math.cos(angle) * radius * 0.68}
            y2={cy + Math.sin(angle) * radius * 0.68}
            stroke="#6D5947"
            strokeWidth="1.5"
            opacity="0.52"
          />
        )
      })}
      {holes.map((hole, index) => (
        <circle key={index} cx={hole.x} cy={hole.y} r={radius * 0.2} fill="#070708" stroke="#4B3C30" strokeWidth="1" />
      ))}
      <circle cx={cx} cy={cy} r={radius * 0.16} fill="#E50914" />
      <circle cx={cx} cy={cy} r={radius * 0.065} fill="#FFB35C" opacity="0.7" />
      <circle cx={cx - radius * 0.25} cy={cy - radius * 0.3} r={radius * 0.34} fill="#fff" opacity="0.04" />
    </g>
  )
}

export default function CinemaScene({ className = '' }) {
  const uid = useId().replaceAll(':', '')
  const id = (name) => `${uid}-${name}`

  return (
    <div className={className}>
      <svg
        viewBox="0 0 720 860"
        role="img"
        aria-label="Minh họa một phòng chiếu phim với màn hình lớn, rèm đỏ, máy chiếu, cuộn phim và những hàng ghế đỏ."
        className="h-auto w-full overflow-visible"
      >
        <defs>
          <clipPath id={id('arch')}>
            <path d={ARCH_PATH} />
          </clipPath>
          <clipPath id={id('screen')}>
            <path d={SCREEN_INNER_PATH} />
          </clipPath>
          <linearGradient id={id('bg')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2B0609" />
            <stop offset="0.4" stopColor="#130609" />
            <stop offset="1" stopColor="#040407" />
          </linearGradient>
          <radialGradient id={id('backGlow')} cx="0.5" cy="0.32" r="0.55">
            <stop offset="0" stopColor="#E50914" stopOpacity="0.47" />
            <stop offset="0.5" stopColor="#A70710" stopOpacity="0.2" />
            <stop offset="1" stopColor="#08090D" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={id('floor')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#13070A" />
            <stop offset="0.5" stopColor="#08060A" />
            <stop offset="1" stopColor="#020306" />
          </linearGradient>
          <linearGradient id={id('curtainLeft')} x1="44" y1="0" x2="200" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#350207" />
            <stop offset="0.5" stopColor="#930C15" />
            <stop offset="1" stopColor="#300205" />
          </linearGradient>
          <linearGradient id={id('curtainRight')} x1="676" y1="0" x2="520" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#350207" />
            <stop offset="0.5" stopColor="#930C15" />
            <stop offset="1" stopColor="#300205" />
          </linearGradient>
          <linearGradient id={id('screenSky')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0B0712" />
            <stop offset="0.42" stopColor="#3B0810" />
            <stop offset="0.73" stopColor="#B32420" />
            <stop offset="1" stopColor="#F06A3E" />
          </linearGradient>
          <radialGradient id={id('moon')} cx="0.38" cy="0.35" r="0.72">
            <stop offset="0" stopColor="#FFD28A" />
            <stop offset="0.42" stopColor="#FF8A5C" />
            <stop offset="1" stopColor="#B50712" />
          </radialGradient>
          <linearGradient id={id('beam')} x1="544" y1="102" x2="154" y2="260" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#FFD08C" stopOpacity="0.42" />
            <stop offset="0.45" stopColor="#FFB35C" stopOpacity="0.16" />
            <stop offset="1" stopColor="#FFB35C" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id={id('projector')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3B2C20" />
            <stop offset="1" stopColor="#120D0A" />
          </linearGradient>
          <linearGradient id={id('seatBack')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#E3131E" />
            <stop offset="0.65" stopColor="#A60A12" />
            <stop offset="1" stopColor="#650409" />
          </linearGradient>
          <linearGradient id={id('seatBase')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#C30C16" />
            <stop offset="1" stopColor="#520307" />
          </linearGradient>
          <linearGradient id={id('frameGrad')} x1="44" y1="48" x2="676" y2="850" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#6C221A" />
            <stop offset="0.5" stopColor="#C48B51" />
            <stop offset="1" stopColor="#5D1511" />
          </linearGradient>
          <linearGradient id={id('screenShine')} x1="180" y1="150" x2="500" y2="390" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#FFE4C4" stopOpacity="0.18" />
            <stop offset="0.4" stopColor="#FFE4C4" stopOpacity="0.02" />
            <stop offset="1" stopColor="#000" stopOpacity="0.18" />
          </linearGradient>
          <filter id={id('blur22')} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
          <filter id={id('blur8')} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        <path
          d={ARCH_PATH}
          fill="none"
          stroke="#E50914"
          strokeWidth="10"
          opacity="0.16"
          filter={`url(#${id('blur22')})`}
        />

        <g clipPath={`url(#${id('arch')})`}>
          <rect width="720" height="860" fill={`url(#${id('bg')})`} />
          <ellipse cx="360" cy="275" rx="345" ry="245" fill={`url(#${id('backGlow')})`} />

          <path d="M60 414L660 414L720 860H0Z" fill={`url(#${id('floor')})`} />
          {[100, 215, 330, 430, 535, 625].map((bottomX) => (
            <line
              key={bottomX}
              x1="360"
              y1="420"
              x2={bottomX}
              y2="860"
              stroke="#7A2730"
              strokeWidth="1"
              opacity="0.18"
            />
          ))}

          <path d={LEFT_CURTAIN_PATH} fill={`url(#${id('curtainLeft')})`} />
          <path d={RIGHT_CURTAIN_PATH} fill={`url(#${id('curtainRight')})`} />
          <g fill="none" strokeLinecap="round">
            <path d="M78 270C66 420 76 592 58 806" stroke="#170105" strokeWidth="5" opacity="0.55" />
            <path d="M118 184C101 328 111 512 88 782" stroke="#170105" strokeWidth="4" opacity="0.46" />
            <path d="M160 126C136 246 135 454 121 676" stroke="#D5574D" strokeWidth="1.4" opacity="0.2" />
            <path d="M642 270C654 420 644 592 662 806" stroke="#170105" strokeWidth="5" opacity="0.55" />
            <path d="M602 184C619 328 609 512 632 782" stroke="#170105" strokeWidth="4" opacity="0.46" />
            <path d="M560 126C584 246 585 454 599 676" stroke="#D5574D" strokeWidth="1.4" opacity="0.2" />
          </g>
          <path
            d="M74 456C91 442 111 442 128 456L120 478C106 466 90 466 78 478Z"
            fill="#AF7C3F"
            opacity="0.55"
          />
          <path
            d="M592 456C609 442 629 442 646 456L640 478C626 466 610 466 598 478Z"
            fill="#AF7C3F"
            opacity="0.55"
          />

          <path d="M160 152L562 130L606 390L114 410Z" fill="#030305" stroke="#3A1515" strokeWidth="5" />
          <ellipse
            cx="360"
            cy="270"
            rx="235"
            ry="130"
            fill="#E50914"
            opacity="0.25"
            filter={`url(#${id('blur22')})`}
          />
          <g clipPath={`url(#${id('screen')})`}>
            <rect x="100" y="120" width="520" height="300" fill={`url(#${id('screenSky')})`} />
            {screenStars.map((star, index) => (
              <circle
                key={index}
                cx={star.x}
                cy={star.y}
                r={star.radius}
                fill="#FFE6CC"
                opacity={star.opacity}
              />
            ))}
            <circle cx="388" cy="264" r="98" fill="#FF7A4D" opacity="0.28" filter={`url(#${id('blur8')})`} />
            <circle cx="388" cy="264" r="82" fill={`url(#${id('moon')})`} />
            <ellipse cx="360" cy="272" rx="42" ry="10" fill="#7D0A11" opacity="0.22" />
            <path d="M120 384C170 350 207 352 248 338C277 328 305 300 336 306C370 312 389 345 424 350C460 355 488 337 520 322C548 309 578 326 604 344V410H120Z" fill="#0B050A" />
            <path d="M120 404C170 369 217 382 255 365C301 344 327 331 365 342C414 356 443 369 486 353C529 337 560 340 604 356V420H120Z" fill="#050306" />
            <path d="M276 349L300 334L325 349V369H276Z" fill="#080307" />
            <rect x="296" y="352" width="9" height="10" rx="1" fill="#FFB35C" opacity="0.9" />
            <path
              d="M305 266C341 254 395 252 436 261"
              fill="none"
              stroke="#FFD4AB"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.18"
            />
            <rect
              x="100"
              y="120"
              width="520"
              height="300"
              fill={`url(#${id('screenShine')})`}
            />
          </g>
          <path
            d={SCREEN_INNER_PATH}
            fill="none"
            stroke="#FF7B59"
            strokeWidth="3"
            opacity="0.32"
            filter={`url(#${id('blur8')})`}
          />

          <path d="M88 414L632 414L654 442L66 442Z" fill="#16070A" stroke="#4A1214" />
          <path d="M88 414H632" stroke="#FF6C52" strokeWidth="1.5" opacity="0.25" />

          {floorLampPositions.map(([x, y], index) => (
            <g key={index} className="hero-lamp" style={{ animationDelay: `${index * 0.35}s` }}>
              <circle cx={x} cy={y} r="9" fill="#FFB35C" opacity="0.18" />
              <circle cx={x} cy={y} r="2.6" fill="#FFD397" opacity="0.92" />
            </g>
          ))}

          <path
            className="hero-beam"
            d="M534 103L154 170L132 390L600 365Z"
            fill={`url(#${id('beam')})`}
          />
          <path
            d="M534 103L300 158L246 398L604 365Z"
            fill={`url(#${id('beam')})`}
            opacity="0.5"
          />

          <g>
            <path d="M606 126V167H621V126" fill="#171211" stroke="#3C3027" strokeWidth="2" />
            <rect x="556" y="72" width="101" height="58" rx="14" fill={`url(#${id('projector')})`} stroke="#32251B" strokeWidth="2" />
            <rect x="575" y="80" width="49" height="4" rx="2" fill="#FFF0DA" opacity="0.09" />
            <rect x="538" y="85" width="25" height="33" rx="8" fill="#16110E" stroke="#4A382A" strokeWidth="2" />
            <ellipse cx="537" cy="101" rx="6.5" ry="13" fill="#FFD08B" opacity="0.92" filter={`url(#${id('blur8')})`} />
            <ellipse cx="537" cy="101" rx="4" ry="9" fill="#FFF5DE" />
            {[0, 1, 2, 3].map((index) => (
              <rect key={index} x="586" y={94 + index * 7} width="40" height="3" rx="1.5" fill="#080605" opacity="0.6" />
            ))}
            <circle cx="642" cy="86" r="2.5" fill="#E50914" />
            <Reel cx={580} cy={54} radius={29} duration={28} />
            <Reel cx={636} cy={44} radius={23} duration={21} />
          </g>

          {dustMotes.map((mote, index) => (
            <circle
              key={index}
              className="hero-dust"
              cx={mote.x}
              cy={mote.y}
              r={mote.radius}
              fill="#FFD8A3"
              opacity={mote.opacity}
              style={{ animationDelay: `${mote.delay}s`, animationDuration: `${mote.duration}s` }}
            />
          ))}

          {seatRows.map((row, rowIndex) => (
            <g key={row.y} opacity={row.opacity}>
              {row.xs.map((x) => (
                <Seat
                  key={`${rowIndex}-${x}`}
                  x={x}
                  y={row.y}
                  scale={row.scale}
                  baseFill={`url(#${id('seatBase')})`}
                  backFill={`url(#${id('seatBack')})`}
                />
              ))}
            </g>
          ))}

          <g transform="rotate(-2.2 360 838)" opacity="0.96">
            <rect x="-70" y="812" width="860" height="74" fill="#08080B" />
            <rect x="-70" y="812" width="860" height="2" fill="#3D3431" opacity="0.5" />
            <g fill="#D7C9B5" opacity="0.36">
              {sprocketHoles.map((x) => (
                <rect key={`top-${x}`} x={x} y="819" width="12" height="6" rx="1.5" />
              ))}
              {sprocketHoles.map((x) => (
                <rect key={`bottom-${x}`} x={x} y="863" width="12" height="6" rx="1.5" />
              ))}
            </g>
            {filmFrames.map((x, index) => (
              <g key={x}>
                <rect x={x} y="831" width="58" height="27" rx="2" fill={index % 3 === 0 ? '#4A0A0D' : index % 3 === 1 ? '#2B1710' : '#1E2B33'} />
                <circle
                  cx={x + 18 + (index % 3) * 9}
                  cy="842"
                  r={5 + (index % 2)}
                  fill={index % 3 === 0 ? '#C72A2A' : index % 3 === 1 ? '#DDA15E' : '#6FA3A8'}
                  opacity="0.6"
                />
                <rect x={x + 41} y="838" width="9" height="14" rx="1" fill="#07070A" opacity="0.6" />
              </g>
            ))}
          </g>
        </g>

        <path d={ARCH_PATH} fill="none" stroke={`url(#${id('frameGrad')})`} strokeWidth="2.5" />
      </svg>
    </div>
  )
}
