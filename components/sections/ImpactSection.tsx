import Image from "next/image"
import { CheckCircle } from "lucide-react"

const bullets = [
  "Free Legal Consultation for All",
  "20+ Active Community Programs",
  "Bilingual Support (English & Tamil)",
  "Serving Tamil Nadu Since 2020",
]

export default function ImpactSection() {
  return (
    <section className="py-16 md:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              We Are Here to Fight Against Any Injustice
            </h2>
            <ul className="space-y-4">
              {bullets.map((bullet, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-muted-foreground">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <Image
              src="https://placehold.co/500x400"
              alt="Impact"
              width={500}
              height={400}
              className="rounded-lg object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}