import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Experience } from "@/components/experience"
import { Certifications } from "@/components/certifications"
import { Goals } from "@/components/goals"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Certifications />
        <Goals />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
