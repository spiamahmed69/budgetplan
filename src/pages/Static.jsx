import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Btn, I, SectionHead } from '../components/ui.jsx'

function Page({ eyebrow, title, sub, children }) {
  return (
    <div className="mx-auto max-w-[1300px] px-4 py-10 md:py-14 3xl:max-w-[1560px]">
      <SectionHead eyebrow={eyebrow} title={title} sub={sub} />
      {children}
    </div>
  )
}

export function AboutPage() {
  return (
    <Page eyebrow="আমাদের সম্পর্কে" title="আপনার বিশ্বস্ত ভ্রমণসঙ্গী" sub="BudgetPlan — বাজেটে ঘুরি সারা বিশ্ব।">
      <div className="max-w-3xl space-y-5">
        <section className="rounded-[24px] bg-white p-6 shadow-md">
          <h2 className="text-xl font-bold text-teal-deep">আমরা কী করি</h2>
          <p className="mt-2 leading-relaxed text-muted">BudgetPlan বাংলাদেশ ও বিদেশের ভ্রমণ গাইড, ভ্রমণ কাহিনী আর দরকারি টুলস এক জায়গায় সাজায় — সহজ বাংলায়, বাজেটসহ। আমাদের লক্ষ্য একটাই: ভ্রমণের পরিকল্পনা যেন সবার জন্য সহজ হয়।</p>
        </section>
        <section className="rounded-[24px] bg-white p-6 shadow-md">
          <h2 className="text-xl font-bold text-teal-deep">আমরা কীভাবে লিখি</h2>
          <p className="mt-2 leading-relaxed text-muted">আমরা নিজেরা ঘুরে, পড়ে আর যাচাই করে গাইড লিখি। কোনো তথ্য নিশ্চিত না হলে সেটা আনুমানিক বলে দিই — ভাড়া, তারিখ বা সময়ের ক্ষেত্রে সবসময় যাচাই করে নেওয়ার কথা লিখি। আমরা বানানো রিভিউ, রেটিং বা সংখ্যা দেখাই না।</p>
        </section>
        <section className="rounded-[24px] bg-teal-deep p-6 text-cream">
          <h2 className="text-xl font-bold">ভ্রমণ কাহিনী পাঠাতে চান?</h2>
          <p className="mt-2 text-cream/85">আপনার ভ্রমণের গল্প আমাদের পাঠান — ভালো গল্প ভ্রমণ কাহিনী পাতায় প্রকাশ করা হয়।</p>
          <Btn to="/contact" variant="mustard" className="mt-4">যোগাযোগ করুন</Btn>
        </section>
      </div>
    </Page>
  )
}

export function ContactPage() {
  const [sent, setSent] = useState(false)
  const [name, setName] = useState('')
  const [msg, setMsg] = useState('')
  return (
    <Page eyebrow="যোগাযোগ" title="আমাদের সঙ্গে যোগাযোগ করুন" sub="ভ্রমণ কাহিনী পাঠান বা মতামত জানান।">
      <div className="grid max-w-4xl gap-6 lg:grid-cols-2">
        <form className="rounded-[24px] bg-white p-6 shadow-md" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
          <label className="block text-sm font-bold text-teal-deep" htmlFor="c-name">আপনার নাম</label>
          <input id="c-name" required value={name} onChange={(e) => setName(e.target.value)} className="mt-2 w-full rounded-2xl border border-teal-deep/20 px-4 py-3 outline-none focus:border-crimson" placeholder="নাম লিখুন" />
          <label className="mt-4 block text-sm font-bold text-teal-deep" htmlFor="c-msg">বার্তা / ভ্রমণ কাহিনী</label>
          <textarea id="c-msg" required rows={5} value={msg} onChange={(e) => setMsg(e.target.value)} className="mt-2 w-full rounded-2xl border border-teal-deep/20 px-4 py-3 outline-none focus:border-crimson" placeholder="আপনার ভ্রমণের গল্প বা মতামত লিখুন…" />
          <button type="submit" className="mt-4 inline-flex items-center gap-2 rounded-full bg-crimson px-6 py-3 font-bold text-white hover:bg-[#b81f1f]">{I.send('w-4 h-4')} পাঠান</button>
          {sent && <p className="mt-3 rounded-2xl bg-teal-deep px-4 py-3 text-sm font-bold text-cream" role="status">ধন্যবাদ{name ? `, ${name}` : ''}! আপনার বার্তাটি এই ডেমো ফর্মে শুধু দেখানো হয়েছে — এটি কোথাও পাঠানো হয়নি, কারণ এখনো কোনো ব্যাকএন্ড যুক্ত হয়নি।</p>}
        </form>
        <div className="space-y-4">
          <section className="rounded-[24px] bg-white p-6 shadow-md">
            <h2 className="text-xl font-bold text-teal-deep">কী পাঠাবেন</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
              <li>আপনার ভ্রমণ কাহিনী — কোথায় গেলেন, কী দেখলেন</li>
              <li>কোনো গাইডে ভুল তথ্য থাকলে সংশোধন</li>
              <li>নতুন গন্তব্যের পরামর্শ</li>
            </ul>
          </section>
          <section className="rounded-[24px] bg-mustard/20 p-6">
            <h2 className="text-xl font-bold text-teal-deep">দ্রষ্টব্য</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">এই সাইটে এখনো ইমেইল বা ফোন নম্বর প্রকাশ করা হয়নি। ফর্মটি ডেমো হিসেবে কাজ করে — বার্তা কোথাও সংরক্ষণ করা হয় না।</p>
          </section>
        </div>
      </div>
    </Page>
  )
}

export function PrivacyPage() {
  return (
    <Page eyebrow="আইনি" title="প্রাইভেসি পলিসি" sub="সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬">
      <div className="max-w-3xl space-y-5">
        {[
          ['আমরা কী তথ্য সংগ্রহ করি', 'BudgetPlan এই মুহূর্তে কোনো অ্যাকাউন্ট, লগইন বা ব্যক্তিগত তথ্য সংগ্রহ করে না। সাইটটি পড়া আর টুল ব্যবহার করা যায় লগইন ছাড়াই।'],
          ['কুকি', 'সাইটটি ব্রাউজারে কোনো ট্র্যাকিং কুকি ব্যবহার করে না। ভবিষ্যতে কোনো সেবা যুক্ত হলে এই পাতা হালনাগাদ করা হবে।'],
          ['যোগাযোগ ফর্ম', 'যোগাযোগ ফর্মটি বর্তমানে ডেমো — বার্তা কোথাও পাঠানো বা সংরক্ষণ করা হয় না।'],
          ['তৃতীয় পক্ষের ছবি', 'সাইটের ছবিগুলো Unsplash থেকে নেওয়া। ছবি দেখার সময় আপনার ব্রাউজার Unsplash-এর সার্ভারের সঙ্গে যুক্ত হতে পারে।'],
          ['পরিবর্তন', 'এই নীতিতে কোনো পরিবর্তন এলে এই পাতায় জানানো হবে।'],
        ].map(([h, p]) => (
          <section key={h} className="rounded-[24px] bg-white p-6 shadow-md">
            <h2 className="text-xl font-bold text-teal-deep">{h}</h2>
            <p className="mt-2 leading-relaxed text-muted">{p}</p>
          </section>
        ))}
      </div>
    </Page>
  )
}

export function LoginPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-deep text-cream">{I.user('w-8 h-8')}</span>
      <h1 className="mt-4 text-3xl font-bold text-teal-deep">লগইন শীঘ্রই আসছে</h1>
      <p className="mt-2 text-muted">BudgetPlan-এ লগইন সুবিধা এখনো তৈরি হচ্ছে। আপাতত সব গাইড, কাহিনী আর টুল লগইন ছাড়াই ব্যবহার করা যায়।</p>
      <Btn to="/" variant="red" className="mt-6">হোমে ফিরুন</Btn>
    </div>
  )
}

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <p className="outline-num text-8xl" aria-hidden="true">৪০৪</p>
      <h1 className="mt-2 text-3xl font-bold text-teal-deep">পাতাটি পাওয়া যায়নি</h1>
      <p className="mt-2 text-muted">এই ঠিকানায় কোনো পাতা নেই — ঠিকানাটা ঠিক আছে কি না দেখে নিন।</p>
      <Btn to="/" variant="red" className="mt-6">হোমে ফিরুন</Btn>
    </div>
  )
}

export { Link }
