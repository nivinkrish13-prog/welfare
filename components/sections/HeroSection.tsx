"use client"

import { useCallback } from "react"
import useEmblaCarousel from "embla-carousel-react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const slides = [
  {
    heading: "Justice Begins Where Awareness Rises",
    subtext: "Providing free legal assistance and community welfare programs across Tamil Nadu.",
    cta1: "Get Free Consultation",
    cta2: "Learn More",
    cta1Link: "/contact",
    cta2Link: "/about",
  },
  {
    heading: "Change Begins With One Voice",
    subtext: "Empowering individuals and communities to know and exercise their rights.",
    cta1: "Our Programs",
    cta2: "Donate Now",
    cta1Link: "/primary-works",
    cta2Link: "/donate",
  },
  {
    heading: "Empowered People Create Empowered Communities",
    subtext: "Standing beside the marginalized with legal support, awareness, and action.",
    cta1: "Meet Our Team",
    cta2: "Contact Us",
    cta1Link: "/our-team",
    cta2Link: "/contact",
  },
]

export default function HeroSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 50 })

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext()
  }, [emblaApi])

  return (
    <section className="relative bg-slate-900 text-white">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {slides.map((slide, index) => (
            <div
              key={index}
              className="flex-[0_0_100%] min-w-0 relative py-20 md:py-32"
            >
              <div
                className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/60 z-10"
                style={{
                  background: "linear-gradient(to right, rgba(15,23,42,0.9) 0%, rgba(15,23,42,0.7) 50%, rgba(15,23,42,0.5) 100%)",
                }}
              />
              <div
                className="absolute inset-0 z-0"
                style={{
                  backgroundImage: "url('https://placehold.co/1920x1080/1e293b/64748b?text=Hero+Image')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl">
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                    {slide.heading}
                  </h2>
                  <p className="text-lg md:text-xl text-slate-200 mb-8">
                    {slide.subtext}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Link href={slide.cta1Link}>
                      <Button size="lg">{slide.cta1}</Button>
                    </Link>
                    <Link href={slide.cta2Link}>
                      <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">{slide.cta2}</Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={scrollPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={scrollNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => emblaApi?.scrollTo(index)}
            className="w-3 h-3 rounded-full bg-white/50 hover:bg-white transition-colors"
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}