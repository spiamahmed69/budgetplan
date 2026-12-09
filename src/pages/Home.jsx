import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { DESTINATIONS, EVENTS, FOREIGN, GUIDES, HERO_IMG, HOLIDAYS, POPULAR, PRODUCTS, STORIES } from '../data/site.js'
import { useCart } from '../components/Layout.jsx'
import { Btn, Eyebrow, I, Pill, SectionHead, bnNum } from '../components/ui.jsx'

export function moonInfo(date = new Date()) {
  const synodic = 29.530588853
  const known = Date.UTC(2000, 0, 6, 18, 14) / 86400000
  const days = date.getTime() / 86400000 - known
  const age = ((days % synodic) + synodic) % synodic
  const illum = Math.round((1 - Math.cos((2 * Math.PI * age) / synodic)) / 2 * 100)
  const name = age < 1.8 || age > 27.7 ? 'অমাবস্যা (নতুন চাঁদ)' : age < 6.4 ? 'ক্রমবর্ধমান চাঁদ' : age < 8.4 ? 'প্রথম চতুর্থাংশ' : age < 13.8 ? 'ক্রমবর্ধমান গিবাস' : age < 15.8 ? 'পূর্ণিমা' : age < 20.9 ? 'ক্ষয়িষ্ণু গিবাস' : age < 22.9 ? 'শেষ চতুর্থাংশ' : 'ক্ষয়িষ্ণু চাঁদ'
  return { age: age.toFixed(1), illum, name }
}

function daysUntil(dateStr) {
  const now = new Date(); now.setHours(0, 0, 0, 0)
  const ascii = String(dateStr).replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d))
  const d = new Date(`${ascii}T00:00:00`)
  return Math.max(0, Math.ceil((d - now) / 86400000))
}

export default function Home() {
  const navigate = useNavigate()
  const { add, count } = useCart()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('সব')
  const [popIdx, setPopIdx] = useState(0)
  const [storyIdx, setStoryIdx] = useState(0)
  const [added, setAdded] = useState('')
  const moon = useMemo(() => moonInfo(), [])
  const nextHoliday = useMemo(() => {
    const now = new Date()
    return HOLIDAYS.map((h) => ({ ...h, left: daysUntil(h.date) })).filter((h) => h.left >= 0).sort((a, b) => a.left - b.left)[0] || HOLIDAYS[0]
  }, [])
  const nextEvent = EVENTS[0]
  const eventLeft = daysUntil(nextEvent.date)

  const filtered = filter === 'সব' ? POPULAR : POPULAR.filter((p) => p.filter === filter)
  const pop = filtered[Math.min(popIdx, filtered.length - 1)] || POPULAR[0]
  const story = STORIES[storyIdx]

  const doSearch = (e) => {
    e.preventDefault()
    const q = query.trim()
    if (!q) return
    const hit = [...DESTINATIONS.map((d) => ({ link: `/bangladesh/${d.slug}`, t: d.title })), ...FOREIGN.map((d) => ({ link: `/bidesh/${d.slug}`, t: d.title }))].find((x) => x.t.includes(q))
    navigate(hit ? hit.link : '/bangladesh')
  }

  return (
    <div>
      {/* 4. Hero */}
      <section className="relative overflow-hidden bg-teal-dark text-cream">
        <img src={HERO_IMG} alt="পাহাড়ের পাশে লেকের ধারে ভ্রমণকারী" className="absolute inset-0 h-full w-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-teal-dark/90 via-teal-dark/30 to-teal-dark/40" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1300px] px-4 pt-14 pb-10 sm:pt-20 md:pt-24 3xl:max-w-[1560px]">
          <div className="pointer-events-none absolute top-4 right-4 hidden items-center gap-2 rounded-full border border-white/40 px-3 py-1 text-xs font-bold sm:flex" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-crimson" /> REC
          </div>
          <div className="pointer-events-none absolute inset-4 hidden rounded-3xl border-2 border-white/25 md:block" aria-hidden="true">
            <span className="absolute top-0 left-0 h-8 w-8 border-t-4 border-l-4 border-white/70" />
            <span className="absolute top-0 right-0 h-8 w-8 border-t-4 border-r-4 border-white/70" />
            <span className="absolute bottom-0 left-0 h-8 w-8 border-b-4 border-l-4 border-white/70" />
            <span className="absolute right-0 bottom-0 h-8 w-8 border-r-4 border-b-4 border-white/70" />
          </div>
          <Eyebrow>ঘুরুন - দেখুন - জানুন</Eyebrow>
          <h1 className="mt-3 max-w-3xl text-[2.4rem] leading-[1.15] font-bold xs:text-5xl ml:text-[2.9rem] md:text-6xl">
            বাজেটে ঘুরি সারা <span className="text-crimson"><span className="brush-underline text-white">বিশ্ব</span></span>
          </h1>
          <p className="mt-4 max-w-xl text-base text-cream/90 md:text-lg">বাংলাদেশ আর বিদেশের ভ্রমণ গাইড, কাহিনী আর দরকারি টুলস — সব এক জায়গায়, সহজ বাংলায়।</p>

          <form onSubmit={doSearch} className="ticket mt-8 max-w-xl p-5 text-ink">
            <label htmlFor="hero-search" className="text-sm font-bold text-teal-deep">গন্তব্য খুঁজুন</label>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              <input id="hero-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="যেমন: কক্সবাজার, সাজেক, দার্জিলিং…" className="w-full flex-1 rounded-full border border-teal-deep/20 px-4 py-3 outline-none focus:border-crimson" />
              <button type="submit" className="rounded-full bg-crimson px-6 py-3 font-bold text-white hover:bg-[#b81f1f]">খুঁজুন</button>
            </div>
            <div className="ticket-dash mt-4 pt-3 text-sm text-muted">জনপ্রিয়: কক্সবাজার · সাজেক · সুন্দরবন · দার্জিলিং</div>
          </form>
          <p className="mt-6 flex items-center gap-2 text-sm text-cream/80"><span className="inline-block h-6 w-px bg-cream/50" aria-hidden="true" /> নিচে নামুন</p>
        </div>
      </section>

      {/* 5. বর্তমানে জনপ্রিয় */}
      <section className="mx-auto max-w-[1300px] px-4 py-12 md:py-16 3xl:max-w-[1560px]">
        <SectionHead eyebrow="বর্তমানে জনপ্রিয়" title="এখন সবাই যা ঘুরছে" sub="অঞ্চল বেছে নিন — তালিকাটা সেই অনুযায়ী বদলে যাবে।" />
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2" role="group" aria-label="অঞ্চল ফিল্টার">
          {['সব', 'কক্সবাজার', 'পঞ্চগড়', 'ঢাকা', 'সিলেট'].map((f) => (
            <Pill key={f} active={filter === f} onClick={() => { setFilter(f); setPopIdx(0) }}>{f}</Pill>
          ))}
        </div>
        <article className="mt-5 overflow-hidden rounded-[28px] bg-white shadow-lg">
          <div className="relative">
            <img src={pop.img} alt={pop.title} className="h-64 w-full object-cover sm:h-80 md:h-96" />
            <span className="absolute top-4 left-4 rounded-full bg-crimson px-3 py-1 text-sm font-bold text-white">{pop.area}</span>
            <span className="outline-num absolute right-4 bottom-2 text-6xl md:text-7xl" aria-hidden="true">{pop.no}</span>
          </div>
          <div className="p-5 md:p-7">
            <div className="flex items-center justify-between text-sm font-bold text-muted">
              <span>{bnNum(Math.min(popIdx, filtered.length - 1) + 1)} / {bnNum(filtered.length)}</span>
              <span>{pop.area}</span>
            </div>
            <h3 className="mt-2 text-2xl font-bold text-teal-deep">{pop.title}</h3>
            <p className="mt-2 text-muted">{pop.excerpt}</p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Btn to={pop.link} variant="mustard">বিস্তারিত {I.arrow('w-4 h-4')}</Btn>
              <button type="button" onClick={() => setPopIdx((i) => (i + 1) % filtered.length)} className="rounded-full border-2 border-teal-deep px-5 py-2.5 text-sm font-bold text-teal-deep">পরেরটি</button>
            </div>
            <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-cream-dark" aria-hidden="true">
              <div className="h-full rounded-full bg-crimson transition-all" style={{ width: `${((Math.min(popIdx, filtered.length - 1) + 1) / filtered.length) * 100}%` }} />
            </div>
          </div>
        </article>
        <div className="no-scrollbar mt-4 flex gap-3 overflow-x-auto pb-1">
          {filtered.map((p, i) => (
            <button key={p.title} type="button" onClick={() => setPopIdx(i)} className={`flex w-64 shrink-0 items-center gap-3 rounded-2xl border p-2 text-left ${i === Math.min(popIdx, filtered.length - 1) ? 'border-crimson bg-white' : 'border-transparent bg-white/70'}`}>
              <img src={p.img} alt="" className="h-14 w-14 rounded-xl object-cover" />
              <span><span className="block text-sm font-bold text-teal-deep">{p.title}</span><span className="text-xs text-muted">{p.area}</span></span>
            </button>
          ))}
        </div>
      </section>

      {/* 6. ফিচার্ড গন্তব্য (বিদেশ) */}
      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-[1300px] px-4 3xl:max-w-[1560px]">
          <SectionHead eyebrow="ফিচার্ড গন্তব্য" title="বিদেশে ঘুরে আসুন" sub="পাসপোর্ট-ভিসা যাচাই করে পরিকল্পনা করুন — বাজেট ধারণা প্রতিটা গাইডে আছে।" />
          <div className="grid gap-5 sm:grid-cols-2 xl:gap-6">
            {FOREIGN.map((d, i) => (
              <article key={d.slug} className="group overflow-hidden rounded-[28px] bg-teal-deep text-cream shadow-lg">
                <div className="relative">
                  <img src={d.img} alt={d.title} className="h-60 w-full object-cover transition group-hover:scale-105 md:h-72" />
                  <span className="outline-num-light absolute top-3 left-4 text-6xl" aria-hidden="true">{bnNum(i + 1).padStart(2, '০')}</span>
                  <span className="absolute right-4 bottom-4 rounded-full bg-crimson px-3 py-1 text-sm font-bold text-white">{d.area}</span>
                </div>
                <div className="p-5 md:p-6">
                  <h3 className="text-2xl font-bold">{d.title}</h3>
                  <p className="mt-2 text-cream/85">{d.excerpt}</p>
                  <Btn to={`/bidesh/${d.slug}`} variant="mustard" className="mt-4">বিস্তারিত {I.arrow('w-4 h-4')}</Btn>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. যাত্রার আগে জানুন */}
      <section className="mx-auto max-w-[1300px] px-4 py-12 md:py-16 3xl:max-w-[1560px]">
        <SectionHead eyebrow="তথ্যভান্ডার" title="যাত্রার আগে জানুন" sub="প্যাক করার আগে দরকারি গাইড আর টিপস।" />
        <div className="grid gap-5 lg:grid-cols-2">
          <article className="overflow-hidden rounded-[28px] bg-white shadow-lg">
            <div className="relative">
              <img src={GUIDES[0].img} alt={GUIDES[0].title} className="h-56 w-full object-cover md:h-64" />
              <span className="absolute top-4 left-4 flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-teal-deep">{I.clock()} {GUIDES[0].readTime}</span>
            </div>
            <div className="p-5 md:p-6">
              <h3 className="text-2xl font-bold text-teal-deep">{GUIDES[0].title}</h3>
              <p className="mt-2 text-muted">{GUIDES[0].excerpt}</p>
              <Btn to={`/tothyovandar/${GUIDES[0].slug}`} variant="red" className="mt-4">গাইড পড়ুন {I.arrow('w-4 h-4')}</Btn>
            </div>
          </article>
          <ul className="space-y-3">
            {GUIDES.map((g) => (
              <li key={g.slug}>
                <Link to={`/tothyovandar/${g.slug}`} className="flex items-center justify-between gap-3 rounded-3xl bg-white p-4 shadow-sm hover:shadow-md">
                  <span className="flex items-center gap-3">
                    <img src={g.img} alt="" className="h-16 w-16 rounded-2xl object-cover" />
                    <span><span className="block font-bold text-teal-deep">{g.title}</span><span className="flex items-center gap-1 text-sm text-muted">{I.clock()} {g.readTime}</span></span>
                  </span>
                  <span className="text-crimson">{I.chevron()}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link to="/tothyovandar" className="block rounded-3xl bg-teal-deep p-5 text-center font-bold text-cream hover:bg-teal-dark">সব গাইড দেখুন</Link>
            </li>
          </ul>
        </div>
      </section>

      {/* 8. ভ্রমণ টুলবক্স */}
      <section className="graph-paper py-12 md:py-16">
        <div className="mx-auto max-w-[1300px] px-4 3xl:max-w-[1560px]">
          <SectionHead eyebrow="ভ্রমণ টুলবক্স" title="পথের সব সরঞ্জাম, এক ব্যাগে" sub="সময়সূচী, ছুটি, চাঁদ, মুদ্রা আর জরুরি নম্বর — বেরোনোর আগে যা যা লাগে।" />
          <div className="grid gap-5 md:grid-cols-3">
            <Link to="/toolbox/phone-directory" className="rounded-[28px] bg-teal-deep p-6 text-cream shadow-lg hover:bg-teal-dark">
              <span className="text-mustard">{I.phone('w-8 h-8')}</span>
              <h3 className="mt-3 text-xl font-bold">ফোন ডিরেক্টরি</h3>
              <p className="mt-1 text-sm text-cream/85">জরুরি নম্বর এক জায়গায় — ৯৯৯সহ পরিচিত সরকারি নম্বর।</p>
            </Link>
            <Link to="/toolbox/moon-phase" className="rounded-[28px] bg-teal-deep p-6 text-cream shadow-lg hover:bg-teal-dark">
              <span className="text-mustard">{I.moon('w-8 h-8')}</span>
              <h3 className="mt-3 text-xl font-bold">চাঁদের অবস্থান</h3>
              <p className="mt-1 text-sm text-cream/85">আজ: {moon.name} · আলো {bnNum(moon.illum)}% <span className="text-cream/60">(আনুমানিক)</span></p>
            </Link>
            <Link to="/bangladesh" className="rounded-[28px] bg-teal-deep p-6 text-cream shadow-lg hover:bg-teal-dark">
              <span className="text-mustard">{I.map('w-8 h-8')}</span>
              <h3 className="mt-3 text-xl font-bold">আশেপাশে কী আছে?</h3>
              <p className="mt-1 text-sm text-cream/85">গন্তব্যের তালিকা থেকে কাছের জায়গা বেছে নিন — কক্সবাজার, সাজেক, সিলেট।</p>
            </Link>
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Link to="/tothyovandar/train-ticket-guide" className="rounded-[28px] border border-teal-deep/15 bg-white p-6 shadow-sm hover:shadow-md">
              <span className="text-crimson">{I.train('w-7 h-7')}</span>
              <h3 className="mt-2 text-lg font-bold text-teal-deep">ট্রেন / লঞ্চ / বাস সময়সূচী</h3>
              <p className="mt-1 text-sm text-muted">সাধারণ নির্দেশনা আর নমুনা সময়সূচী — ভ্রমণের আগে যাচাই করুন।</p>
            </Link>
            <Link to="/toolbox/holiday-list" className="rounded-[28px] border border-teal-deep/15 bg-white p-6 shadow-sm hover:shadow-md">
              <span className="text-crimson">{I.cal('w-7 h-7')}</span>
              <h3 className="mt-2 text-lg font-bold text-teal-deep">ছুটির তালিকা</h3>
              <p className="mt-1 text-sm text-muted">পরের ছুটি: {nextHoliday.name} — আর {bnNum(nextHoliday.left)} দিন বাকি <span className="text-muted">(আনুমানিক)</span></p>
            </Link>
            <Link to="/toolbox/currency-converter" className="rounded-[28px] border border-teal-deep/15 bg-white p-6 shadow-sm hover:shadow-md">
              <span className="text-crimson">{I.globe('w-7 h-7')}</span>
              <h3 className="mt-2 text-lg font-bold text-teal-deep">কারেন্সি কনভার্টার</h3>
              <p className="mt-1 text-sm text-muted">টাকা থেকে ডলার, রুপি, ইউরো — আনুমানিক হার। ব্যাংক রেট যাচাই করুন।</p>
            </Link>
          </div>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-teal-deep shadow-sm">{I.pin()} ঢাকা, বাংলাদেশ · ২৩.৮১° উত্তর, ৯০.৪১° পূর্ব</p>
        </div>
      </section>

      {/* 9. ট্রেইল শপ */}
      <section className="mx-auto max-w-[1300px] px-4 py-12 md:py-16 3xl:max-w-[1560px]">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <SectionHead eyebrow="ট্রেইল শপ" title="পথে নেওয়ার গিয়ার" sub="টি-শার্ট আর জার্সি — ভ্রমণ, ক্যাম্পিং আর অভিযানের জন্য। দাম নমুনা মূল্য।" />
          <Btn to="/shop" variant="dark" className="mb-6 md:mb-8">সব গিয়ার দেখুন</Btn>
        </div>
        {added && <p className="mb-4 rounded-2xl bg-teal-deep px-4 py-3 text-sm font-bold text-cream" role="status">{added} কার্টে যোগ হয়েছে। (কার্ট শুধু এই পাতায় মনে থাকে — কোনো অর্ডার হয়নি।)</p>}
        <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <article key={p.name} className="w-64 shrink-0 overflow-hidden rounded-[24px] bg-white shadow-md sm:w-auto">
              <div className="relative">
                <img src={p.img} alt={p.name} className="h-44 w-full object-cover" loading="lazy" />
                <span className="absolute top-3 left-3 rounded-full bg-mustard px-3 py-1 text-xs font-bold text-ink">{p.tag}</span>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-teal-deep">{p.name}</h3>
                <p className="mt-1 text-sm text-muted">নমুনা মূল্য</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xl font-bold text-crimson">{p.price}</span>
                  <button type="button" onClick={() => { add(p.name); setAdded(p.name) }} className="inline-flex items-center gap-1 rounded-full bg-teal-deep px-4 py-2 text-sm font-bold text-cream hover:bg-teal-dark">{I.cart('w-4 h-4')} কিনুন</button>
                </div>
              </div>
            </article>
          ))}
        </div>
        {count > 0 && <p className="mt-3 text-sm font-bold text-teal-deep">কার্টে {bnNum(count)}টি জিনিস আছে — এটি শুধু নমুনা কার্ট, চেকআউট নেই।</p>}
      </section>

      {/* 10. একটা ভ্রমণ কাহিনী */}
      <section className="relative overflow-hidden bg-teal-dark py-12 text-cream md:py-16">
        <img src={story.img} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1300px] px-4 3xl:max-w-[1560px]">
          <Eyebrow>একটা ভ্রমণ কাহিনী</Eyebrow>
          <div className="mt-4 flex items-start gap-4 md:gap-8">
            <span className="outline-num-light hidden text-8xl leading-none sm:block" aria-hidden="true">{bnNum(storyIdx + 1)}</span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-mustard">{story.area} · {story.author} · {story.readTime}</p>
              <h2 className="mt-2 text-3xl font-bold md:text-4xl">{story.title}</h2>
              <p className="mt-3 max-w-2xl text-cream/90">{story.excerpt}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Btn to={`/vromon-kahini/${story.slug}`} variant="mustard">পুরো কাহিনী পড়ুন</Btn>
                <button type="button" onClick={() => setStoryIdx((storyIdx - 1 + STORIES.length) % STORIES.length)} className="rounded-full border-2 border-cream/60 px-5 py-2.5 text-sm font-bold hover:bg-white/10">আগেরটি</button>
                <button type="button" onClick={() => setStoryIdx((storyIdx + 1) % STORIES.length)} className="rounded-full border-2 border-cream/60 px-5 py-2.5 text-sm font-bold hover:bg-white/10">পরেরটি</button>
                <span className="text-sm font-bold">{bnNum(storyIdx + 1)} / {bnNum(STORIES.length)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. আসন্ন ইভেন্ট */}
      <section className="mx-auto max-w-[1300px] px-4 py-12 md:py-16 3xl:max-w-[1560px]">
        <SectionHead eyebrow="আসন্ন ইভেন্ট" title="পরের অভিযান" sub="তারিখ আনুমানিক — যাওয়ার আগে বিস্তারিত যাচাই করে নিন।" />
        <div className="grid gap-4 sm:grid-cols-2">
          {EVENTS.map((e) => (
            <article key={e.title} className="rounded-[24px] bg-white p-5 shadow-md">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-crimson/10 px-3 py-1 text-sm font-bold text-crimson">আর {bnNum(daysUntil(e.date))} দিন</span>
                <span className="text-sm text-muted">{e.place}</span>
              </div>
              <h3 className="mt-3 text-xl font-bold text-teal-deep">{e.title}</h3>
              <p className="mt-1 text-muted">{e.range}</p>
              <p className="mt-2 text-xs text-muted">{e.note}</p>
            </article>
          ))}
        </div>
        <p className="mt-4 rounded-2xl bg-mustard/20 px-4 py-3 text-sm font-bold text-teal-deep">পরের ইভেন্ট: {nextEvent.title} — আর {bnNum(eventLeft)} দিন বাকি।</p>
      </section>

      {/* 12. মানচিত্র CTA */}
      <section className="mx-auto max-w-[1300px] px-4 pb-12 md:pb-16 3xl:max-w-[1560px]">
        <div className="overflow-hidden rounded-[28px] bg-teal-deep p-8 text-center text-cream shadow-lg md:p-12">
          <h2 className="text-3xl font-bold md:text-4xl">মানচিত্র খুলুন, পথে নামুন</h2>
          <p className="mx-auto mt-3 max-w-xl text-cream/85">গন্তব্য, থাকার জায়গা আর কাহিনী ঘুরে দেখে নিজের রুট বানান।</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Btn to="/bangladesh" variant="mustard">গন্তব্য দেখুন {I.arrow('w-4 h-4')}</Btn>
            <Btn to="/toolbox" variant="white">ট্রাভেল ম্যাপ</Btn>
          </div>
        </div>
      </section>

      {/* 13. About */}
      <section className="mx-auto max-w-[1300px] px-4 pb-14 md:pb-20 3xl:max-w-[1560px]">
        <div className="grid items-center gap-6 md:grid-cols-[auto_1fr]">
          <div className="relative mx-auto flex h-44 w-44 items-center justify-center rounded-full border-4 border-dashed border-crimson/60 bg-white" aria-hidden="true">
            <span className="text-teal-deep">{I.compass('w-20 h-20')}</span>
            <span className="absolute -top-1 -right-1 rounded-full bg-crimson px-3 py-1 text-xs font-bold text-white rotate-6">EST. ২০২৬</span>
          </div>
          <div>
            <Eyebrow>আমাদের সম্পর্কে</Eyebrow>
            <h2 className="mt-2 text-3xl font-bold text-teal-deep">আপনার বিশ্বস্ত ভ্রমণসঙ্গী</h2>
            <p className="mt-3 max-w-2xl text-muted">BudgetPlan বানানো হয়েছে একটাই কারণে — ভ্রমণের তথ্য যেন সহজ বাংলায়, বাজেটসহ, এক জায়গায় পাওয়া যায়। আমরা নিজেরা ঘুরে, পড়ে আর যাচাই করে গাইড লিখি; কোনো তথ্য নিশ্চিত না হলে সেটা আনুমানিক বলে দিই।</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Btn to="/contact" variant="red">ভ্রমণ কাহিনী পাঠান {I.send('w-4 h-4')}</Btn>
              <Btn to="/about" variant="outline">আরও জানুন</Btn>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
