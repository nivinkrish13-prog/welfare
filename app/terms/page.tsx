import PageHero from "@/components/layout/PageHero"

export default function TermsPage() {
  return (
    <>
      <PageHero
        title="Terms of Use"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms of Use" },
        ]}
      />

      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-slate max-w-none space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-3">1. Acceptance of Terms</h3>
              <p className="text-muted-foreground">
                By accessing and using this website, you accept and agree to be bound by
                the terms and provision of this agreement. Additionally, when using this
                website's services, you shall be subject to any posted guidelines or rules
                applicable to such services.
              </p>
              <p className="text-muted-foreground mt-3">
                If you do not agree to abide by these terms, please do not use this website.
                We reserve the right to update these terms at any time without prior notice.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">2. Use of Website</h3>
              <p className="text-muted-foreground">
                This website is provided for informational purposes only. You may use this
                site to learn about our organization, programs, and services. You agree not
                to use this website for any unlawful purpose or in any way that could damage,
                disable, overburden, or impair the website.
              </p>
              <p className="text-muted-foreground mt-3">
                We reserve the right to restrict or terminate your access to this website
                at any time without notice. Any unauthorized use of this website may result
                in legal action.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">3. Intellectual Property</h3>
              <p className="text-muted-foreground">
                All content on this website, including but not limited to text, graphics,
                logos, images, and software, is the property of LRNCPO and is protected by
                applicable copyright and trademark laws.
              </p>
              <p className="text-muted-foreground mt-3">
                You may not reproduce, distribute, modify, display, or use any content from
                this website without our prior written permission. Any unauthorized use
                may violate copyright, trademark, and other laws.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">4. Disclaimer</h3>
              <p className="text-muted-foreground">
                The information provided on this website is for general informational purposes
                only. While we strive to keep the information accurate and up-to-date, we make
                no representations or warranties of any kind, express or implied, about the
                completeness, accuracy, reliability, or availability of the information.
              </p>
              <p className="text-muted-foreground mt-3">
                Any reliance you place on such information is strictly at your own risk.
                We are not responsible for any decisions made based on information from
                this website.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">5. Limitation of Liability</h3>
              <p className="text-muted-foreground">
                In no event shall LRNCPO be liable for any indirect, incidental, special,
                consequential, or punitive damages, including without limitation, loss of
                profits, data, use, goodwill, or other intangible losses, resulting from
                your access to or use of or inability to access or use the website.
              </p>
              <p className="text-muted-foreground mt-3">
                We shall not be liable for any third-party websites linked to or from this
                website. Your use of such third-party websites is at your own risk.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">6. Contact Information</h3>
              <p className="text-muted-foreground">
                If you have any questions about these Terms of Use, please contact us at:
              </p>
              <p className="text-muted-foreground mt-3">
                Email: lrncpo.official@gmail.com<br />
                Phone: 9952938216<br />
                Address: Sikkarayapuram, Chennai, Tamil Nadu
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}