"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { programs } from "@/lib/data/programs"

interface GroupedProgram {
  category: string
  items: typeof programs
}

const groupedPrograms = programs.reduce<GroupedProgram[]>((acc, program) => {
  const existing = acc.find((g) => g.category === program.category)
  if (existing) {
    existing.items.push(program)
  } else {
    acc.push({ category: program.category, items: [program] })
  }
  return acc
}, [])

export default function ProgramAccordion() {
  return (
    <Accordion className="w-full">
      {groupedPrograms.map((group) => (
        <AccordionItem key={group.category} value={group.category}>
          <AccordionTrigger className="text-lg font-medium">
            <div className="flex items-center gap-3">
              <Badge variant="secondary">{group.category}</Badge>
              <span>{group.category} Programs</span>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4">
              {group.items.map((program) => (
                <div key={program.id} className="p-4 bg-slate-50 rounded-lg">
                  <h4 className="font-semibold mb-2">{program.title}</h4>
                  <p className="text-sm text-muted-foreground">{program.description}</p>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}