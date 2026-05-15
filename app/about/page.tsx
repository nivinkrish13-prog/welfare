import Image from "next/image"
import { CheckCircle } from "lucide-react"
import PageHero from "@/components/layout/PageHero"
import { Card, CardContent } from "@/components/ui/card"

const values = [
  { title: "Integrity", description: "We uphold the highest ethical standards in all our actions." },
  { title: "Justice", description: "We believe in equal access to justice for everyone." },
  { title: "Community", description: "We work hand-in-hand with communities to create lasting change." },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        subtitle="Our story, mission, and values"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
      />

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
              <p className="text-muted-foreground">
                LRNCPO is committed to providing free legal assistance and community welfare
                programs to underserved communities across Tamil Nadu. We strive to empower
                individuals by making them aware of their legal rights and providing them with
                the support they need to seek justice.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
              <p className="text-muted-foreground">
                We envision a society where every individual, regardless of their financial
                background, has access to legal representation and is aware of their rights.
                A Tamil Nadu where justice is not a privilege but a right accessible to all.
              </p>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl font-bold text-center mb-8">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((value, index) => (
                <Card key={index}>
                  <CardContent className="p-6 text-center">
                    <CheckCircle className="h-10 w-10 text-primary mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl font-bold mb-4">Our Leadership</h2>
              <p className="text-muted-foreground mb-4">
                Our organization is led by a dedicated team of legal professionals and
                community leaders who bring years of experience in advocacy, legal aid,
                and social work. Together, we work towards our mission of making justice
                accessible to all.
              </p>
              <p className="text-muted-foreground">
                We believe in transparent, ethical practices and are committed to making
                a real difference in the lives of those we serve. Our leadership team
                ensures that every decision we make is guided by our core values and
                the needs of the communities we work with.
              </p>
            </div>
            <div className="relative">
              <Image
                src="https://placehold.co/500x400"
                alt="Leadership"
                width={500}
                height={400}
                className="rounded-lg object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}