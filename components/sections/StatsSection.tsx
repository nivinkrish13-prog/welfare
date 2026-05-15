"use client"

import { Separator } from "@/components/ui/separator"
import { stats } from "@/lib/data/stats"

export default function StatsSection() {
  return (
    <section className="py-16 md:py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Driving Change Through Action, Awareness, and Advocacy
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {stats.map((stat, index) => (
            <div key={stat.id} className="text-center">
              {index > 0 && (
                <Separator orientation="vertical" className="hidden md:block absolute h-16 -ml-3" />
              )}
              <div className="text-3xl md:text-4xl font-bold">
                {stat.value}
                <span className="text-primary">{stat.suffix}</span>
              </div>
              <p className="text-sm text-slate-400 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}