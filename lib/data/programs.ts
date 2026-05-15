export interface Program {
  id: string
  title: string
  category: string
  description: string
}

export const programs: Program[] = [
  {
    id: "anti-drug",
    title: "Anti-Drug Awareness Campaign",
    category: "Youth",
    description: "Educating youth about the dangers of substance abuse through school outreach and community workshops.",
  },
  {
    id: "women-empowerment",
    title: "Women Empowerment Initiative",
    category: "Women",
    description: "Providing women with legal knowledge, vocational training, and self-defence awareness.",
  },
  {
    id: "blood-donation",
    title: "Blood Donation Drive",
    category: "Health",
    description: "Organizing regular blood donation camps in partnership with local hospitals and health centers.",
  },
  {
    id: "legal-awareness",
    title: "Legal Awareness Workshops",
    category: "Legal",
    description: "Conducting free legal literacy sessions for rural communities on consumer rights and civic law.",
  },
  {
    id: "environment",
    title: "Environmental Awareness Program",
    category: "Environment",
    description: "Promoting sustainable practices, tree planting drives, and awareness about environmental laws.",
  },
  {
    id: "sports",
    title: "Youth Sports Development",
    category: "Youth",
    description: "Encouraging youth participation in sports as a means of discipline, teamwork, and personal growth.",
  },
  {
    id: "child-labour",
    title: "Child Labour Prevention",
    category: "Children",
    description: "Identifying and rehabilitating child labourers by connecting families to government welfare schemes.",
  },
  {
    id: "consumer-rights",
    title: "Consumer Rights Awareness",
    category: "Legal",
    description: "Helping citizens understand and exercise their consumer rights against fraud and exploitation.",
  },
  {
    id: "agriculture",
    title: "Farmers Legal Support",
    category: "Agriculture",
    description: "Assisting farmers with legal guidance on land rights, loan disputes, and government schemes.",
  },
  {
    id: "covid-relief",
    title: "COVID Relief Coordination",
    category: "Health",
    description: "Coordinated food, medicine, and essential supply distribution during the COVID-19 pandemic.",
  },
]