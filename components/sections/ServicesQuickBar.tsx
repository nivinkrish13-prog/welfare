import Link from "next/link"
import { Scale, Users, Shield } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const items = [
  {
    icon: Scale,
    title: "Legal Aid",
    description: "Free legal consultation and support for underserved communities.",
    link: "/legal-support",
  },
  {
    icon: Users,
    title: "Community Outreach",
    description: "Connecting with communities to understand and address their needs.",
    link: "/what-we-do",
  },
  {
    icon: Shield,
    title: "Rights Protection",
    description: "Safeguarding the rights and dignity of every individual we serve.",
    link: "/legal-support",
  },
]

export default function ServicesQuickBar() {
  return (
    <section className="py-12 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                <Link
                  href={item.link}
                  className="text-sm font-medium text-primary hover:underline"
                >
                  View More →
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}