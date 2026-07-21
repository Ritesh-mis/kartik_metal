"use client"

import { Factory, Zap, Building, Hospital, Ship, Droplets, ChevronRight, ArrowUpRight } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

const industries = [
  { icon: Droplets, title: "Oil & Gas", image: "/industries/oil-gas.webp", desc: "Specialized pipes and fittings for extreme pressure upstream, midstream, and downstream operations." },
  { icon: Factory, title: "Petrochemicals", image: "/industries/petrochemical.webp", desc: "Corrosion-resistant alloys for high-temperature chemical processing plants and refineries." },
  { icon: Zap, title: "Power Generation", image: "/industries/power-generation.webp", desc: "Heat-resistant materials for critical boiler, turbine, and power plant infrastructure." },
  { icon: Building, title: "Construction", image: "/industries/construction.webp", desc: "High-strength structural steel and custom components for large-scale infrastructure." },
  { icon: Hospital, title: "Pharmaceutical", image: "/industries/pharmaceutical.webp", desc: "High-purity hygienic stainless steel for sterile manufacturing environments." },
  { icon: Ship, title: "Shipbuilding", image: "/industries/shipbuilding.webp", desc: "Marine-grade alloys for vessel construction and offshore energy platforms." },
]

export default function IndustriesPage() {
  return (
    <div className="min-h-screen bg-[#FBFBFC]">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-48 text-white lg:pt-48 lg:pb-64">
        <img
          src="/cta-industrial.jpg"
          alt="Kartik Metal Alloys industrial infrastructure"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/10" />
        
        <div className="relative z-10 mx-auto max-w-[1320px] px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <nav className="mb-6 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              <ChevronRight className="size-3" />
              <span className="text-primary">Industries</span>
            </nav>
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-primary mb-6">Market Expertise</p>
            <h1 className="font-heading text-5xl font-black leading-[1.1] sm:text-7xl lg:text-8xl tracking-tight">
              Global Industrial <span className="text-primary italic">Reach.</span>
            </h1>
            <p className="mt-8 text-lg leading-relaxed text-white/70 md:text-xl font-medium max-w-2xl">
              Delivering high-performance metal alloys to the most demanding industrial sectors worldwide, ensuring reliability where it matters most.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="relative z-20 -mt-32 pb-24">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative flex flex-col overflow-hidden rounded-[3rem] bg-white border border-black/5 premium-shadow transition-all duration-500 hover:-translate-y-2"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={industry.image}
                    alt={industry.title}
                    className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent" />

                  <div className="absolute left-8 top-8 flex h-16 w-16 items-center justify-center rounded-[1.5rem] bg-white/95 text-primary shadow-lg backdrop-blur-sm">
                    <industry.icon className="size-8" />
                  </div>

                  <div className="absolute top-8 right-8 text-4xl font-black text-white/70">
                    0{i + 1}
                  </div>
                </div>

                <div className="relative flex flex-1 flex-col p-10">
                  <h3 className="font-heading text-2xl font-black text-[#111827] mb-4">
                    {industry.title}
                  </h3>

                  <p className="text-[16px] leading-relaxed text-muted-foreground font-medium mb-10">
                    {industry.desc}
                  </p>

                  <Link
                    href="/contact"
                    className="mt-auto inline-flex items-center text-[12px] font-bold uppercase tracking-widest text-primary group/link"
                  >
                    Consulting Services <ArrowUpRight className="ml-2 size-4 transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Custom Solutions CTA */}
          <div className="mt-24 relative overflow-hidden rounded-[2rem] sm:rounded-[4rem] bg-[#111827] p-8 sm:p-12 lg:p-24 text-white">
            <div className="absolute inset-0 industrial-grid opacity-10" />
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10 sm:gap-16">
              <div className="max-w-2xl text-center lg:text-left">
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-primary mb-6">Strategic Partnership</p>
                <h2 className="font-heading text-4xl font-black leading-tight lg:text-6xl tracking-tight mb-8">
                  Need a Custom <br /><span className="text-primary italic">Technical Solution?</span>
                </h2>
                <p className="text-lg font-medium text-white/50 leading-relaxed">
                  We work closely with engineering teams to develop tailored material solutions for complex industrial challenges. From specific alloy compositions to unique dimensions.
                </p>
              </div>
              
              <div className="flex flex-col gap-4 w-full max-w-xs sm:min-w-[280px] sm:w-auto">
                <Link
                  href="/contact"
                  className="flex items-center justify-center rounded-full bg-primary px-10 py-6 text-[13px] font-bold uppercase tracking-widest text-white transition-all hover:scale-105"
                >
                  Contact Technical Team
                </Link>
                <Link
                  href="/products"
                  className="flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-10 py-6 text-[13px] font-bold uppercase tracking-widest text-white backdrop-blur-md transition-all hover:bg-white/10"
                >
                  View Catalogue
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}