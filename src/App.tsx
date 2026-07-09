import { Nav } from '@/sections/Nav'
import { Hero } from '@/sections/Hero'
import { Servicios } from '@/sections/Servicios'
import { HowItWorks } from '@/sections/HowItWorks'
import { Trakia } from '@/sections/Trakia'
import { Stats } from '@/sections/Stats'
import { Filosofia } from '@/sections/Filosofia'
import { Testimonials } from '@/sections/Testimonials'
import { FAQ } from '@/sections/FAQ'
import { CTAFinal } from '@/sections/CTAFinal'
import { Footer } from '@/sections/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0D0D0D]">
      <Nav />
      <Hero />
      <Servicios />
      <HowItWorks />
      <Stats />
      <Trakia />
      <Filosofia />
      <Testimonials />
      <FAQ />
      <CTAFinal />
      <Footer />
    </div>
  )
}
