import { Link } from 'react-router-dom'
import { DESTINATIONS, EMERGENCY_PHONES, EVENTS, FAQS, FOREIGN, GUIDES, PRODUCTS, STORIES } from '../data/site.js'
import { useCart } from '../components/Layout.jsx'
import { Btn, I, SectionHead, bnNum } from '../components/ui.jsx'
import { useState } from 'react'

function CardGrid({ items, base }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((d) => (
        <article key={d.slug || d.title} className="overflow-hidden rounded-[24px] bg-white shadow-md">
          <Link to={base ? `${base}/${d.slug}` : '#'}>
            <img src={d.img} alt={d.title} className="h-48 w-full object-cover" loading="lazy" />
          </Link>
          <div className="p-5">
            <p className="text-sm font-bold text-crimson">{d.area || d.readTime}</p>
            <h3 className="mt-1 text-xl font-bold text-teal-deep">{d.title}</h3>
            <p className="mt-2 text-sm text-muted">{d.excerpt}</p>
            {base && <Btn to={`${base}/${d.slug}`} variant="mustard" className="mt-4">বিস্তারিত</Btn>}
          </div>
        </article>
      ))}
    </div>
  )
}

function Page({ eyebrow, title, sub, children }) {
  return (
    <div className="mx-auto max-w-[1300px] px-4 py-10 md:py-14 3xl:max-w-[1560px]">
      <SectionHead eyebrow={eyebrow} title={title} sub={sub} />
      {children}
    </div>
  )
}

export function BangladeshPage() {
  return (
    <Page eyebrow="বাংলাদেশ" title="বাংলাদেশ ভ্রমণ গাইড" sub="সমুদ্র, পাহাড়, বন আর চা-বাগান — দেশের ভেতরেই ঘোরার জায়গার অভাব নেই।">
      <CardGrid items={DESTINATIONS} base="/bangladesh" />
    </Page>
  )
}

export function BideshPage() {
  return (
    <Page eyebrow="বিদেশ" title="বিদেশ ভ্রমণ গাইড" sub="পাসপোর্ট-ভিসা আর বাজেট ঠিক করে ধীরে ধীরে বিদেশ ঘুরুন।">
      <CardGrid items={FOREIGN} base="/bidesh" />
      <p className="mt-6 rounded-2xl bg-mustard/20 px-4 py-3 text-sm font-bold text-teal-deep">ভিসা ও ভ্রমণের নিয়ম বদলাতে পারে — যাওয়ার আগে অফিসিয়াল তথ্য যাচাই করে নিন।</p>
    </Page>
  )
}

export function KahiniPage() {
  return (
    <Page eyebrow="ভ্রমণ কাহিনী" title="ভ্রমণ কাহিনী" sub="পাঠকদের আসল ভ্রমণ অভিজ্ঞতার গল্প — পাহাড়, সমুদ্র আর ট্রেইলের গল্প।">
      <CardGrid items={STORIES} base="/vromon-kahini" />
    </Page>
  )
}

export function TothyovandarPage() {
  return (
    <Page eyebrow="তথ্যভান্ডার" title="যাত্রার আগে জানুন" sub="প্যাক করার আগে দরকারি গাইড আর টিপস।">
      <CardGrid items={GUIDES} base="/tothyovandar" />
    </Page>
  )
}

export function ToolboxPage() {
  const tools = [
    { to: '/toolbox/currency-converter', icon: 'globe', title: 'কারেন্সি কনভার্টার', desc: 'টাকা থেকে বিদেশি মুদ্রায় আনুমানিক হিসাব।' },
    { to: '/toolbox/moon-phase', icon: 'moon', title: 'চাঁদের অবস্থান', desc: 'আজকের চাঁদের আনুমানিক অবস্থা।' },
    { to: '/toolbox/holiday-list', icon: 'cal', title: 'ছুটির তালিকা', desc: '২০২৬–২০২৭ সালের ছুটির আনুমানিক তালিকা।' },
    { to: '/toolbox/phone-directory', icon: 'phone', title: 'ফোন ডিরেক্টরি', desc: 'জরুরি ফোন নম্বর এক জায়গায়।' },
    { to: '/tothyovandar/train-ticket-guide', icon: 'train', title: 'ট্রেনের টিকিট গাইড', desc: 'টিকিট কাটার সহজ নির্দেশনা।' },
    { to: '/bangladesh', icon: 'map', title: 'ট্রাভেল ম্যাপ', desc: 'গন্তব্যের তালিকা থেকে রুট বেছে নিন।' },
  ]
  return (
    <Page eyebrow="ভ্রমণ টুলবক্স" title="পথের সব সরঞ্জাম, এক ব্যাগে" sub="সময়সূচী, ছুটি, চাঁদ, মুদ্রা আর জরুরি নম্বর — বেরোনোর আগে যা যা লাগে।">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((t) => (
          <Link key={t.to} to={t.to} className="rounded-[24px] bg-teal-deep p-6 text-cream shadow-lg hover:bg-teal-dark">
            <span className="text-mustard">{I[t.icon]('w-8 h-8')}</span>
            <h3 className="mt-3 text-xl font-bold">{t.title}</h3>
            <p className="mt-1 text-sm text-cream/85">{t.desc}</p>
          </Link>
        ))}
      </div>
    </Page>
  )
}

export function ShopPage() {
  const { add, count } = useCart()
  const [added, setAdded] = useState('')
  return (
    <Page eyebrow="ট্রেইল শপ" title="পথে নেওয়ার গিয়ার" sub="ভ্রমণ, ক্যাম্পিং আর অভিযানের জন্য দরকারি জিনিস। সব দাম নমুনা মূল্য।">
      {added && <p className="mb-4 rounded-2xl bg-teal-deep px-4 py-3 text-sm font-bold text-cream" role="status">{added} কার্টে যোগ হয়েছে। এটি নমুনা কার্ট — কোনো অর্ডার বা পেমেন্ট হয় না।</p>}
      {count > 0 && <p className="mb-4 text-sm font-bold text-teal-deep">কার্টে {bnNum(count)}টি জিনিস আছে।</p>}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCTS.map((p) => (
          <article key={p.name} className="overflow-hidden rounded-[24px] bg-white shadow-md">
            <img src={p.img} alt={p.name} className="h-48 w-full object-cover" loading="lazy" />
            <div className="p-5">
              <span className="rounded-full bg-mustard px-3 py-1 text-xs font-bold text-ink">{p.tag}</span>
              <h3 className="mt-2 text-lg font-bold text-teal-deep">{p.name}</h3>
              <p className="text-sm text-muted">নমুনা মূল্য</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-xl font-bold text-crimson">{p.price}</span>
                <button type="button" onClick={() => { add(p.name); setAdded(p.name) }} className="inline-flex items-center gap-1 rounded-full bg-teal-deep px-4 py-2 text-sm font-bold text-cream">{I.cart('w-4 h-4')} কিনুন</button>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-6 rounded-2xl bg-white p-4 text-sm text-muted shadow-sm">দোকানটি এখন নমুনা হিসেবে সাজানো — আসল অর্ডার, ডেলিভারি বা পেমেন্টের ব্যবস্থা এখনো চালু হয়নি।</p>
    </Page>
  )
}

export function EventsPage() {
  return (
    <Page eyebrow="ইভেন্ট" title="আসন্ন ভ্রমণ ইভেন্ট" sub="BudgetPlan কমিউনিটির আসন্ন ভ্রমণ — তারিখ আনুমানিক, বিস্তারিত যাচাই করে নিন।">
      <div className="grid gap-4 sm:grid-cols-2">
        {EVENTS.map((e) => (
          <article key={e.title} className="rounded-[24px] bg-white p-5 shadow-md">
            <span className="rounded-full bg-crimson/10 px-3 py-1 text-sm font-bold text-crimson">{e.range}</span>
            <h3 className="mt-3 text-xl font-bold text-teal-deep">{e.title}</h3>
            <p className="mt-1 text-muted">{e.place}</p>
            <p className="mt-2 text-xs text-muted">{e.note}</p>
          </article>
        ))}
      </div>
    </Page>
  )
}

export function HotelPage() {
  return (
    <Page eyebrow="হোটেল" title="হোটেল খোঁজার গাইড" sub="বাজেট হোটেল বাছাইয়ের সহজ নিয়ম — থাকার আগে যা যা যাচাই করবেন।">
      <div className="grid gap-5 md:grid-cols-2">
        {[
          ['অবস্থান দেখুন', 'হোটেলটা গন্তব্যের কত কাছে, আর রাতে এলাকাটা কেমন — আগে থেকে জেনে নিন। আশেপাশে খাবারের দোকান আছে কি না দেখুন।'],
          ['দাম যাচাই করুন', 'একই ধরনের হোটেলের দাম কয়েক জায়গায় মিলিয়ে দেখুন। ছুটির দিনে দাম বাড়ে — আগে থেকে বুকিং করলে ভালো।'],
          ['পরিষ্কার-পরিচ্ছন্নতা', 'রুম, বাথরুম আর বিছানা পরিষ্কার কি না দেখে নিন। পানি আর বিদ্যুতের ব্যবস্থা ঠিক আছে কি না জিজ্ঞেস করুন।'],
          ['বাতিলের নিয়ম', 'বুকিং বাতিল করলে টাকা ফেরত পাবেন কি না, আগেই জেনে নিন। লিখিত নিয়ম থাকলে সেটা পড়ে নিন।'],
        ].map(([h, p]) => (
          <section key={h} className="rounded-[24px] bg-white p-6 shadow-md">
            <h2 className="text-xl font-bold text-teal-deep">{h}</h2>
            <p className="mt-2 leading-relaxed text-muted">{p}</p>
          </section>
        ))}
      </div>
      <p className="mt-6 rounded-2xl bg-mustard/20 px-4 py-3 text-sm font-bold text-teal-deep">এই পাতায় কোনো হোটেলের ফোন নম্বর বা বুকিং লিংক দেওয়া হয়নি — হোটেল বুকিংয়ের আগে নিজে যাচাই করে নিন।</p>
    </Page>
  )
}

export function FaqPage() {
  const [open, setOpen] = useState(0)
  return (
    <Page eyebrow="প্রশ্নোত্তর" title="বারবার জিজ্ঞাসা করা প্রশ্ন" sub="ভ্রমণ নিয়ে সাধারণ প্রশ্নের সহজ উত্তর।">
      <div className="space-y-3">
        {FAQS.map((f, i) => (
          <div key={f.q} className="overflow-hidden rounded-[24px] bg-white shadow-md">
            <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-3 p-5 text-left font-bold text-teal-deep">
              {f.q}<span className="shrink-0 text-crimson">{open === i ? '−' : '+'}</span>
            </button>
            {open === i && <p className="px-5 pb-5 leading-relaxed text-muted">{f.a}</p>}
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-[24px] bg-teal-deep p-6 text-cream">
        <h2 className="text-xl font-bold">জরুরি নম্বর</h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {EMERGENCY_PHONES.slice(0, 4).map((p) => (
            <li key={p.name} className="flex justify-between rounded-2xl bg-white/10 px-4 py-3"><span>{p.name}</span><span className="font-bold text-mustard">{p.num}</span></li>
          ))}
        </ul>
        <Btn to="/toolbox/phone-directory" variant="mustard" className="mt-4">সব নম্বর দেখুন</Btn>
      </div>
    </Page>
  )
}
