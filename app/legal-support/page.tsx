import PageHero from "@/components/layout/PageHero"
import SupportCategoryCard from "@/components/pages/SupportCategoryCard"

const categories = [
  {
    title: "Healthcare Rights",
    description: "We help individuals understand and access their right to healthcare, including assistance with medical bills, hospital complaints, and health scheme enrollments.",
    icon: "Heart",
    items: [
      "Medical bill assistance and verification",
      "Hospital complaint resolution",
      "Government health scheme enrollment",
      "Healthcare awareness programs",
    ],
  },
  {
    title: "Social Welfare",
    description: "We assist people in accessing social welfare schemes, pensions, and government benefits they are entitled to.",
    icon: "Users",
    items: [
      "Welfare scheme applications",
      "Pension enrollment assistance",
      "Document verification support",
      "Scheme awareness and guidance",
    ],
  },
  {
    title: "Economic Empowerment",
    description: "We support individuals in achieving financial independence through skill development and livelihood support programs.",
    icon: "TrendingUp",
    items: [
      "Skill development programs",
      "Livelihood scheme guidance",
      "Self-employment support",
      "Financial literacy workshops",
    ],
  },
  {
    title: "Legal Awareness",
    description: "We conduct workshops and awareness programs to educate communities about their legal rights and how to exercise them.",
    icon: "Scale",
    items: [
      "Legal rights workshops",
      "Consumer rights education",
      "Civic law awareness",
      "Know Your Rights campaigns",
    ],
  },
  {
    title: "Environmental Rights",
    description: "We create awareness about environmental laws and help communities address issues related to pollution and environmental degradation.",
    icon: "Leaf",
    items: [
      "Environmental law awareness",
      "Pollution complaint assistance",
      "Tree planting initiatives",
      "Sustainable practices education",
    ],
  },
  {
    title: "Women's Rights",
    description: "We champion gender equality and provide support to women facing legal issues, domestic violence, or discrimination.",
    icon: "Shield",
    items: [
      "Domestic violence legal support",
      "Women rights awareness programs",
      "Workplace discrimination assistance",
      "Self-defense training coordination",
    ],
  },
  {
    title: "Child Labour Prevention",
    description: "We work to identify and rehabilitate child labourers, connecting families with government support systems.",
    icon: "Baby",
    items: [
      "Child labour identification",
      "School enrollment assistance",
      "Family rehabilitation support",
      "Awareness programs in schools",
    ],
  },
  {
    title: "COVID Relief",
    description: "We coordinated relief efforts during the pandemic and continue to support affected families with essential supplies.",
    icon: "Truck",
    items: [
      "Essential supply distribution",
      "Medical equipment assistance",
      "Relief coordination support",
      "Post-COVID rehabilitation guidance",
    ],
  },
  {
    title: "Agricultural Rights",
    description: "We provide legal guidance to farmers on land rights, loan disputes, and government agricultural schemes.",
    icon: "Leaf",
    items: [
      "Land rights documentation",
      "Loan dispute resolution",
      "Agricultural scheme guidance",
      "Farmer welfare program support",
    ],
  },
  {
    title: "Civic Governance",
    description: "We help citizens understand civic governance, right to information, and how to engage with government systems.",
    icon: "UsersRound",
    items: [
      "RTI application assistance",
      "Civic governance awareness",
      "Government scheme navigation",
      "Citizen engagement programs",
    ],
  },
  {
    title: "Membership Services",
    description: "We offer membership benefits to supporters who want to contribute to our mission and receive regular updates.",
    icon: "Users",
    items: [
      "Monthly newsletters",
      "Exclusive events access",
      "Volunteer opportunities",
      "Donor recognition programs",
    ],
  },
]

export default function LegalSupportPage() {
  return (
    <>
      <PageHero
        title="Legal Support"
        subtitle="Areas where we can help you"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Legal Support" },
        ]}
      />

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <SupportCategoryCard
                key={category.title}
                title={category.title}
                description={category.description}
                icon={category.icon}
                items={category.items}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}