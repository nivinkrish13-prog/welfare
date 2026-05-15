import Link from "next/link"
import { HandHeart, Heart, Scale } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const items = [
  {
    icon: HandHeart,
    title: "Become a Volunteer",
    description: "Join our network of dedicated volunteers making a difference.",
    link: "/contact",
    buttonText: "Join Us",
  },
  {
    icon: Heart,
    title: "Support Our Cause",
    description: "Your donation funds free legal aid and community welfare programs.",
    link: "/donate",
    buttonText: "Donate Now",
  },
  {
    icon: Scale,
    title: "Seek Legal Guidance",
    description: "Get free legal consultation from our experienced team.",
    link: "/contact",
    buttonText: "Contact Now",
  },
]

export default function CTAPanel() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get Involved Today</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            There are many ways to support our mission. Choose how you want to make a difference.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6 flex flex-col items-center">
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground mb-6">{item.description}</p>
                <Link href={item.link}>
                  <Button>{item.buttonText}</Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}