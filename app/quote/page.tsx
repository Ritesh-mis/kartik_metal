"use client"

import { CheckCircle, ArrowRight, FileText, Calculator } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { products } from "@/lib/products"
import { useState } from "react"

export default function QuotePage() {
  const [selectedProducts, setSelectedProducts] = useState<string[]>([])

  return (
    <div className="min-h-screen bg-background">
      <section className="relative bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 text-white py-24">
        <div className="relative mx-auto max-w-[1320px] px-5 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Request a Quote
            </h1>
            <p className="mt-4 text-lg text-white/70">
              Get a competitive quote for your steel requirements
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
                <h2 className="font-heading text-2xl font-bold mb-8">Your Details</h2>
                <form className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium mb-2">Full Name *</label>
                      <Input placeholder="John Doe" className="h-12 rounded-xl" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Company Name</label>
                      <Input placeholder="Your Company" className="h-12 rounded-xl" />
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium mb-2">Email Address *</label>
                      <Input type="email" placeholder="john@example.com" className="h-12 rounded-xl" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Phone Number *</label>
                      <Input placeholder="+91 98765 43210" className="h-12 rounded-xl" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-4">Select Products</label>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {products.map((product) => (
                        <label
                          key={product.slug}
                          className="flex items-center gap-3 p-4 rounded-xl border border-border bg-secondary/50 cursor-pointer hover:border-primary/50 transition-all"
                        >
                          <input
                            type="checkbox"
                            className="w-5 h-5 rounded border-border text-primary"
                            checked={selectedProducts.includes(product.slug)}
                            onChange={(e) => {
                              setSelectedProducts(prev =>
                                e.target.checked
                                  ? [...prev, product.slug]
                                  : prev.filter(slug => slug !== product.slug)
                              )
                            }}
                          />
                          <span className="font-medium">{product.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Quantity & Specifications</label>
                    <Textarea
                      placeholder="Please specify quantities, sizes, grades, and any other requirements..."
                      className="min-h-[150px] rounded-xl"
                    />
                  </div>

                  <Button className="w-full h-14 rounded-full text-lg font-semibold">
                    Submit Quote Request
                    <ArrowRight className="size-5 ml-2" />
                  </Button>
                </form>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <FileText className="size-6 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-bold mb-3">What happens next?</h3>
                <ul className="space-y-3">
                  {[
                    "We review your requirements within 24 hours",
                    "Our technical team prepares a detailed quote",
                    "We contact you to discuss your needs",
                    "Get competitive pricing and delivery options"
                  ].map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle className="size-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground text-sm">{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border bg-gradient-to-br from-primary/5 to-accent/10 p-6">
                <h3 className="font-heading text-xl font-bold mb-4">Need Immediate Assistance?</h3>
                <p className="text-muted-foreground mb-4">
                  Call us directly or send a message on WhatsApp for instant support.
                </p>
                <div className="space-y-3">
                  <a
                    href="tel:+919022119358"
                    className="flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-primary-foreground font-semibold"
                  >
                    Call Now
                  </a>
                  <a
                    href="https://wa.me/919022119358"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-3 font-semibold hover:border-primary/50"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}