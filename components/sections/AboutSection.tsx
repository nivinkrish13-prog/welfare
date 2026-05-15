import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function AboutSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge variant="secondary" className="mb-4">About Us</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Your Rights Matter. Your Voice Deserves to Be Heard.
            </h2>
            <p className="text-muted-foreground mb-4">
              LRNCPO (Legal Rights & Community Protection Organisation) is a non-profit
              organization dedicated to providing free legal assistance and community welfare
              programs across Tamil Nadu. We believe that every individual deserves access
              to justice, regardless of their financial background.
            </p>
            <p className="text-muted-foreground mb-6">
              Our team of dedicated legal professionals and volunteers work tirelessly to
              empower communities through awareness, advocacy, and action. Since our
              inception, we have helped thousands of individuals understand and exercise
              their legal rights.
            </p>
            <div className="flex gap-6 mb-8 text-sm">
              <div>
                <span className="text-2xl font-bold text-primary">5+</span>
                <span className="text-muted-foreground ml-1">Years</span>
              </div>
              <div>
                <span className="text-2xl font-bold text-primary">850+</span>
                <span className="text-muted-foreground ml-1">Cases</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/about">
                <Button variant="outline">Learn More</Button>
              </Link>
              <Link href="/donate">
                <Button>Donate Now</Button>
              </Link>
            </div>
          </div>
          <div className="relative">
            <Image
              src="https://placehold.co/600x500"
              alt="About LRNCPO"
              width={600}
              height={500}
              className="rounded-lg object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}