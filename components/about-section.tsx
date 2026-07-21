import Link from 'next/link'
import { Check, ArrowRight } from 'lucide-react'

export function AboutSection() {
  return (
    <section id="about-section" className="py-20 bg-background">
      <div className="mx-auto max-w-[1320px] px-5">
        <div className="grid gap-12 lg:grid-cols-1 items-center">
          <div className="space-y-6 max-w-3xl mx-auto text-center">
            <div className="space-y-2">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                About Us
              </p>
              <h2 className="font-heading text-3xl md:text-4xl font-black text-foreground">
                Leading Manufacturer & Supplier of Quality Steel Products
              </h2>
            </div>

            <p className="text-muted-foreground text-lg">
              Kartik Metal Alloys is a trusted name in the steel industry, with over three decades of 
              excellence in manufacturing and supplying premium quality steel products to various 
              industries worldwide.
            </p>

            <div className="grid gap-3">
              {[
                'ISO 9001:2015 Certified Company',
                'MSME Registered',
                'Premium Quality Products',
                'Competitive Pricing',
                'Timely Delivery',
                'Excellent Customer Support'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                    <Check className="size-4 text-primary" />
                  </div>
                  <p className="text-foreground">{item}</p>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-sm transition-all hover:shadow-md"
            >
              Learn More About Us
              <ArrowRight className="size-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
