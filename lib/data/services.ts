export interface Service {
  id: string
  title: string
  description: string
  icon: string
  href: string
}

export const services: Service[] = [
  {
    id: "healthcare",
    title: "Healthcare Support",
    description: "Providing access to medical assistance and health awareness programs for underserved communities.",
    icon: "Heart",
    href: "/legal-support",
  },
  {
    id: "welfare",
    title: "Community Welfare",
    description: "Supporting families and individuals through welfare programs and social assistance initiatives.",
    icon: "Users",
    href: "/legal-support",
  },
  {
    id: "legal",
    title: "Legal Awareness",
    description: "Educating communities about their legal rights through workshops and outreach campaigns.",
    icon: "Scale",
    href: "/legal-support",
  },
  {
    id: "economic",
    title: "Economic Empowerment",
    description: "Enabling financial independence through skill development and livelihood programs.",
    icon: "TrendingUp",
    href: "/legal-support",
  },
  {
    id: "women",
    title: "Women's Rights",
    description: "Championing gender equality and protecting the rights and dignity of women.",
    icon: "Shield",
    href: "/legal-support",
  },
  {
    id: "child",
    title: "Child Welfare",
    description: "Safeguarding children from exploitation and ensuring access to education and safety.",
    icon: "Baby",
    href: "/legal-support",
  },
]