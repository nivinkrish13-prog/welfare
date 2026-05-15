import { MapPin, Mail, Phone } from "lucide-react"
import { Separator } from "@/components/ui/separator"

export default function TopBar() {
  return (
    <div className="bg-slate-900 text-slate-300 text-sm py-2 px-4 hidden md:block">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-8">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          <span>Sikkarayapuram, Chennai</span>
        </div>
        <Separator orientation="vertical" className="h-4" />
        <div className="flex items-center gap-2">
          <Mail className="h-4 w-4" />
          <span>lrncpo.official@gmail.com</span>
        </div>
        <Separator orientation="vertical" className="h-4" />
        <div className="flex items-center gap-2">
          <Phone className="h-4 w-4" />
          <span>9952938216</span>
        </div>
      </div>
    </div>
  )
}