"use client"

import { useState, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Search, ChevronRight, MessageCircle, Phone, Filter, ArrowRight } from "lucide-react"
import { products, categoriesList } from "@/lib/products"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ProductCard } from "@/components/product-card"
import { ProductsSidebar } from "@/components/products-sidebar"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

// Map category names to actual product categories
const categoryMap: Record<string, string[]> = Object.fromEntries(
  categoriesList.filter(c => c !== "All Products").map(c => [c, [c]])
)

// Maps the short `?category=` query values used by the header/homepage links
// to the full category tab names used on this page.
const queryCategoryMap: Record<string, string> = {
  "pipes-tubes": "Pipes & Tubes",
  "butt-welded-fittings": "Butt Welded Fittings",
  "flanges": "Flanges",
  "forged-fittings": "Forged Fittings",
  "fasteners": "Fasteners",
  "plates-sheets": "Plates & Sheets",
  "round-bar-wire": "Round Bar & Wire",
  "perforated-sheets": "Perforated Sheets",
  "electropolished-fittings": "Electropolished Fittings",
  "electropolished-pipe": "Electropolished Pipe",
  "wire-mesh": "Wire Mesh",
  "instrument-fittings": "Instrument Fittings",
  "valves": "Valves",
}

export default function ProductsPage() {
  return (
    <Suspense fallback={null}>
      <ProductsPageContent />
    </Suspense>
  )
}

function ProductsPageContent() {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get("category")
  const initialCategory = (categoryParam && queryCategoryMap[categoryParam]) || "All Products"

  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState(initialCategory)

  useEffect(() => {
    setActiveCategory(initialCategory)
  }, [initialCategory])

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase()) || 
                         product.description.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = activeCategory === "All Products" ||
                          categoryMap[activeCategory]?.includes(product.category) || 
                          product.category === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-[#FBFBFC]">
      {/* Hero Banner */}
      <section className="relative overflow-hidden py-24 text-white lg:py-32">
        <img
          src="/hero-steel.jpg"
          alt="Kartik Metal Alloys product catalogue"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/10" />
        
        <div className="relative z-10 mx-auto max-w-[1320px] px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <nav className="mb-6 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              <ChevronRight className="size-3" />
              <span className="text-primary">Products</span>
            </nav>
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-primary mb-6">Full Catalogue</p>
            <h1 className="font-heading text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">
              Industrial <span className="text-primary italic">Catalogue.</span>
            </h1>
            <p className="mt-8 text-lg leading-relaxed text-white/70 md:text-xl font-medium">
              Explore our comprehensive range of high-performance metal alloys, engineered for precision and durability in the most demanding industrial environments.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search & Filter Section */}
      <section className="sticky top-20 z-30 -mt-12">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="rounded-[2.5rem] bg-white p-4 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.1)] border border-black/5 backdrop-blur-xl">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-6 top-1/2 size-5 -translate-y-1/2 text-black/20" />
                <input
                  type="text"
                  placeholder="Search products (e.g. SS pipe, gate valves)..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-16 w-full rounded-3xl border-none bg-neutral-50 pl-14 pr-6 text-sm font-bold tracking-wide placeholder:text-black/30 focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>

              {/* Categories Desktop */}
              <div className="hidden lg:flex items-center gap-2 overflow-x-auto pb-0">
                {Object.keys(categoryMap).map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={cn(
                      "h-16 px-8 rounded-3xl text-[12px] font-bold uppercase tracking-widest transition-all whitespace-nowrap",
                      activeCategory === category
                        ? "bg-[#111827] text-white shadow-xl"
                        : "bg-neutral-50 text-black/50 hover:bg-neutral-100 hover:text-black"
                    )}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* Mobile Filter Trigger */}
              <div className="flex gap-2 lg:hidden">
                <select
                  value={activeCategory}
                  onChange={(e) => setActiveCategory(e.target.value)}
                  className="h-14 flex-1 rounded-2xl border-none bg-neutral-50 px-6 text-xs font-bold uppercase tracking-widest focus:ring-2 focus:ring-primary/20"
                >
                  {Object.keys(categoryMap).map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Display */}
      <section className="py-24">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
            <aside className="hidden lg:block">
              <div className="sticky top-44 max-h-[calc(100vh-12rem)] overflow-y-auto pr-1">
                <ProductsSidebar />
              </div>
            </aside>

            <div>
          <div className="mb-12 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary mb-2">Portfolio</p>
              <h2 className="font-heading text-3xl font-black text-[#111827]">
                {activeCategory} <span className="text-black/20 font-light ml-2">({filteredProducts.length})</span>
              </h2>
            </div>
          </div>

          <AnimatePresence mode="popLayout">
            {filteredProducts.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-32 rounded-[3rem] bg-white border border-black/5"
              >
                <div className="mx-auto size-20 rounded-full bg-neutral-50 flex items-center justify-center mb-6">
                  <Search className="size-8 text-black/20" />
                </div>
                <h3 className="font-heading text-2xl font-black text-[#111827] mb-2">No results found</h3>
                <p className="text-muted-foreground mb-10 max-w-xs mx-auto font-medium">Try adjusting your search or filters to find what you're looking for.</p>
                <Button 
                  onClick={() => { setSearch(""); setActiveCategory("Pipes & Tubes"); }}
                  className="rounded-full px-8 py-6 h-auto font-bold uppercase tracking-widest"
                >
                  Reset Filters
                </Button>
              </motion.div>
            ) : (
              <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.slug} product={product} index={index} />
                ))}
              </div>
            )}
          </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="pb-24">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="relative overflow-hidden rounded-[3rem] bg-primary p-12 lg:p-20 text-white">
            <div className="absolute inset-0 industrial-grid opacity-10" />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-12">
              <div className="max-w-2xl">
                <h2 className="font-heading text-4xl font-black leading-tight lg:text-5xl">
                  Need a custom technical specification?
                </h2>
                <p className="mt-6 text-lg font-medium text-white/80">
                  Our engineering team can assist you with specific material grades, custom dimensions, and technical compliance for your projects.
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
                  href="/quote"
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
