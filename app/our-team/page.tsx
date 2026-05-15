import PageHero from "@/components/layout/PageHero"
import TeamCard from "@/components/pages/TeamCard"
import { team } from "@/lib/data/team"

export default function OurTeamPage() {
  return (
    <>
      <PageHero
        title="Our Team"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Our Team" },
        ]}
      />

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold mb-4">Meet the People Behind the Mission</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our team is comprised of dedicated legal professionals, social workers,
              and volunteers who work tirelessly to serve our communities.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}