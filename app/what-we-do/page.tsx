import Image from "next/image"
import { Scale, Users, Shield } from "lucide-react"
import PageHero from "@/components/layout/PageHero"
import { Card, CardContent } from "@/components/ui/card"
import CTAPanel from "@/components/sections/CTAPanel"

const pillars = [
  {
    icon: Scale,
    title: "Legal Aid",
    description: "We provide free legal consultation and representation to individuals who cannot afford legal services. Our team of experienced lawyers handles cases ranging from consumer disputes to family law matters.",
  },
  {
    icon: Users,
    title: "Community Outreach",
    description: "We conduct regular awareness programs in villages and urban slums, educating communities about their legal rights and available welfare schemes. Our outreach teams work directly with people in their localities.",
  },
  {
    icon: Shield,
    title: "Advocacy",
    description: "We advocate for policy changes that benefit marginalized communities and work towards creating a more just and equitable society. Our advocacy efforts focus on systemic change and long-term impact.",
  },
]

export default function WhatWeDoPage() {
  return (
    <>
      <PageHero
        title="What We Do"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "What We Do" },
        ]}
      />

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-2xl font-bold mb-4">Overview</h2>
            <p className="text-muted-foreground">
              LRNCPO operates at the intersection of legal aid, community welfare, and advocacy.
              We believe that true empowerment comes from awareness and access to legal resources.
              Our programs are designed to address the multifaceted needs of underserved communities
              across Tamil Nadu, ensuring they receive the support and guidance they deserve.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {pillars.map((pillar, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <pillar.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{pillar.title}</h3>
                  <p className="text-sm text-muted-foreground">{pillar.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-2xl font-bold mb-4">Pro Bono Services</h2>
              <p className="text-muted-foreground mb-4">
                A significant portion of our work is dedicated to pro bono legal services.
                We believe that financial constraints should never be a barrier to seeking justice.
                Our pro bono program covers:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Free legal consultation for all</li>
                <li>• Representation in consumer courts</li>
                <li>• Assistance with government scheme applications</li>
                <li>• Documentation and legal paperwork support</li>
                <li>• Mediation and dispute resolution</li>
              </ul>
            </div>
            <div className="relative">
              <Image
                src="https://placehold.co/500x400"
                alt="Pro Bono Services"
                width={500}
                height={400}
                className="rounded-lg object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <CTAPanel />
    </>
  )
}