import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { TeamMember } from "@/lib/data/team"

interface TeamCardProps {
  member: TeamMember
}

export default function TeamCard({ member }: TeamCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="p-6 text-center">
        <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
          <Image
            src={member.image}
            alt={member.name}
            fill
            className="object-cover"
          />
        </div>
        <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
        <p className="text-sm text-primary font-medium mb-3">{member.role}</p>
        <p className="text-sm text-muted-foreground">{member.description}</p>
      </CardContent>
    </Card>
  )
}