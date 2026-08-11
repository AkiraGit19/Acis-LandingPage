import { Nav } from '@/sections/Nav'
import { Hero } from '@/sections/Hero'
import { TrustRow } from '@/sections/TrustRow'
import { Servicios } from '@/sections/Servicios'
import { Stats } from '@/sections/Stats'
import { HowItWorks } from '@/sections/HowItWorks'
import { Trakia } from '@/sections/Trakia'
import { Testimonials } from '@/sections/Testimonials'
import { FAQ } from '@/sections/FAQ'
import { Contacto } from '@/sections/Contacto'
import { Footer } from '@/sections/Footer'
import { Legal } from '@/sections/Legal'

export default function App() {
  return (
    <div className="min-h-screen bg-[#F5F4F0]">
      <Nav />
      <Hero />
      <TrustRow />
      <Servicios />
      <Stats />
      <HowItWorks />
      <Trakia />
      <Testimonials />
      <FAQ />
      <Contacto />
      <Footer />
      <Legal />
    </div>
  )
}
