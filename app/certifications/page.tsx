import { CheckCircle, Shield } from "lucide-react"
import { CertificatesGallery } from "@/components/certificates-gallery"

export default function CertificationsPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 text-white py-24">
        <div className="relative mx-auto max-w-[1320px] px-5 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Certifications
            </h1>
            <p className="mt-4 text-lg text-white/70">
              Committed to quality and excellence through international certifications
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
          <div className="mb-16">
            <CertificatesGallery />
          </div>

          <div className="rounded-2xl border border-border bg-card p-8 md:p-12">
            <div className="text-center mb-10">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Shield className="size-8 text-primary" />
              </div>
              <h2 className="font-heading text-3xl font-black">Our Quality Policy</h2>
            </div>
            <div className="max-w-3xl mx-auto space-y-4 text-muted-foreground">
              <p>
                At Kartik Metal Alloys, we are committed to achieving excellence in all our products and services through continual improvement of our processes. Our quality policy is centered around:
              </p>
              <ul className="space-y-3 mt-6">
                {[
                  "Meeting and exceeding customer expectations",
                  "Compliance with international standards",
                  "Continuous improvement of processes",
                  "Investment in employee training and development",
                  "Maintaining highest ethical standards"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle className="size-5 text-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
