import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { DESTINATIONS, FOREIGN, GUIDES, ROUTE_MAP, SITE_NAME, SITE_URL, STORIES } from '../data/site.js'
import { I, bnDate, bnHijri, bnNum } from './ui.jsx'

export const CartContext = createContext({ count: 0, add: () => {} })
export const useCart = () => useContext(CartContext)

export function Seo({ path }) {
  const route = ROUTE_MAP[path] || ROUTE_MAP['/']
  const title = route.path === '/' ? route.title : `${route.title} | ${SITE_NAME}`
  const url = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
  useEffect(() => {
    document.title = title
    document.documentElement.lang = 'bn'
    const set = (sel, val) => { const el = document.querySelector(sel); if (el) el.setAttribute('content', val) }
    set('meta[name="description"]', route.description)
    set('meta[property="og:title"]', title)
    set('meta[property="og:description"]', route.description)
    set('meta[property="og:url"]', url)
    set('meta[name="twitter:title"]', title)
    set('meta[name="twitter:description"]', route.description)
    let link = document.querySelector('link[rel="canonical"]')
    if (link) link.setAttribute('href', url)
    let ld = document.getElementById('seo-jsonld')
    if (!ld) { ld = document.createElement('script'); ld.id = 'seo-jsonld'; ld.type = 'application/ld+json'; document.head.appendChild(ld) }
    ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebPage', name: title, description: route.description, url, inLanguage: 'bn' })
  }, [title, route.description, url])
  return null
}

const NAV = [
  { to: '/bangladesh', label: 'বাংলাদেশ', icon: 'pin' },
  { to: '/bidesh', label: 'বিদেশ', icon: 'globe' },
  { to: '/vromon-kahini', label: 'ভ্রমণ কাহিনী', icon: 'book' },
  { to: '/tothyovandar', label: 'তথ্যভান্ডার', icon: 'home' },
  { to: '/events', label: 'ইভেন্ট', icon: 'cal' },
  { to: '/hotel', label: 'হোটেল', icon: 'home' },
  { to: '/proshnottor', label: 'প্রশ্নোত্তর', icon: 'user' },
  { to: '/toolbox', label: 'টুলবক্স', icon: 'compass' },
]

const MENU_TILES = [
  { to: '/bangladesh', label: 'বাংলাদেশ', icon: 'pin' },
  { to: '/bidesh', label: 'বিদেশ', icon: 'globe' },
  { to: '/vromon-kahini', label: 'ভ্রমণ কাহিনী', icon: 'book' },
  { to: '/tothyovandar', label: 'তথ্যভান্ডার', icon: 'home' },
  { to: '/events', label: 'ইভেন্ট', icon: 'cal' },
  { to: '/hotel', label: 'হোটেল', icon: 'home' },
  { to: '/proshnottor', label: 'প্রশ্নোত্তর', icon: 'user' },
  { to: '/toolbox', label: 'টুলবক্স', icon: 'compass' },
]

const QUICK_TOOLS = [
  { to: '/bangladesh', label: 'ট্রাভেল ম্যাপ', icon: 'map' },
  { to: '/bidesh', label: 'বিশ্ব ম্যাপ', icon: 'globe' },
  { to: '/toolbox/moon-phase', label: 'চাঁদের অবস্থান', icon: 'moon' },
  { to: '/toolbox/holiday-list', label: 'ছুটির তালিকা', icon: 'cal' },
]

function SearchOverlay({ open, onClose }) {
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const all = useMemo(() => [
    ...DESTINATIONS.map((d) => ({ title: d.title, sub: `${d.area} · বাংলাদেশ`, link: `/bangladesh/${d.slug}` })),
    ...FOREIGN.map((d) => ({ title: d.title, sub: `${d.area} · বিদেশ`, link: `/bidesh/${d.slug}` })),
    ...GUIDES.map((g) => ({ title: g.title, sub: 'তথ্যভান্ডার', link: `/tothyovandar/${g.slug}` })),
    ...STORIES.map((s) => ({ title: s.title, sub: `${s.area} · ভ্রমণ কাহিনী`, link: `/vromon-kahini/${s.slug}` })),
  ], [])
  const results = q.trim() ? all.filter((a) => a.title.includes(q.trim()) || a.sub.includes(q.trim())) : all.slice(0, 6)
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 bg-teal-dark/90 p-4" role="dialog" aria-label="খুঁজুন">
      <div className="mx-auto mt-10 max-w-xl rounded-3xl bg-white p-5 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-teal-deep">কোথায় যাবেন?</h2>
          <button type="button" onClick={onClose} aria-label="বন্ধ করুন" className="rounded-full bg-cream p-2 text-teal-deep">{I.close()}</button>
        </div>
        <label className="mt-4 flex items-center gap-2 rounded-full border-2 border-teal-deep/20 px-4 py-3">
          <span className="text-crimson">{I.search()}</span>
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="গন্তব্য, গাইড বা কাহিনী খুঁজুন…" className="w-full bg-transparent outline-none" aria-label="খুঁজুন" />
        </label>
        <ul className="mt-4 space-y-1">
          {results.length === 0 && <li className="py-4 text-center text-muted">কিছু পাওয়া যায়নি — অন্য শব্দে খুঁজে দেখুন।</li>}
          {results.map((r) => (
            <li key={r.link}>
              <button type="button" onClick={() => { onClose(); navigate(r.link) }} className="flex w-full items-center justify-between rounded-2xl px-3 py-3 text-left hover:bg-cream">
                <span><span className="block font-bold text-teal-deep">{r.title}</span><span className="text-sm text-muted">{r.sub}</span></span>
                <span className="text-crimson">{I.arrow()}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function Layout() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [cart, setCart] = useState([])
  const cartCtx = useMemo(() => ({ count: cart.length, add: (name) => setCart((c) => [...c, name]) }), [cart])
  useEffect(() => { setMenuOpen(false); setSearchOpen(false); window.scrollTo(0, 0) }, [location.pathname])
  const today = new Date()
  const hijri = bnHijri(today)

  return (
    <CartContext.Provider value={cartCtx}>
      <Seo path={location.pathname} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* 1. Top utility bar */}
      <div className="bg-teal-deep text-cream">
        <div className="mx-auto flex max-w-[1300px] flex-wrap items-center justify-between gap-1 px-4 py-2 text-xs sm:text-sm 3xl:max-w-[1560px]">
          <p className="font-medium">{bnDate(today)}{hijri ? <span className="opacity-80"> · হিজরি {hijri} (আনুমানিক)</span> : null}</p>
          <Link to="/login" className="inline-flex items-center gap-1 font-bold hover:text-mustard">{I.user('w-4 h-4')} লগইন</Link>
        </div>
      </div>

      {/* 2. Main header */}
      <header className="sticky top-0 z-40 border-b border-teal-deep/10 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1300px] items-center justify-between gap-3 px-4 py-3 3xl:max-w-[1560px]">
          <Link to="/" className="flex items-center gap-2" aria-label="BudgetPlan হোম">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-deep text-cream">{I.compass()}</span>
            <span className="leading-none">
              <span className="block text-2xl font-bold tracking-tight text-teal-deep">Budget<span className="text-crimson">Plan</span></span>
              <span className="block text-[11px] font-medium text-muted">বাজেটে ঘুরি সারা বিশ্ব</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-1 lg:flex lt:gap-2" aria-label="প্রধান মেনু">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => `rounded-full px-3 py-2 text-sm font-bold ${isActive ? 'bg-teal-deep text-cream' : 'text-teal-deep hover:bg-cream'}`}>{n.label}</NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setSearchOpen(true)} aria-label="খুঁজুন" className="rounded-full bg-cream p-2.5 text-teal-deep hover:bg-cream-dark">{I.search()}</button>
            <Link to="/shop" className="relative hidden items-center gap-2 rounded-full bg-teal-deep px-4 py-2.5 text-sm font-bold text-cream sm:inline-flex">
              {I.bag()} শপ
              {cart.length > 0 && <span className="absolute -top-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-crimson text-xs font-bold text-white">{bnNum(cart.length)}</span>}
            </Link>
            <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'} aria-expanded={menuOpen} className="rounded-full bg-cream p-2.5 text-teal-deep lg:hidden">{menuOpen ? I.close() : I.menu()}</button>
          </div>
        </div>

        {/* 3. Mobile menu */}
        {menuOpen && (
          <div className="border-t border-teal-deep/10 bg-cream px-4 pt-5 pb-6 lg:hidden">
            <h2 className="text-xl font-bold text-teal-deep">কোথায় যাবেন আজ?</h2>
            <ul className="mt-4 space-y-2">
              {MENU_TILES.map((m) => (
                <li key={m.to}>
                  <Link to={m.to} className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
                    <span className="flex items-center gap-3 font-bold text-teal-deep"><span className="rounded-xl bg-teal-deep/10 p-2 text-teal-deep">{I[m.icon]('w-5 h-5')}</span>{m.label}</span>
                    <span className="text-crimson">{I.chevron()}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="ticket mt-5 overflow-hidden !bg-teal-deep p-5 text-cream">
              <p className="text-sm font-bold text-mustard">দ্রুত টুল</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {QUICK_TOOLS.map((t) => (
                  <Link key={t.label} to={t.to} className="flex items-center gap-2 rounded-2xl bg-white/10 px-3 py-2.5 text-sm font-bold hover:bg-white/20">
                    <span className="text-mustard">{I[t.icon]('w-5 h-5')}</span>{t.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      <main><Outlet /></main>

      {/* 14. Footer */}
      <footer className="bg-teal-deep text-cream">
        <div className="mx-auto grid max-w-[1300px] gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-3 2xl:gap-10 3xl:max-w-[1560px]">
          <div>
            <p className="flex items-center gap-2 text-2xl font-bold">Budget<span className="text-crimson">Plan</span></p>
            <p className="mt-3 text-sm leading-relaxed text-cream/80">বাজেটে ঘুরি সারা বিশ্ব — বাংলাদেশ ও বিদেশের ভ্রমণ গাইড, কাহিনী আর টুলস এক জায়গায়।</p>
            <div className="mt-4 flex gap-2">
              {[{ l: 'ফেসবুক', s: 'f' }, { l: 'ইউটিউব', s: '▶' }, { l: 'ইনস্টাগ্রাম', s: '◎' }].map((s) => (
                <a key={s.l} href="#" aria-label={s.l} className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/30 text-sm font-bold hover:bg-white/10">{s.s}</a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-bold text-mustard">ঘুরে দেখুন</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link className="hover:text-mustard" to="/bangladesh">বাংলাদেশ</Link></li>
              <li><Link className="hover:text-mustard" to="/bidesh">বিদেশ</Link></li>
              <li><Link className="hover:text-mustard" to="/vromon-kahini">ভ্রমণ কাহিনী</Link></li>
              <li><Link className="hover:text-mustard" to="/tothyovandar">তথ্যভান্ডার</Link></li>
              <li><Link className="hover:text-mustard" to="/events">ইভেন্ট</Link></li>
              <li><Link className="hover:text-mustard" to="/hotel">হোটেল</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-mustard">ভ্রমণ টুলস</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link className="hover:text-mustard" to="/toolbox/currency-converter">কারেন্সি কনভার্টার</Link></li>
              <li><Link className="hover:text-mustard" to="/toolbox/moon-phase">চাঁদের অবস্থান</Link></li>
              <li><Link className="hover:text-mustard" to="/toolbox/holiday-list">ছুটির তালিকা</Link></li>
              <li><Link className="hover:text-mustard" to="/toolbox/phone-directory">ফোন ডিরেক্টরি</Link></li>
              <li><Link className="hover:text-mustard" to="/about">আমাদের সম্পর্কে</Link></li>
              <li><Link className="hover:text-mustard" to="/privacy-policy">প্রাইভেসি পলিসি</Link></li>
              <li><Link className="hover:text-mustard" to="/contact">যোগাযোগ</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/15">
          <p className="mx-auto max-w-[1300px] px-4 py-4 text-center text-sm text-cream/70">© BudgetPlan ২০২৬ · সর্বস্বত্ব সংরক্ষিত</p>
        </div>
      </footer>
    </CartContext.Provider>
  )
}
