"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, Mail, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { navLinks } from "@/lib/data/navigation"

export default function MobileMenu() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={() => setOpen(true)}
      >
        <Menu className="h-6 w-6" />
        <span className="sr-only">Open menu</span>
      </Button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="w-[300px]">
          <SheetTitle className="text-xl font-bold mb-6">LRNCPO</SheetTitle>
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`text-lg font-medium transition-colors hover:text-primary ${
                  pathname === link.href ? "text-primary" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 pt-6 border-t flex flex-col gap-3">
            <Link href="/donate" onClick={() => setOpen(false)} className="w-full">
              <Button className="w-full">Donate Now</Button>
            </Link>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <a href="https://wa.me/919952938216" className="flex items-center gap-2 hover:text-primary">
                <Phone className="h-4 w-4" />
                <span>WhatsApp: 9952938216</span>
              </a>
              <a href="mailto:lrncpo.official@gmail.com" className="flex items-center gap-2 hover:text-primary">
                <Mail className="h-4 w-4" />
                <span>lrncpo.official@gmail.com</span>
              </a>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4"
            onClick={() => setOpen(false)}
          >
            <X className="h-5 w-5" />
          </Button>
        </SheetContent>
      </Sheet>
    </>
  )
}