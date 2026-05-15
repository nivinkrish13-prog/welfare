import { MapPin, Phone, Mail, Clock } from "lucide-react"
import PageHero from "@/components/layout/PageHero"
import ContactForm from "@/components/pages/ContactForm"
import { Card, CardContent } from "@/components/ui/card"

const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    content: "Sikkarayapuram, Chennai, Tamil Nadu",
  },
  {
    icon: Phone,
    title: "Phone / WhatsApp",
    content: "9952938216",
    link: "https://wa.me/919952938216",
  },
  {
    icon: Mail,
    title: "Email",
    content: "lrncpo.official@gmail.com",
    link: "mailto:lrncpo.official@gmail.com",
  },
  {
    icon: Clock,
    title: "Office Hours",
    content: "Monday - Saturday: 9:00 AM - 6:00 PM",
  },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
      />

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {contactInfo.map((item, index) => (
                <Card key={index}>
                  <CardContent className="p-4 flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{item.title}</h3>
                      {item.link ? (
                        <a
                          href={item.link}
                          className="text-sm text-muted-foreground hover:text-primary"
                        >
                          {item.content}
                        </a>
                      ) : (
                        <p className="text-sm text-muted-foreground">{item.content}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}