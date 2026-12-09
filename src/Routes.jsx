import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import { BangladeshPage, BideshPage, EventsPage, FaqPage, HotelPage, KahiniPage, ShopPage, ToolboxPage, TothyovandarPage } from './pages/Lists.jsx'
import { DestinationPage, GuidePage, StoryPage } from './pages/Detail.jsx'
import { CurrencyPage, HolidayPage, MoonPage, PhonePage } from './pages/Tools.jsx'
import { AboutPage, ContactPage, LoginPage, NotFoundPage, PrivacyPage } from './pages/Static.jsx'

// Route tree shared by the browser entry and the prerender entry.
// Single source of truth for routes lives in src/data/site.js (ROUTES).
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/bangladesh" element={<BangladeshPage />} />
        <Route path="/bidesh" element={<BideshPage />} />
        <Route path="/vromon-kahini" element={<KahiniPage />} />
        <Route path="/tothyovandar" element={<TothyovandarPage />} />
        <Route path="/toolbox" element={<ToolboxPage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/hotel" element={<HotelPage />} />
        <Route path="/proshnottor" element={<FaqPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/bangladesh/:slug" element={<DestinationPage kind="bangladesh" />} />
        <Route path="/bidesh/:slug" element={<DestinationPage kind="foreign" />} />
        <Route path="/vromon-kahini/:slug" element={<StoryPage />} />
        <Route path="/tothyovandar/:slug" element={<GuidePage />} />
        <Route path="/toolbox/currency-converter" element={<CurrencyPage />} />
        <Route path="/toolbox/moon-phase" element={<MoonPage />} />
        <Route path="/toolbox/holiday-list" element={<HolidayPage />} />
        <Route path="/toolbox/phone-directory" element={<PhonePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
