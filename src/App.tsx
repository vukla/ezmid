import './i18n/i18n'

import { Hero } from "./sections/Hero/Hero"
import { Header } from "./sections/Header/Header"
import { About } from "./sections/About/About"
import { Workflow } from './sections/Workflow/Workflow'
import { VictimsTicker } from './sections/VictimsTicker/VictimsTicker'
import { Pricing } from './sections/Pricing/Pricing'
import { Reviews } from './sections/Reviews/Reviews'
import { CTA } from './sections/CTA/CTA'
import { Footer } from './sections/Footer/Footer'

export function App() {
  return <>
    <Hero />
    <Header />
    <About />
    <Workflow />
    <VictimsTicker />
    <Pricing />
    <Reviews />
    <CTA />
    <Footer />
  </>
}