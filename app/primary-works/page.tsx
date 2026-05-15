import PageHero from "@/components/layout/PageHero"
import ProgramAccordion from "@/components/pages/ProgramAccordion"

export default function PrimaryWorksPage() {
  return (
    <>
      <PageHero
        title="Primary Works"
        subtitle="Our active community programs"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Primary Works" },
        ]}
      />

      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-muted-foreground text-center mb-10">
            LRNCPO runs multiple community programs aimed at creating awareness,
            providing support, and driving positive change across various sectors.
            Our programs are categorized below:
          </p>
          <ProgramAccordion />
        </div>
      </section>
    </>
  )
}