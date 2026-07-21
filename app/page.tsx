import { Hero } from "@/components/hero"
import { MarqueeBar } from "@/components/marquee-bar"
import { AboutSection } from "@/components/about-section"
import { ProductCategories } from "@/components/product-categories"
import { WhyChooseUs } from "@/components/why-choose-us"
import { IndustriesSection } from "@/components/industries-section"
import { ThirdPartyInspection } from "@/components/third-party-inspection"
import { TrustedBy } from "@/components/trusted-by"
import { StatsSection } from "@/components/stats-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { OurClients } from "@/components/our-clients"
import { FaqSection } from "@/components/faq-section"
import { ContactSection } from "@/components/contact-section"

export default function Page() {
  return (
    <>
      <Hero />
      <MarqueeBar />
      <AboutSection />
      <ProductCategories />
      <WhyChooseUs />
      <IndustriesSection />
      <ThirdPartyInspection />
      <TrustedBy />
      <StatsSection />
      <TestimonialsSection />
      <OurClients />
      <FaqSection />
      <ContactSection />
    </>
  )
}
