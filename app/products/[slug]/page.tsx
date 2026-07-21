"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter, useSearchParams } from "next/navigation"
import { products, getProduct, getRelatedProducts } from "@/lib/products"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ProductCard } from "@/components/product-card"
import { ProductsSidebar } from "@/components/products-sidebar"
import {
  ArrowLeft,
  Download,
  ChevronRight,
  CheckCircle,
  MessageCircle,
  Phone,
  Mail,
  Share2,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
  ShieldCheck,
  Factory,
  Globe,
  Award,
  ArrowUpRight,
  FileText,
  Info,
  ArrowRight
} from "lucide-react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedType, setSelectedType] = useState<number | null>(null)
  const [activeTab, setActiveTab] = useState("overview")
  const [isScrolled, setIsScrolled] = useState(false)

  const product = getProduct(params.slug as string)
  const relatedProducts = getRelatedProducts(params.slug as string)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 400)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (!product) {
      router.push("/products")
    }
  }, [product, router])

  if (!product) return null

  const tabs = [
    { id: "overview", label: "Overview", icon: Info },
    { id: "types", label: "Types & Sizes", icon: FileText },
    { id: "specifications", label: "Specifications", icon: FileText },
    { id: "technical", label: "Technical Data", icon: ShieldCheck },
    { id: "chemical", label: "Composition", icon: Factory },
  ]

  return (
    <div className="min-h-screen bg-[#FBFBFC]">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#111827] pt-32 pb-48 text-white lg:pt-40 lg:pb-64">
        <img
          src="/hero-steel.jpg"
          alt={product.name}
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/10" />
        <div className="absolute inset-0 opacity-20 industrial-grid" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#111827]" />
        
        <div className="relative z-10 mx-auto max-w-[1320px] px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <nav className="mb-8 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              <ChevronRight className="size-3" />
              <Link href="/products" className="hover:text-primary transition-colors">Catalogue</Link>
              <ChevronRight className="size-3" />
              <span className="text-primary">{product.name}</span>
            </nav>
            
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-primary backdrop-blur-md mb-6">
              <ShieldCheck className="size-3.5" />
              {product.materialCategory}
            </div>
            
            <h1 className="font-heading text-5xl font-black leading-[1.1] sm:text-6xl lg:text-7xl tracking-tight">
              {product.name}
            </h1>
            <p className="mt-8 text-lg leading-relaxed text-white/60 md:text-xl font-medium max-w-2xl">
              {product.tagline}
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
                <ProductsSidebar activeProductSlug={product.slug} />
              </div>
            </aside>

            <div className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">
            {/* Left Column: Gallery & Details */}
            <div className="space-y-8">
              {/* Main Product Display */}
              <div className="overflow-hidden rounded-[3rem] bg-white border border-black/5 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.1)]">
                <div className="grid lg:grid-cols-[1fr_auto]">
                  {/* Gallery */}
                  <div className="p-4 lg:p-8">
                    <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-neutral-50 border border-black/5">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={selectedType !== null ? `type-${selectedType}` : selectedImage}
                          src={selectedType !== null && product.productTypes[selectedType].image 
                            ? product.productTypes[selectedType].image 
                            : product.gallery[selectedImage]}
                          alt={product.name}
                          initial={{ opacity: 0, scale: 1.05 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.5 }}
                          className="size-full object-cover"
                        />
                      </AnimatePresence>
                    </div>
                    
                    {/* Thumbnails */}
                    {product.gallery.length > 1 && (
                      <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
                        {product.gallery.map((image, index) => (
                          <button
                            key={index}
                            onClick={() => setSelectedImage(index)}
                            className={cn(
                              "relative size-20 shrink-0 overflow-hidden rounded-2xl border-2 transition-all",
                              selectedImage === index ? "border-primary shadow-lg" : "border-transparent opacity-60 hover:opacity-100"
                            )}
                          >
                            <img src={image} alt="" className="size-full object-cover" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Quick Info Sidebar (Internal) */}
                  <div className="w-full border-t border-black/5 lg:w-80 lg:border-l lg:border-t-0 bg-neutral-50/50 p-8">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/60 mb-6">Key Specifications</p>
                    <div className="space-y-6">
                      {product.specifications.slice(0, 4).map((spec, i) => (
                        <div key={i} className="space-y-1">
                          <p className="text-[11px] font-bold text-black/30 uppercase tracking-widest">{spec.label}</p>
                          <p className="text-sm font-bold text-foreground">{spec.value}</p>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-12 pt-8 border-t border-black/10">
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/60 mb-4">Downloads</p>
                      {product.downloads.map((dl, i) => (
                        <a
                          key={i}
                          href="/downloads/Kartik-Metal-Alloys-Catalogue.pdf"
                          download="Kartik-Metal-Alloys-Catalogue.pdf"
                          className="group flex items-center justify-between w-full rounded-2xl bg-white p-4 border border-black/5 hover:border-primary/20 transition-all shadow-sm"
                        >
                          <div className="flex items-center gap-3">
                            <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                              <Download className="size-5" />
                            </div>
                            <div className="text-left">
                              <p className="text-[12px] font-bold">{dl.label}</p>
                              <p className="text-[10px] font-medium text-black/30">{dl.size}</p>
                            </div>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Tabs Content */}
              <div className="rounded-[1.75rem] sm:rounded-[3rem] bg-white border border-black/5 p-5 sm:p-8 lg:p-12 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.05)]">
                <div className="flex flex-wrap gap-2 border-b border-black/5 mb-8 sm:mb-10 pb-4">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={cn(
                        "flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-[11px] sm:text-[12px] font-bold uppercase tracking-wide sm:tracking-widest transition-all",
                        activeTab === tab.id 
                          ? "bg-[#111827] text-white shadow-xl" 
                          : "text-black/40 hover:text-black hover:bg-neutral-50"
                      )}
                    >
                      <tab.icon className="size-3.5 sm:size-4" />
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="prose prose-neutral max-w-none">
                  {activeTab === "overview" && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                      <div>
                        <h3 className="text-2xl font-black font-heading mb-4 text-[#111827]">Industrial Overview</h3>
                        <p className="text-lg leading-relaxed text-muted-foreground font-medium">
                          {product.overview}
                        </p>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-8 pt-8">
                        <div>
                          <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary mb-4">Core Features</h4>
                          <ul className="space-y-3">
                            {product.features.map((f, i) => (
                              <li key={i} className="flex items-center gap-3 text-sm font-bold text-foreground">
                                <CheckCircle className="size-4 text-primary" /> {f}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary mb-4">Key Advantages</h4>
                          <ul className="space-y-3">
                            {product.advantages.map((a, i) => (
                              <li key={i} className="flex items-center gap-3 text-sm font-bold text-foreground">
                                <CheckCircle className="size-4 text-primary" /> {a}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "types" && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                      <div>
                        <h3 className="text-2xl font-black font-heading mb-2 text-[#111827]">Available Types &amp; Sizes</h3>
                        <p className="text-sm leading-relaxed text-muted-foreground font-medium">
                          {product.name} is supplied across the following grades, each manufactured to its governing standard and available in the size range and form listed below. Click a type to view its image.
                        </p>
                      </div>
                      <div className="space-y-4">
                        {product.productTypes.map((t, i) => (
                          <Link
                            key={i}
                            href={`/products/${product.slug}/${t.typeSlug}`}
                            onMouseEnter={() => setSelectedType(i)}
                            className={cn(
                              "block rounded-2xl border p-6 transition-all",
                              selectedType === i
                                ? "border-primary bg-primary/5 shadow-lg"
                                : "border-black/5 bg-neutral-50 hover:border-primary/30 hover:bg-neutral-100"
                            )}
                          >
                            <div className="flex items-center justify-between gap-3 mb-3">
                              <h4 className="text-base font-black text-[#111827]">{t.name}</h4>
                              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-widest text-primary">
                                View Details <ArrowRight className="size-3.5" />
                              </span>
                            </div>
                            <div className="flex flex-wrap items-center gap-3 mb-3">
                              <span className={cn(
                                "px-4 py-1.5 rounded-xl text-[12px] font-bold",
                                selectedType === i ? "bg-primary text-white" : "bg-[#111827] text-white"
                              )}>{t.grade}</span>
                              {t.standard && <span className="text-[11px] font-bold uppercase tracking-widest text-primary/70">{t.standard}</span>}
                            </div>
                            <div className="grid gap-4 sm:grid-cols-2 mb-3">
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/30 mb-1">Size Range</p>
                                <p className="text-sm font-bold text-foreground">
                                  {Array.isArray(t.sizes) ? t.sizes.join(", ") : t.sizes}
                                </p>
                              </div>
                              {t.form && (
                                <div>
                                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/30 mb-1">Form</p>
                                  <p className="text-sm font-bold text-foreground">{t.form}</p>
                                </div>
                              )}
                            </div>
                            <p className="text-sm leading-relaxed text-muted-foreground font-medium">{t.desc}</p>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "specifications" && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid gap-4 sm:grid-cols-2">
                      {product.specifications.map((spec, i) => (
                        <div key={i} className="flex items-center justify-between p-5 rounded-2xl bg-neutral-50 border border-black/5">
                          <span className="text-[11px] font-bold uppercase tracking-widest text-black/40">{spec.label}</span>
                          <span className="text-sm font-bold text-foreground">{spec.value}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                  
                  {activeTab === "technical" && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                       <div className="grid gap-8 sm:grid-cols-2">
                        <div>
                          <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary mb-4">Material Grades</h4>
                          <div className="flex flex-wrap gap-2">
                            {product.materialGrades.map((g, i) => (
                              <span key={i} className="px-4 py-2 rounded-xl bg-neutral-100 text-[12px] font-bold text-foreground">
                                {g}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary mb-4">International Standards</h4>
                          <div className="flex flex-wrap gap-2">
                            {product.standards.map((s, i) => (
                              <span key={i} className="px-4 py-2 rounded-xl border border-black/5 text-[12px] font-bold text-foreground">
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "chemical" && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      {/* Mobile: stacked cards */}
                      <div className="sm:hidden space-y-2">
                        {product.chemicalComposition.length > 0 ? product.chemicalComposition.map((c, i) => (
                          <div key={i} className="rounded-xl border border-black/5 overflow-hidden">
                            <div className="bg-[#111827] text-white px-4 py-2.5">
                              <span className="text-sm font-bold">{c.element}</span>
                            </div>
                            <div className="grid grid-cols-2 divide-x divide-black/5">
                              <div className="px-4 py-3">
                                <p className="text-[9px] font-bold uppercase tracking-widest text-black/30 mb-0.5">Min (%)</p>
                                <p className="text-sm font-medium text-muted-foreground">{c.min || '-'}</p>
                              </div>
                              <div className="px-4 py-3">
                                <p className="text-[9px] font-bold uppercase tracking-widest text-black/30 mb-0.5">Max (%)</p>
                                <p className="text-sm font-medium text-muted-foreground">{c.max || '-'}</p>
                              </div>
                            </div>
                          </div>
                        )) : (
                          <div className="p-8 text-center text-black/20 font-bold italic text-sm rounded-xl border border-black/5">
                            Contact our technical team for detailed composition data.
                          </div>
                        )}
                      </div>

                      {/* Tablet & up: table */}
                      <div className="hidden sm:block overflow-x-auto rounded-2xl border border-black/5">
                        <table className="w-full min-w-[420px] text-left text-sm">
                          <thead className="bg-[#111827] text-white">
                            <tr>
                              <th className="p-4 uppercase tracking-widest text-[10px]">Element</th>
                              <th className="p-4 uppercase tracking-widest text-[10px]">Min (%)</th>
                              <th className="p-4 uppercase tracking-widest text-[10px]">Max (%)</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-black/5">
                            {product.chemicalComposition.length > 0 ? product.chemicalComposition.map((c, i) => (
                              <tr key={i} className="hover:bg-neutral-50 transition-colors">
                                <td className="p-4 font-bold">{c.element}</td>
                                <td className="p-4 text-muted-foreground font-medium">{c.min || '-'}</td>
                                <td className="p-4 text-muted-foreground font-medium">{c.max || '-'}</td>
                              </tr>
                            )) : (
                              <tr>
                                <td colSpan={3} className="p-12 text-center text-black/20 font-bold italic">Contact our technical team for detailed composition data.</td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Sticky Inquiry Form */}
            <div className="relative">
              <div className="sticky top-32 space-y-6">
                <div className="rounded-[2.5rem] bg-[#111827] p-8 text-white shadow-2xl overflow-hidden relative">
                  <div className="absolute inset-0 industrial-grid opacity-10" />
                  <div className="relative z-10">
                    <h3 className="font-heading text-2xl font-black mb-2">Instant Quote</h3>
                    <p className="text-sm text-white/50 mb-8">Receive a technical quote within 24 hours.</p>
                    
                    <form className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1">Full Name</label>
                        <Input className="bg-white/5 border-white/10 text-white rounded-xl h-12 focus:ring-primary/50" placeholder="John Doe" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1">Email Address</label>
                        <Input className="bg-white/5 border-white/10 text-white rounded-xl h-12 focus:ring-primary/50" placeholder="john@company.com" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1">Requirements</label>
                        <Textarea className="bg-white/5 border-white/10 text-white rounded-xl min-h-[120px] focus:ring-primary/50" placeholder="Quantity, grade, dimensions..." />
                      </div>
                      <Button className="w-full rounded-xl h-14 bg-primary hover:bg-[#11632F] text-sm font-bold uppercase tracking-widest shadow-xl shadow-primary/20">
                        Submit Inquiry
                      </Button>
                    </form>

                    <div className="mt-8 pt-8 border-t border-white/10 flex flex-col gap-4">
                      <a href="https://wa.me/919022119358" className="flex items-center justify-between group">
                        <div className="flex items-center gap-3">
                          <div className="size-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                            <MessageCircle className="size-5" />
                          </div>
                          <span className="text-sm font-bold">WhatsApp Sales</span>
                        </div>
                        <ArrowUpRight className="size-4 text-white/20 group-hover:text-primary transition-colors" />
                      </a>
                      <a href="tel:+912266394496" className="flex items-center justify-between group">
                        <div className="flex items-center gap-3">
                          <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                            <Phone className="size-5" />
                          </div>
                          <span className="text-sm font-bold">Call Technical Team</span>
                        </div>
                        <ArrowUpRight className="size-4 text-white/20 group-hover:text-primary transition-colors" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="rounded-[2rem] border border-black/5 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="size-12 rounded-2xl bg-neutral-50 flex items-center justify-center text-primary">
                      <Globe className="size-6" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#111827]">Global Dispatch</p>
                      <p className="text-[11px] font-medium text-muted-foreground">Doorstep export delivery</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="size-12 rounded-2xl bg-neutral-50 flex items-center justify-center text-primary">
                      <Award className="size-6" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#111827]">ISO Certified</p>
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

      {/* Related Products */}
      <section className="py-24 border-t border-black/5">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary mb-2">Explore More</p>
              <h2 className="font-heading text-4xl font-black text-[#111827]">Related Solutions</h2>
            </div>
            <Link href="/products" className="inline-flex items-center text-[12px] font-bold uppercase tracking-widest text-primary group">
              View All Products <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((p, index) => (
              <ProductCard key={p.slug} product={p} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white border-y border-black/5">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl font-black text-[#111827] mb-4">Product FAQs</h2>
            <p className="text-lg text-muted-foreground font-medium">Common questions regarding technical specs and material grades.</p>
          </div>
          
          <div className="space-y-4">
            {product.faqs.map((faq, i) => (
              <div key={i} className="rounded-3xl border border-black/5 bg-neutral-50 p-8">
                <h4 className="text-[15px] font-black text-[#111827] mb-3">{faq.question}</h4>
                <p className="text-sm leading-relaxed text-muted-foreground font-medium">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
