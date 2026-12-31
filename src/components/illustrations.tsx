import type { FlowerKind } from '../config/keepsakeConfig'

const range = (n: number) => Array.from({ length: n }, (_, i) => i)

export const FLOWER_NAMES: Record<FlowerKind, string> = {
  rose: 'Rose',
  tulip: 'Tulip',
  daisy: 'Daisy',
  sunflower: 'Sunflower',
  sakura: 'Cherry Blossom',
  lily: 'Lily',
  lavender: 'Lavender',
}

/** Illustrated flower head, drawn in a 40×40 box. */
export function FlowerHead({ kind, size = 40, className }: { kind: FlowerKind; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className={className} aria-hidden>
      {kind === 'rose' && (
        <g>
          <circle cx="20" cy="20" r="15" fill="#E87A90" />
          <circle cx="20" cy="20" r="11.5" fill="#D9647D" />
          <path
            d="M20 20m-2 0a2 2 0 1 1 4 0a4 4 0 1 1-8 0a6 6 0 1 1 12 0a8.5 8.5 0 1 1-17 0"
            fill="none"
            stroke="#A63E56"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path d="M8 13c3-4 7-6 12-6" fill="none" stroke="#F4A2B8" strokeWidth="1.2" strokeLinecap="round" opacity=".7" />
        </g>
      )}
      {kind === 'tulip' && (
        <g>
          <path d="M9 13c0 13 5 21 11 21s11-8 11-21l-5.5 5.5L20 9l-5.5 9.5z" fill="#F4A2B8" />
          <path d="M20 9l-5.5 9.5L20 34l5.5-15.5z" fill="#E87A90" />
          <path d="M13 17c.5 6 2.5 11 5 14" fill="none" stroke="#FFD6E0" strokeWidth="1.2" strokeLinecap="round" opacity=".8" />
        </g>
      )}
      {kind === 'daisy' && (
        <g>
          {range(12).map((i) => (
            <ellipse key={i} cx="20" cy="9" rx="3.1" ry="8" fill="#FFF8F2" stroke="#EADBD3" strokeWidth=".5" transform={`rotate(${i * 30} 20 20)`} />
          ))}
          <circle cx="20" cy="20" r="5.2" fill="#F6C453" />
          <circle cx="18.5" cy="18.5" r="1.6" fill="#FFE08A" />
        </g>
      )}
      {kind === 'sunflower' && (
        <g>
          {range(14).map((i) => (
            <ellipse key={i} cx="20" cy="7.5" rx="3.3" ry="7.5" fill="#F6C453" stroke="#E3A63A" strokeWidth=".5" transform={`rotate(${(i * 360) / 14} 20 20)`} />
          ))}
          <circle cx="20" cy="20" r="7.5" fill="#5B3A29" />
          {range(7).map((i) => (
            <circle key={i} cx={20 + Math.cos(i) * 3.6} cy={20 + Math.sin(i) * 3.6} r=".9" fill="#8A5A3C" />
          ))}
        </g>
      )}
      {kind === 'sakura' && (
        <g>
          {range(5).map((i) => (
            <path
              key={i}
              d="M20 20C13.5 15 12.5 6.5 16.5 3.8L20 7l3.5-3.2C27.5 6.5 26.5 15 20 20z"
              fill="#FBD3DE"
              stroke="#F4A2B8"
              strokeWidth=".8"
              transform={`rotate(${i * 72} 20 20)`}
            />
          ))}
          <circle cx="20" cy="20" r="3" fill="#E87A90" />
          {range(5).map((i) => (
            <circle key={i} cx={20 + Math.cos((i * 72 * Math.PI) / 180) * 5.5} cy={20 + Math.sin((i * 72 * Math.PI) / 180) * 5.5} r=".9" fill="#C9506B" />
          ))}
        </g>
      )}
      {kind === 'lily' && (
        <g>
          {range(6).map((i) => (
            <path
              key={i}
              d="M20 20C16.5 14 16.8 7 20 2c3.2 5 3.5 12 0 18z"
              fill={i % 2 ? '#FFE9EE' : '#FFF4F6'}
              stroke="#F4A2B8"
              strokeWidth=".7"
              transform={`rotate(${i * 60} 20 20)`}
            />
          ))}
          {range(5).map((i) => {
            const a = ((i * 72 - 90) * Math.PI) / 180
            return (
              <g key={i}>
                <line x1="20" y1="20" x2={20 + Math.cos(a) * 7} y2={20 + Math.sin(a) * 7} stroke="#C9A24B" strokeWidth=".8" />
                <circle cx={20 + Math.cos(a) * 7} cy={20 + Math.sin(a) * 7} r="1.1" fill="#B8475F" />
              </g>
            )
          })}
        </g>
      )}
      {kind === 'lavender' && (
        <g>
          {range(6).map((i) => (
            <g key={i}>
              <ellipse cx={17.3} cy={8 + i * 4.4} rx="2.6" ry="3.2" fill={i % 2 ? '#A88BD8' : '#B9A3E3'} transform={`rotate(-20 17.3 ${8 + i * 4.4})`} />
              <ellipse cx={22.7} cy={10 + i * 4.4} rx="2.6" ry="3.2" fill={i % 2 ? '#B9A3E3' : '#A88BD8'} transform={`rotate(20 22.7 ${10 + i * 4.4})`} />
            </g>
          ))}
          <ellipse cx="20" cy="5" rx="2.2" ry="3" fill="#C8B5EA" />
        </g>
      )}
    </svg>
  )
}

export function FavouriteDrink({ size = 96, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 100 120" width={size} height={size * 1.2} className={className} aria-hidden>
      <defs>
        <linearGradient id="fav-drink" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF6DF" />
          <stop offset="1" stopColor="#F9DC92" />
        </linearGradient>
      </defs>
      {/* straw */}
      <path d="M58 6l-8 52" stroke="#F4A2B8" strokeWidth="4" strokeLinecap="round" />
      <path d="M58 6l-1.5 9" stroke="#FAF3F0" strokeWidth="4" strokeLinecap="round" opacity=".7" />
      {/* glass */}
      <path d="M22 30h56c0 18-6 30-16 38-4 3-6 6-6 10v20H44V78c0-4-2-7-6-10-10-8-16-20-16-38z" fill="rgba(250,243,240,.12)" stroke="rgba(250,243,240,.55)" strokeWidth="2" />
      <path d="M25 36h50c-1.5 14-7 24-15 30-3 2.5-5 5.5-5.4 8h-9.2c-.4-2.5-2.4-5.5-5.4-8-8-6-13.5-16-15-30z" fill="url(#fav-drink)" />
      <ellipse cx="50" cy="36" rx="25" ry="4" fill="#FFFBF0" />
      {/* whipped top */}
      <path d="M32 34c2-6 8-7 11-4 2-5 10-5 12 0 3-3 10-1 11 4z" fill="#FFFDF7" />
      {/* citrus slice */}
      <circle cx="76" cy="27" r="11" fill="#F6C453" stroke="#E3A63A" strokeWidth="1.5" />
      <path d="M76 18v18M67 27h18M69.6 20.6l12.8 12.8M82.4 20.6L69.6 33.4" stroke="#FFF6DF" strokeWidth="1.4" strokeLinecap="round" />
      {/* cherry */}
      <circle cx="40" cy="27" r="5.5" fill="#E87A90" />
      <circle cx="38.4" cy="25.4" r="1.6" fill="#FFD6E0" />
      <path d="M40 22c1-5 4-8 8-9" stroke="#6B8F5A" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      {/* base */}
      <ellipse cx="50" cy="100" rx="18" ry="4" fill="rgba(250,243,240,.25)" stroke="rgba(250,243,240,.5)" strokeWidth="1.5" />
    </svg>
  )
}

export function FavouriteFood({ size = 110, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 120 100" width={size} height={(size * 100) / 120} className={className} aria-hidden>
      {/* steam */}
      <g stroke="rgba(250,243,240,.35)" strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M45 18c-4-5 4-8 0-14" />
        <path d="M60 16c-4-5 4-8 0-14" />
        <path d="M75 18c-4-5 4-8 0-14" />
      </g>
      {/* noodle mound */}
      <ellipse cx="60" cy="50" rx="40" ry="16" fill="#F3D9A4" />
      <g fill="none" stroke="#E9C27A" strokeWidth="2.2" strokeLinecap="round">
        <path d="M28 50c8-10 22-12 34-6s22 6 30-2" />
        <path d="M30 56c10-6 24-6 32 0s20 4 28-4" />
        <path d="M40 42c8-4 18-4 26 2s16 4 22 0" />
        <path d="M50 60c6-8 18-8 22-2" />
        <path d="M36 47c10 8 30 10 46 0" />
      </g>
      {/* basil */}
      <path d="M62 40c4-6 10-6 12-4-3 4-8 6-12 4z" fill="#7FB069" />
      {/* bowl */}
      <path d="M12 52h96c-2 22-22 38-48 38S14 74 12 52z" fill="#FAF3F0" />
      <path d="M12 52h96c-.3 3-1 6-2 8.5H14c-1-2.5-1.7-5.5-2-8.5z" fill="#F4A2B8" opacity=".55" />
      <ellipse cx="60" cy="94" rx="22" ry="3.5" fill="rgba(0,0,0,.35)" />
    </svg>
  )
}

/** Wax seal with a soft, irregular edge. */
export function WaxSeal({ size = 72, label, className }: { size?: number; label: string; className?: string }) {
  const bumps = 22
  const pts = range(bumps * 2)
    .map((i) => {
      const a = (i / (bumps * 2)) * Math.PI * 2
      const r = i % 2 ? 46 : 49
      return `${50 + Math.cos(a) * r},${50 + Math.sin(a) * r}`
    })
    .join(' ')
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden>
      <defs>
        <radialGradient id="wax" cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#E87A90" />
          <stop offset=".55" stopColor="#C2546D" />
          <stop offset="1" stopColor="#8E3449" />
        </radialGradient>
      </defs>
      <polygon points={pts} fill="url(#wax)" strokeLinejoin="round" />
      <circle cx="50" cy="50" r="33" fill="none" stroke="#8E3449" strokeWidth="2.5" opacity=".7" />
      <circle cx="50" cy="50" r="33" fill="none" stroke="#F4A2B8" strokeWidth="1" opacity=".45" transform="translate(-.8 -.8)" />
      <text
        x="50"
        y="51"
        textAnchor="middle"
        dominantBaseline="middle"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontWeight="700"
        fontSize={label.length > 3 ? 23 : 30}
        fill="#7A2B3E"
        stroke="#F4A2B8"
        strokeWidth=".5"
      >
        {label}
      </text>
    </svg>
  )
}
