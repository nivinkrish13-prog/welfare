import HeroSection from "@/components/sections/HeroSection"
import ServicesQuickBar from "@/components/sections/ServicesQuickBar"
import AboutSection from "@/components/sections/AboutSection"
import WhyChooseUs from "@/components/sections/WhyChooseUs"
import ServicesSection from "@/components/sections/ServicesSection"
import ImpactSection from "@/components/sections/ImpactSection"
import StatsSection from "@/components/sections/StatsSection"
import CTAPanel from "@/components/sections/CTAPanel"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesQuickBar />
      <AboutSection />
      <WhyChooseUs />
      <ServicesSection />
      <ImpactSection />
      <StatsSection />
      <CTAPanel />
    </>
  )
}