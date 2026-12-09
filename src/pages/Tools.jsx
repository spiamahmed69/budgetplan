import { useMemo, useState } from 'react'
import { EMERGENCY_PHONES, HOLIDAYS } from '../data/site.js'
import { Btn, I, SectionHead, bnNum } from '../components/ui.jsx'
import { moonInfo } from './Home.jsx'

function Page({ eyebrow, title, sub, children }) {
  return (
    <div className="mx-auto max-w-[1300px] px-4 py-10 md:py-14 3xl:max-w-[1560px]">
      <SectionHead eyebrow={eyebrow} title={title} sub={sub} />
      {children}
    </div>
  )
}

const RATES = [
  { code: 'USD', name: 'মার্কিন ডলার', rate: 122 },
  { code: 'INR', name: 'ভারতীয় রুপি', rate: 1.38 },
  { code: 'EUR', name: 'ইউরো', rate: 140 },
  { code: 'GBP', name: 'ব্রিটিশ পাউন্ড', rate: 164 },
  { code: 'SAR', name: 'সৌদি রিয়াল', rate: 32.5 },
  { code: 'MYR', name: 'মালয়েশিয়ান রিংগিত', rate: 27 },
]

export function CurrencyPage() {
  const [amount, setAmount] = useState('1000')
  const [cur, setCur] = useState('USD')
  const rate = RATES.find((r) => r.code === cur)
  const result = (parseFloat(amount) || 0) / rate.rate
  return (
    <Page eyebrow="ভ্রমণ টুলবক্স" title="কারেন্সি কনভার্টার" sub="টাকা থেকে বিদেশি মুদ্রায় আনুমানিক হিসাব।">
      <div className="max-w-xl rounded-[28px] bg-white p-6 shadow-lg">
        <label className="block text-sm font-bold text-teal-deep" htmlFor="amt">টাকার পরিমাণ (৳)</label>
        <input id="amt" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} className="mt-2 w-full rounded-2xl border border-teal-deep/20 px-4 py-3 outline-none focus:border-crimson" />
        <label className="mt-4 block text-sm font-bold text-teal-deep" htmlFor="cur">মুদ্রা</label>
        <select id="cur" value={cur} onChange={(e) => setCur(e.target.value)} className="mt-2 w-full rounded-2xl border border-teal-deep/20 bg-white px-4 py-3 outline-none focus:border-crimson">
          {RATES.map((r) => <option key={r.code} value={r.code}>{r.name} ({r.code})</option>)}
        </select>
        <p className="mt-5 rounded-2xl bg-cream p-4 text-center text-2xl font-bold text-teal-deep">
          {bnNum(result.toFixed(2))} {cur}
        </p>
        <p className="mt-3 text-sm text-muted">আনুমানিক হার: ১ {cur} = ৳{bnNum(rate.rate)} (আনুমানিক)। আসল লেনদেনের আগে ব্যাংক রেট যাচাই করুন।</p>
      </div>
      <div className="mt-5 max-w-xl overflow-hidden rounded-[24px] bg-white shadow-md">
        <table className="w-full text-sm">
          <thead><tr className="bg-teal-deep text-left text-cream"><th className="px-4 py-3">মুদ্রা</th><th className="px-4 py-3">আনুমানিক হার (৳)</th></tr></thead>
          <tbody>{RATES.map((r) => <tr key={r.code} className="border-t border-teal-deep/10"><td className="px-4 py-3 font-bold text-teal-deep">{r.name} ({r.code})</td><td className="px-4 py-3">{bnNum(r.rate)}</td></tr>)}</tbody>
        </table>
      </div>
    </Page>
  )
}

export function MoonPage() {
  const [dateStr, setDateStr] = useState(() => new Date().toISOString().slice(0, 10))
  const info = useMemo(() => moonInfo(new Date(`${dateStr}T12:00:00`)), [dateStr])
  return (
    <Page eyebrow="ভ্রমণ টুলবক্স" title="চাঁদের অবস্থান" sub="ক্যাম্পিং আর রাতের ভ্রমণের আগে চাঁদের অবস্থা দেখে নিন।">
      <div className="max-w-xl rounded-[28px] bg-teal-deep p-6 text-cream shadow-lg md:p-8">
        <label className="block text-sm font-bold text-mustard" htmlFor="moondate">তারিখ বেছে নিন</label>
        <input id="moondate" type="date" value={dateStr} onChange={(e) => setDateStr(e.target.value)} className="mt-2 w-full rounded-2xl border border-white/30 bg-white/10 px-4 py-3 text-cream outline-none [color-scheme:dark]" />
        <div className="mt-6 flex items-center gap-4">
          <span className="text-mustard">{I.moon('w-14 h-14')}</span>
          <div>
            <p className="text-2xl font-bold">{info.name}</p>
            <p className="text-cream/85">আলো: {bnNum(info.illum)}% · চাঁদের বয়স: {bnNum(info.age)} দিন</p>
          </div>
        </div>
        <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/20" aria-hidden="true"><div className="h-full rounded-full bg-mustard" style={{ width: `${info.illum}%` }} /></div>
        <p className="mt-4 text-sm text-cream/80">এই হিসাব আনুমানিক — জ্যোতির্বিদ্যার গণনার ভিত্তিতে, সঠিক সময়ের জন্য নির্ভরযোগ্য উৎস দেখুন।</p>
      </div>
    </Page>
  )
}

export function HolidayPage() {
  const today = new Date(); today.setHours(0, 0, 0, 0)
  const withLeft = HOLIDAYS.map((h) => ({ ...h, left: Math.ceil((new Date(`${h.date}T00:00:00`) - today) / 86400000) })).sort((a, b) => a.left - b.left)
  const next = withLeft.find((h) => h.left >= 0)
  return (
    <Page eyebrow="ভ্রমণ টুলবক্স" title="ছুটির তালিকা" sub="২০২৬–২০২৭ সালের সরকারি ছুটির আনুমানিক তালিকা।">
      {next && <p className="mb-5 rounded-2xl bg-crimson px-4 py-3 font-bold text-white">পরের ছুটি: {next.name} — আর {bnNum(next.left)} দিন বাকি।</p>}
      <div className="max-w-2xl space-y-3">
        {withLeft.map((h) => (
          <div key={h.name} className="flex items-center justify-between gap-3 rounded-[20px] bg-white p-4 shadow-sm">
            <span className="font-bold text-teal-deep">{h.name}</span>
            <span className="shrink-0 rounded-full bg-cream px-3 py-1 text-sm font-bold text-teal-deep">{new Date(`${h.date}T00:00:00`).toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
          </div>
        ))}
      </div>
      <p className="mt-5 max-w-2xl rounded-2xl bg-mustard/20 px-4 py-3 text-sm font-bold text-teal-deep">তালিকাটি আনুমানিক — চাঁদ দেখা ও সরকারি ঘোষণার ওপর নির্ভর করে তারিখ বদলাতে পারে। ভ্রমণের আগে সরকারি ঘোষণা যাচাই করুন।</p>
    </Page>
  )
}

export function PhonePage() {
  return (
    <Page eyebrow="ভ্রমণ টুলবক্স" title="ফোন ডিরেক্টরি" sub="জরুরি সময়ে কাজে আসা পরিচিত সরকারি নম্বর।">
      <div className="grid max-w-3xl gap-3 sm:grid-cols-2">
        {EMERGENCY_PHONES.map((p) => (
          <a key={p.name + p.num} href={`tel:${p.num.replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d))}`} className="rounded-[20px] bg-white p-5 shadow-md hover:shadow-lg">
            <span className="flex items-center justify-between"><span className="font-bold text-teal-deep">{p.name}</span><span className="text-2xl font-bold text-crimson">{p.num}</span></span>
            <span className="mt-1 block text-sm text-muted">{p.note}</span>
          </a>
        ))}
      </div>
      <p className="mt-5 max-w-3xl rounded-2xl bg-white p-4 text-sm text-muted shadow-sm">জরুরি অবস্থায় প্রথমে ৯৯৯-এ ফোন করুন। এই তালিকায় শুধু পরিচিত সরকারি নম্বর রাখা হয়েছে; কোনো হোটেল বা ব্যক্তিগত নম্বর এখানে নেই।</p>
    </Page>
  )
}

export { Btn }
