import PageHero from "@/components/layout/PageHero"
import DonateInfoBlock from "@/components/pages/DonateInfoBlock"

export default function DonatePage() {
  return (
    <>
      <PageHero
        title="Donate"
        subtitle="Support our mission"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Donate" },
        ]}
      />

      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold mb-4">Your Support Matters</h2>
            <p className="text-muted-foreground mb-4">
              Your donation helps us continue our work of providing free legal aid and
              community welfare programs to those who need it most. Every contribution,
              no matter how small, makes a difference in someone's life.
            </p>
            <p className="text-muted-foreground">
              All donations are used responsibly to fund our legal aid programs, community
              outreach initiatives, and awareness campaigns across Tamil Nadu.
            </p>
          </div>
          <DonateInfoBlock />
        </div>
      </section>
    </>
  )
}