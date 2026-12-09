import { Link, useParams } from 'react-router-dom'
import { DESTINATIONS, FOREIGN, GUIDES, STORIES } from '../data/site.js'
import { Btn, Eyebrow, I, SectionHead } from '../components/ui.jsx'

function NotFoundBox({ text }) {
  return (
    <div className="mx-auto max-w-[1300px] px-4 py-16 text-center">
      <h1 className="text-3xl font-bold text-teal-deep">পাতাটি পাওয়া যায়নি</h1>
      <p className="mt-2 text-muted">{text || 'এই ঠিকানায় কোনো পাতা নেই।'}</p>
      <Btn to="/" variant="red" className="mt-5">হোমে ফিরুন</Btn>
    </div>
  )
}

function AtAGlance({ rows }) {
  return (
    <div className="rounded-[24px] bg-white p-5 shadow-md md:p-6">
      <h2 className="text-xl font-bold text-teal-deep">এক নজরে</h2>
      <dl className="mt-3 space-y-2">
        {rows.map(([k, v]) => (
          <div key={k} className="flex flex-col gap-0.5 border-b border-teal-deep/10 pb-2 last:border-0 sm:flex-row sm:justify-between sm:gap-4">
            <dt className="font-bold text-teal-deep">{k}</dt>
            <dd className="text-muted sm:text-right">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function DetailShell({ eyebrow, title, img, alt, readTime, area, children }) {
  return (
    <article className="mx-auto max-w-[1300px] px-4 py-8 md:py-12 3xl:max-w-[1560px]">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="mt-2 text-3xl font-bold text-teal-deep md:text-4xl">{title}</h1>
      <p className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted">
        {area && <span className="inline-flex items-center gap-1">{I.pin()} {area}</span>}
        {readTime && <span className="inline-flex items-center gap-1">{I.clock()} {readTime}</span>}
      </p>
      <img src={img} alt={alt || title} className="mt-5 h-64 w-full rounded-[28px] object-cover sm:h-80 md:h-96" />
      <div className="mt-6 space-y-6">{children}</div>
    </article>
  )
}

function Section({ title, children }) {
  return (
    <section className="rounded-[24px] bg-white p-5 shadow-md md:p-6">
      <h2 className="text-xl font-bold text-teal-deep">{title}</h2>
      <div className="mt-2 space-y-3 leading-relaxed text-muted">{children}</div>
    </section>
  )
}

export function DestinationPage({ kind }) {
  const { slug } = useParams()
  const list = kind === 'foreign' ? FOREIGN : DESTINATIONS
  const d = list.find((x) => x.slug === slug)
  if (!d) return <NotFoundBox />
  const others = list.filter((x) => x.slug !== slug)
  return (
    <DetailShell eyebrow={kind === 'foreign' ? 'বিদেশ ভ্রমণ গাইড' : 'বাংলাদেশ ভ্রমণ গাইড'} title={d.title} img={d.img} readTime={d.readTime} area={d.area}>
      <p className="text-lg leading-relaxed text-ink">{d.excerpt}</p>
      <AtAGlance rows={d.atAGlance} />
      <Section title={`${d.title} সম্পর্কে`}><p>{d.about}</p></Section>
      <Section title="কী দেখবেন"><ul className="list-disc space-y-1 pl-5">{d.see.map((s) => <li key={s}>{s}</li>)}</ul></Section>
      <Section title="কিভাবে যাবেন"><p>{d.how}</p></Section>
      <Section title="বাজেট ধারণা"><p>{d.budget}</p><p className="text-sm">সব দাম আনুমানিক — ভ্রমণের আগে ভাড়া ও দাম যাচাই করে নিন।</p></Section>
      <Section title="সতর্কতা"><p>{d.caution}</p></Section>
      <div>
        <h2 className="mb-3 text-xl font-bold text-teal-deep">আরও গন্তব্য</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {others.slice(0, 3).map((o) => (
            <Link key={o.slug} to={`/${kind === 'foreign' ? 'bidesh' : 'bangladesh'}/${o.slug}`} className="overflow-hidden rounded-[24px] bg-white shadow-md hover:shadow-lg">
              <img src={o.img} alt={o.title} className="h-40 w-full object-cover" loading="lazy" />
              <p className="p-4 font-bold text-teal-deep">{o.title}</p>
            </Link>
          ))}
        </div>
      </div>
    </DetailShell>
  )
}

export function GuidePage() {
  const { slug } = useParams()
  const g = GUIDES.find((x) => x.slug === slug)
  if (!g) return <NotFoundBox />
  return (
    <DetailShell eyebrow="তথ্যভান্ডার" title={g.title} img={g.img} readTime={g.readTime}>
      <p className="text-lg leading-relaxed text-ink">{g.excerpt}</p>
      {g.sections.map(([h, p]) => (
        <Section key={h} title={h}><p>{p}</p></Section>
      ))}
      <p className="rounded-2xl bg-mustard/20 px-4 py-3 text-sm font-bold text-teal-deep">তথ্য সাধারণ নির্দেশনা হিসেবে দেওয়া — ভ্রমণের আগে সংশ্লিষ্ট কর্তৃপক্ষের কাছ থেকে যাচাই করে নিন।</p>
      <Btn to="/tothyovandar" variant="dark">সব গাইড দেখুন</Btn>
    </DetailShell>
  )
}

export function StoryPage() {
  const { slug } = useParams()
  const s = STORIES.find((x) => x.slug === slug)
  if (!s) return <NotFoundBox />
  return (
    <DetailShell eyebrow="ভ্রমণ কাহিনী" title={s.title} img={s.img} readTime={s.readTime} area={s.area}>
      <p className="text-sm font-bold text-muted">লেখা: {s.author} · {s.readTime}</p>
      <p className="text-lg leading-relaxed text-ink">{s.excerpt}</p>
      {s.body.map((p, i) => (
        <section key={i} className="rounded-[24px] bg-white p-5 shadow-md md:p-6"><p className="leading-relaxed text-muted">{p}</p></section>
      ))}
      <div className="rounded-[24px] bg-teal-deep p-6 text-cream">
        <h2 className="text-xl font-bold">আপনারও কি এমন গল্প আছে?</h2>
        <p className="mt-1 text-cream/85">আপনার ভ্রমণ কাহিনী পাঠান — ভালো গল্প আমরা প্রকাশ করি।</p>
        <Btn to="/contact" variant="mustard" className="mt-4">ভ্রমণ কাহিনী পাঠান</Btn>
      </div>
      <Btn to="/vromon-kahini" variant="outline">সব কাহিনী দেখুন</Btn>
    </DetailShell>
  )
}

export { SectionHead }
