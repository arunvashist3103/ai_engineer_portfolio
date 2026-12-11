import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { CredibilityStrip } from "@/components/credibility-strip"
import { CaseStudies } from "@/components/case-studies"
import { Services } from "@/components/services"
import { ArchitectureNotes } from "@/components/architecture-notes"
import { BookingSection } from "@/components/booking-section"
import { Footer } from "@/components/footer"
import { generateWebsiteStructuredData, generatePersonStructuredData } from "@/lib/structured-data"
import { siteConfig } from "@/lib/site-config"

export default function Home() {
  const websiteStructuredData = generateWebsiteStructuredData(siteConfig.url)
  const personStructuredData = generatePersonStructuredData()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personStructuredData) }}
      />
      <Header />
      <main>
        <HeroSection />
        <CredibilityStrip />
        <CaseStudies />
        <Services />
        <ArchitectureNotes />
        <BookingSection />
      </main>
      <Footer />
    </>
  )
}
