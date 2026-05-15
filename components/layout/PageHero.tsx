import { Separator } from "@/components/ui/separator"
import Breadcrumb from "./Breadcrumb"

interface PageHeroProps {
  title: string
  subtitle?: string
  breadcrumbs: { label: string; href?: string }[]
}

export default function PageHero({ title, subtitle, breadcrumbs }: PageHeroProps) {
  return (
    <section className="bg-slate-900 text-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{title}</h1>
        {subtitle && (
          <p className="text-lg text-slate-300 mb-6 max-w-2xl mx-auto">{subtitle}</p>
        )}
        <div className="flex items-center justify-center gap-2 text-sm text-slate-400">
          <Breadcrumb items={breadcrumbs} />
        </div>
      </div>
    </section>
  )
}