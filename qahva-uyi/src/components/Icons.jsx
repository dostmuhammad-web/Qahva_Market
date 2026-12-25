export function IconBag({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 8h12l-1 12H7L6 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  )
}

export function IconArrow({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  )
}

export function IconClose({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function IconPlus({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

export function IconMinus({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M5 12h14" />
    </svg>
  )
}

export function IconCheck({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 13 4 4L19 7" />
    </svg>
  )
}

export function IconMenu({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

export function IconPin({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  )
}

export function IconClock({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  )
}

export function ItemArt({ category }) {
  if (category === 'shirinlik') {
    return (
      <svg className="item-art" viewBox="0 0 180 140" aria-hidden="true">
        <circle cx="90" cy="72" r="54" fill="currentColor" opacity="0.12" />
        <path d="M48 96c6-30 26-46 48-46s42 16 48 46H48Z" fill="#d99a58" />
        <path d="M56 96c5-23 20-37 38-37s33 14 38 37" fill="#e9b779" />
        <path d="M52 96h80v9H52z" fill="#c17d3f" />
        <path d="M72 58c6 8 12 10 18 6 6 4 12 2 18-6" fill="none" stroke="#b26e33" strokeWidth="3" strokeLinecap="round" />
      </svg>
    )
  }

  if (category === 'choy') {
    return (
      <svg className="item-art" viewBox="0 0 180 140" aria-hidden="true">
        <circle cx="90" cy="72" r="54" fill="currentColor" opacity="0.12" />
        <path d="M64 56h52v32a22 22 0 0 1-22 22h-8a22 22 0 0 1-22-22V56Z" fill="#e8e0d2" stroke="#b9a995" strokeWidth="2" />
        <path d="M116 63h9a11 11 0 0 1 0 22h-9" fill="none" stroke="#b9a995" strokeWidth="4" />
        <ellipse cx="90" cy="56" rx="26" ry="6" fill="#a9b58c" />
        <path d="M80 40c-4-6 4-9 0-15M96 40c-4-6 4-9 0-15" fill="none" stroke="#b9a995" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  }

  return (
    <svg className="item-art" viewBox="0 0 180 140" aria-hidden="true">
      <circle cx="90" cy="72" r="54" fill="currentColor" opacity="0.12" />
      <path d="M58 52h60v40a26 26 0 0 1-26 26h-8a26 26 0 0 1-26-26V52Z" fill="#f3e9db" stroke="#c9b39d" strokeWidth="2" />
      <path d="M118 60h10a13 13 0 0 1 0 26h-10" fill="none" stroke="#c9b39d" strokeWidth="4" />
      <ellipse cx="88" cy="52" rx="30" ry="8" fill="#8d5a3b" />
      <ellipse cx="88" cy="52" rx="20" ry="5" fill="#d9b28c" />
      <path d="M76 38c-4-6 4-9 0-15M92 36c-4-6 4-9 0-15" fill="none" stroke="#c9b39d" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function HeroArt() {
  return (
    <svg className="hero-art" viewBox="0 0 460 460" aria-hidden="true">
      <circle cx="230" cy="230" r="205" fill="#e6d5bf" />
      <circle cx="230" cy="230" r="165" fill="#d8be9f" />
      <circle cx="230" cy="230" r="125" fill="#c9a47d" opacity="0.55" />
      <path d="M132 250h176v50a78 78 0 0 1-78 78h-20a78 78 0 0 1-78-78v-50Z" fill="#fdf8f0" />
      <path d="M308 266h24a34 34 0 0 1 0 68h-24" fill="none" stroke="#fdf8f0" strokeWidth="16" strokeLinecap="round" />
      <ellipse cx="220" cy="250" rx="88" ry="22" fill="#7c4a2d" />
      <ellipse cx="220" cy="250" rx="66" ry="14" fill="#c79a70" />
      <path d="M200 248c12-9 28-9 40 0" fill="none" stroke="#f5e4cf" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="220" cy="382" rx="125" ry="18" fill="#b9916b" />
      <ellipse cx="220" cy="378" rx="112" ry="14" fill="#f1e3d1" />
      <path d="M195 205c-12-18 14-27 2-46M228 198c-12-18 14-27 2-46M260 205c-12-18 14-27 2-46" fill="none" stroke="#fdf8f0" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
      <g fill="#6f4228" opacity="0.85">
        <ellipse cx="95" cy="330" rx="15" ry="10" transform="rotate(-25 95 330)" />
        <path d="M84 326c8 2 16 6 22 10" stroke="#e6d5bf" strokeWidth="2" fill="none" />
        <ellipse cx="365" cy="340" rx="15" ry="10" transform="rotate(30 365 340)" />
        <path d="M354 346c8-4 16-8 22-10" stroke="#e6d5bf" strokeWidth="2" fill="none" />
      </g>
    </svg>
  )
}
