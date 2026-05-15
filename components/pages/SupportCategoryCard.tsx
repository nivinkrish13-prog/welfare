import Link from "next/link"
import { Heart, Users, Scale, TrendingUp, Shield, Baby, Leaf, Clock, Truck, GraduationCap, UsersRound } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Heart,
  Users,
  Scale,
  TrendingUp,
  Shield,
  Baby,
  Leaf,
  Clock,
  Truck,
  GraduationCap,
  UsersRound,
}

interface SupportCategoryCardProps {
  title: string
  description: string
  icon: string
  items: string[]
}

export default function SupportCategoryCard({
  title,
  description,
  icon,
  items,
}: SupportCategoryCardProps) {
  const Icon = iconMap[icon] || Heart

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Icon className="h-5 w-5 text-primary" />
          </div>
          <CardTitle className="text-lg">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">{description}</p>
        <ul className="space-y-2 mb-6">
          {items.map((item, index) => (
            <li key={index} className="text-sm flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {item}
            </li>
          ))}
        </ul>
        <Link href="/contact">
          <Button variant="outline" size="sm">Get Help</Button>
        </Link>
      </CardContent>
    </Card>
  )
}