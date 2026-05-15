export interface Stat {
  id: string
  value: number
  suffix: string
  label: string
}

export const stats: Stat[] = [
  { id: "communities", value: 120, suffix: "+", label: "Communities Served" },
  { id: "cases", value: 850, suffix: "+", label: "Legal Cases Resolved" },
  { id: "volunteers", value: 200, suffix: "+", label: "Active Volunteers" },
  { id: "programs", value: 20, suffix: "+", label: "Active Programs" },
  { id: "years", value: 5, suffix: "+", label: "Years of Service" },
]