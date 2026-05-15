import { Shield, Users, CheckCircle, Scale, BookOpen, Sprout } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const items = [
  {
    icon: Shield,
    title: "Trusted Advocacy",
    description: "We have built a reputation for reliable and ethical legal advocacy.",
  },
  {
    icon: Users,
    title: "Community-Centred Approach",
    description: "Our programs are designed with community needs at the forefront.",
  },
  {
    icon: CheckCircle,
    title: "Ethical Practices",
    description: "Transparency and integrity guide every decision we make.",
  },
  {
    icon: Scale,
    title: "Dedicated to Justice",
    description: "Fighting for fairness and equality in every case we handle.",
  },
  {
    icon: BookOpen,
    title: "Experienced Legal Support",
    description: "Our team brings years of expertise in various legal domains.",
  },
  {
    icon: Sprout,
    title: "Grassroots Impact",
    description: "Creating lasting change at the community level through awareness.",
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We are committed to making a real difference in the lives of those we serve.
            Here is what sets us apart.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}