"use client"

import { useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  ChevronRight,
  CheckCircle,
  MessageCircle,
  Phone,
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
  Factory,
  Ruler,
  Layers,
  FileText,
} from "lucide-react"
import { getProductType, getProduct } from "@/lib/products"
import { ProductsSidebar } from "@/components/products-sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function ProductTypeDetailPage() {
  const params = useParams()
  const router = useRouter()

  const slug = params.slug as string
  const typeSlug = params.type as string

  const result = getProductType(slug, typeSlug)
  const product = getProduct(slug)

  useEffect(() => {
    if (!result) {
      router.push(product ? `/products/${slug}` : "/products")
    }
  }, [result, product, slug, router])

  if (!result) return null

  const { type } = result

  const siblingTypes = product!.productTypes.filter((t) => t.typeSlug !== type.typeSlug)
  const heroImage = type.image || product!.image

  return (
    <div className="min-h-screen bg-[#FBFBFC]">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#111827] pt-32 pb-48 text-white lg:pt-40 lg:pb-64">
        <img src={heroImage} alt={type.name} className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
        <div className="absolute inset-0 opacity-20 industrial-grid" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#111827]" />

        <div className="relative z-10 mx-auto max-w-[1320px] px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <nav className="mb-8 flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              <ChevronRight className="size-3" />
              <Link href="/products" className="hover:text-primary transition-colors">Catalogue</Link>
              <ChevronRight className="size-3" />
              <Link href={`/products/${product!.slug}`} className="hover:text-primary transition-colors">{product!.name}</Link>
              <ChevronRight className="size-3" />
              <span className="text-primary">{type.name}</span>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-primary backdrop-blur-md mb-6">
              <ShieldCheck className="size-3.5" />
              {product!.materialCategory}
            </div>

            <h1 className="font-heading text-4xl font-black leading-[1.1] sm:text-6xl lg:text-7xl tracking-tight">
              {type.name}
            </h1>
            <p className="mt-8 text-lg leading-relaxed text-white/60 md:text-xl font-medium max-w-2xl">
              {type.desc}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="relative z-20 -mt-32 pb-24">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
            {/* Category & Types Sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-1">
                <ProductsSidebar activeProductSlug={product!.slug} activeTypeSlug={type.typeSlug} />
              </div>
            </aside>

            <div className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">
              {/* Left Column: Image & Details */}
              <div className="space-y-8">
                <div className="overflow-hidden rounded-[3rem] bg-white border border-black/5 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.1)]">
                  <div className="grid lg:grid-cols-[1fr_auto]">
                    {/* Image */}
                    <div className="p-4 lg:p-8">
                      <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-neutral-50 border border-black/5">
                        <img src={heroImage} alt={type.name} className="size-full object-cover" />
                      </div>
                    </div>

                    {/* Key Spec Panel */}
                    <div className="w-full border-t border-black/5 lg:w-80 lg:border-l lg:border-t-0 bg-neutral-50/50 p-8">
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/60 mb-6">Key Specifications</p>
                      <div className="space-y-6">
                        <div className="space-y-1">
                          <p className="text-[11px] font-bold text-black/30 uppercase tracking-widest flex items-center gap-1.5">
                            <Layers className="size-3.5" /> Grade
                          </p>
                          <p className="text-sm font-bold text-foreground">{type.grade}</p>
                        </div>
                        {type.standard && (
                          <div className="space-y-1">
                            <p className="text-[11px] font-bold text-black/30 uppercase tracking-widest flex items-center gap-1.5">
                              <FileText className="size-3.5" /> Standard
                            </p>
                            <p className="text-sm font-bold text-foreground">{type.standard}</p>
                          </div>
                        )}
                        <div className="space-y-1">
                          <p className="text-[11px] font-bold text-black/30 uppercase tracking-widest flex items-center gap-1.5">
                            <Ruler className="size-3.5" /> Size Range
                          </p>
                          <p className="text-sm font-bold text-foreground">
                            {Array.isArray(type.sizes) ? type.sizes.join(", ") : type.sizes}
                          </p>
                        </div>
                        {type.form && (
                          <div className="space-y-1">
                            <p className="text-[11px] font-bold text-black/30 uppercase tracking-widest flex items-center gap-1.5">
                              <Factory className="size-3.5" /> Form
                            </p>
                            <p className="text-sm font-bold text-foreground">{type.form}</p>
                          </div>
                        )}
                        <div className="space-y-1">
                          <p className="text-[11px] font-bold text-black/30 uppercase tracking-widest">Product Family</p>
                          <Link href={`/products/${product!.slug}`} className="text-sm font-bold text-primary hover:underline">
                            {product!.name}
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Description & Features */}
                <div className="rounded-[3rem] bg-white border border-black/5 p-8 lg:p-12 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.05)]">
                  <h3 className="text-2xl font-black font-heading mb-4 text-[#111827]">Technical Overview</h3>
                  <p className="text-lg leading-relaxed text-muted-foreground font-medium mb-10">
                    {type.desc} Supplied by Kartik Metal Alloys with complete mill test certification, dimensional inspection, and export-grade packaging.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary mb-4">Core Features</h4>
                      <ul className="space-y-3">
                        {product!.features.map((f, i) => (
                          <li key={i} className="flex items-center gap-3 text-sm font-bold text-foreground">
                            <CheckCircle className="size-4 text-primary" /> {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary mb-4">Typical Applications</h4>
                      <ul className="space-y-3">
                        {product!.applications.map((a, i) => (
                          <li key={i} className="flex items-center gap-3 text-sm font-bold text-foreground">
                            <CheckCircle className="size-4 text-primary" /> {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Other types in this family */}
                {siblingTypes.length > 0 && (
                  <div className="rounded-[3rem] bg-white border border-black/5 p-8 lg:p-12 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.05)]">
                    <div className="mb-8 flex items-center justify-between">
                      <h3 className="text-2xl font-black font-heading text-[#111827]">More {product!.name} Grades</h3>
                      <Link href={`/products/${product!.slug}`} className="hidden sm:inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-widest text-primary">
                        View All <ArrowRight className="size-3.5" />
                      </Link>
                    </div>
                    <div className="space-y-3">
                      {siblingTypes.slice(0, 6).map((t, i) => (
                        <Link
                          key={i}
                          href={`/products/${product!.slug}/${t.typeSlug}`}
                          className="flex items-center justify-between gap-4 rounded-2xl border border-black/5 bg-neutral-50 p-5 transition-all hover:border-primary/30 hover:bg-neutral-100"
                        >
                          <div>
                            <p className="text-sm font-black text-[#111827]">{t.name}</p>
                            <p className="text-[12px] font-medium text-muted-foreground">{t.grade}</p>
                          </div>
                          <ArrowRight className="size-4 text-primary shrink-0" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Sticky Inquiry Form */}
              <div className="relative">
                <div className="sticky top-32 space-y-6">
                  <div className="relative overflow-hidden rounded-[2.5rem] bg-[#111827] p-8 text-white shadow-2xl">
                    <div className="absolute inset-0 industrial-grid opacity-10" />
                    <div className="relative z-10">
                      <h3 className="font-heading text-2xl font-black mb-2">Request a Quote</h3>
                      <p className="text-sm text-white/50 mb-8">Get pricing and lead time for {type.name}.</p>

                      <form className="space-y-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Full Name</label>
                          <Input className="bg-white/5 border-white/10 text-white placeholder:text-white/30" placeholder="John Doe" />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Email / Phone</label>
                          <Input className="bg-white/5 border-white/10 text-white placeholder:text-white/30" placeholder="you@company.com" />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Requirement</label>
                          <Textarea className="bg-white/5 border-white/10 text-white placeholder:text-white/30" placeholder={`Quantity & sizes needed for ${type.name}`} />
                        </div>
                        <Button className="w-full rounded-xl h-14 bg-primary hover:bg-[#11632F] font-bold uppercase tracking-widest">
                          Submit Inquiry
                        </Button>
                      </form>

                      <div className="mt-8 pt-8 border-t border-white/10 flex flex-col gap-4">
                        <a href="https://wa.me/919022119358" className="flex items-center justify-between group">
                          <div className="flex items-center gap-3">
                            <div className="size-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                              <MessageCircle className="size-5" />
                            </div>
                            <span className="text-sm font-bold">WhatsApp Sales</span>
                          </div>
                          <ArrowUpRight className="size-4 text-white/20 group-hover:text-white transition-colors" />
                        </a>
                        <a href="tel:+912266394496" className="flex items-center justify-between group">
                          <div className="flex items-center gap-3">
                            <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                              <Phone className="size-5" />
                            </div>
                            <span className="text-sm font-bold">Call Technical Team</span>
                          </div>
                          <ArrowUpRight className="size-4 text-white/20 group-hover:text-white transition-colors" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Trust Badges */}
                  <div className="rounded-[2rem] border border-black/5 bg-white p-6 shadow-sm">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="size-12 rounded-2xl bg-neutral-50 flex items-center justify-center text-primary">
                        <ShieldCheck className="size-6" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#111827]">Mill Test Certified</p>
                        <p className="text-[11px] font-medium text-muted-foreground">Every batch, every grade</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="size-12 rounded-2xl bg-neutral-50 flex items-center justify-center text-primary">
                        <Factory className="size-6" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#111827]">ISO 9001:2015</p>
                        <p className="text-[11px] font-medium text-muted-foreground">Rigorous quality audits</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="relative overflow-hidden rounded-[3rem] bg-primary p-12 lg:p-20 text-white">
            <div className="absolute inset-0 industrial-grid opacity-10" />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-12">
              <div className="max-w-2xl">
                <h2 className="font-heading text-4xl font-black leading-tight lg:text-5xl">
                  Need {type.name} in a custom spec?
                </h2>
                <p className="mt-6 text-lg font-medium text-white/80">
                  Our engineering team can assist with specific dimensions, quantities, and technical compliance for your project.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-white px-10 py-5 text-[13px] font-bold uppercase tracking-widest text-primary transition-all hover:scale-105"
                >
                  Consult Engineer
                </Link>
                <Link
                  href={`/quote?product=${product!.slug}`}
                  className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-10 py-5 text-[13px] font-bold uppercase tracking-widest text-white backdrop-blur-md transition-all hover:bg-white/20"
                >
                  Get Bulk Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
