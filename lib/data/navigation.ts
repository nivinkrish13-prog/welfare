export interface NavItem {
  id: string
  label: string
  href: string
}

export const navLinks: NavItem[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "about", label: "About Us", href: "/about" },
  { id: "what-we-do", label: "What We Do", href: "/what-we-do" },
  { id: "primary-works", label: "Primary Works", href: "/primary-works" },
  { id: "our-team", label: "Our Team", href: "/our-team" },
  { id: "legal-support", label: "Legal Support", href: "/legal-support" },
  { id: "gallery", label: "Gallery", href: "/gallery" },
  { id: "donate", label: "Donate", href: "/donate" },
  { id: "contact", label: "Contact Us", href: "/contact" },
  { id: "terms", label: "Terms of Use", href: "/terms" },
]