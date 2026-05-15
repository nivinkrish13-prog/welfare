export interface TeamMember {
  id: string
  name: string
  role: string
  description: string
  image: string
}

export const team: TeamMember[] = [
  {
    id: "legal-counsel",
    name: "Team Member Name",
    role: "Legal Counsel",
    description: "Provides expert legal guidance and oversees all case management and legal awareness programs.",
    image: "https://placehold.co/400x400",
  },
  {
    id: "outreach",
    name: "Team Member Name",
    role: "Outreach Coordinator",
    description: "Manages community outreach programs and ensures effective delivery of services across regions.",
    image: "https://placehold.co/400x400",
  },
  {
    id: "volunteer",
    name: "Team Member Name",
    role: "Volunteer Manager",
    description: "Recruits, trains, and coordinates the organisation's volunteer network and field operations.",
    image: "https://placehold.co/400x400",
  },
  {
    id: "it",
    name: "Team Member Name",
    role: "IT Administrator",
    description: "Manages digital infrastructure, website operations, and technology-driven outreach tools.",
    image: "https://placehold.co/400x400",
  },
  {
    id: "fundraising",
    name: "Team Member Name",
    role: "Fundraising Lead",
    description: "Drives donor relations, grant applications, and fundraising campaigns to sustain the organisation.",
    image: "https://placehold.co/400x400",
  },
]