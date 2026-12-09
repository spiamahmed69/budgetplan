// Shared SVG icons (no emoji anywhere) + small shared UI pieces.
import { Link } from 'react-router-dom'

export const I = {
  compass: (c = 'w-6 h-6') => (<svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3" /><path d="M15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5Z" fill="currentColor" stroke="none" /></svg>),
  search: (c = 'w-5 h-5') => (<svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>),
  menu: (c = 'w-6 h-6') => (<svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>),
  close: (c = 'w-6 h-6') => (<svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>),
  pin: (c = 'w-4 h-4') => (<svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg>),
  chevron: (c = 'w-5 h-5') => (<svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>),
  arrow: (c = 'w-5 h-5') => (<svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>),
  clock: (c = 'w-4 h-4') => (<svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>),
  moon: (c = 'w-5 h-5') => (<svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M20 13A8 8 0 1 1 11 4a6.5 6.5 0 0 0 9 9Z" /></svg>),
  phone: (c = 'w-5 h-5') => (<svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg>),
  cal: (c = 'w-5 h-5') => (<svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4M16 3v4M3 10h18" /></svg>),
  train: (c = 'w-5 h-5') => (<svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="5" y="3" width="14" height="13" rx="3" /><path d="M5 10h14M9 20l1.5-4M15 20l-1.5-4M8 20h8" /></svg>),
  map: (c = 'w-5 h-5') => (<svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2ZM9 4v14M15 6v14" /></svg>),
  bag: (c = 'w-5 h-5') => (<svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 8h12l-1 12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L6 8ZM9 8V6a3 3 0 0 1 6 0v2" /></svg>),
  cart: (c = 'w-5 h-5') => (<svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="9" cy="20" r="1.5" /><circle cx="17" cy="20" r="1.5" /><path d="M3 4h2l2.5 11h10L20 8H6" /></svg>),
  globe: (c = 'w-5 h-5') => (<svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.5 3 14 0 18M12 3c-3 3.5-3 14 0 18" /></svg>),
  book: (c = 'w-5 h-5') => (<svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5ZM19 19H6a2 2 0 0 0-2 2" /></svg>),
  home: (c = 'w-5 h-5') => (<svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m3 11 9-8 9 8v9a2 2 0 0 1-2 2h-4v-7h-6v7H5a2 2 0 0 1-2-2v-9Z" /></svg>),
  user: (c = 'w-5 h-5') => (<svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>),
  send: (c = 'w-5 h-5') => (<svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m3 11 18-8-8 18-2.5-7.5L3 11Z" /></svg>),
  check: (c = 'w-5 h-5') => (<svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m4 12 5 5L20 6" /></svg>),
}

export function Eyebrow({ children }) {
  return (
    <p className="flex items-center gap-2 text-sm font-bold tracking-wide text-crimson">
      <span className="inline-block h-[3px] w-8 rounded bg-crimson" aria-hidden="true" />
      {children}
    </p>
  )
}

export function SectionHead({ eyebrow, title, sub, dark }) {
  return (
    <div className="mb-6 md:mb-8">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className={`mt-2 text-[1.7rem] leading-tight font-bold xs:text-3xl md:text-4xl ${dark ? 'text-cream' : 'text-teal-deep'}`}>{title}</h2>
      {sub ? <p className={`mt-2 max-w-2xl text-base ${dark ? 'text-cream/80' : 'text-muted'}`}>{sub}</p> : null}
    </div>
  )
}

export function Btn({ to, children, variant = 'red', className = '' }) {
  const styles = {
    red: 'bg-crimson text-white hover:bg-[#b81f1f]',
    dark: 'bg-teal-deep text-cream hover:bg-teal-dark',
    mustard: 'bg-mustard text-ink hover:bg-[#d6940e]',
    outline: 'border-2 border-teal-deep text-teal-deep hover:bg-teal-deep hover:text-cream',
    white: 'bg-white text-teal-deep hover:bg-cream',
  }[variant]
  return (
    <Link to={to} className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition ${styles} ${className}`}>
      {children}
    </Link>
  )
}

export function Pill({ active, onClick, children }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active}
      className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold transition ${active ? 'border-crimson bg-crimson text-white' : 'border-teal-deep/25 bg-white text-teal-deep hover:border-crimson hover:text-crimson'}`}>
      {children}
    </button>
  )
}

export function bnDate(d = new Date()) {
  try {
    return new Intl.DateTimeFormat('bn-BD', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d)
  } catch { return d.toDateString() }
}
export function bnHijri(d = new Date()) {
  try {
    return new Intl.DateTimeFormat('bn-BD-u-ca-islamic', { day: 'numeric', month: 'long', year: 'numeric' }).format(d)
  } catch { return '' }
}
export function bnNum(n) {
  return Number(n).toLocaleString('bn-BD')
}
