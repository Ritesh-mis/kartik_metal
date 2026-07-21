'use client'

import Link from 'next/link'
import { ArrowRight, Factory, Droplets, Zap, Building, Hospital, Ship, ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'

const industries = [
  {
    name: 'Oil & Gas',
    icon: Droplets,
    image: '/industries/oil-gas.webp',
    desc: 'Specialized pipes and fittings for extreme pressure upstream and downstream operations.'
  },
  {
    name: 'Petrochemical',
    icon: Factory,
    image: '/industries/petrochemical.webp',
    desc: 'Corrosion-resistant alloys for high-temperature chemical processing and refineries.'
  },
  {
    name: 'Power Generation',
    icon: Zap,
    image: '/industries/power-generation.webp',
    desc: 'Heat-resistant materials for critical boiler, turbine, and plant infrastructure.'
  },
  {
    name: 'Construction',
    icon: Building,
    image: '/industries/construction.webp',
    desc: 'High-strength structural steel and custom components for large-scale infrastructure.'
  },
  {
    name: 'Pharmaceutical',
    icon: Hospital,
    image: '/industries/pharmaceutical.webp',
    desc: 'High-purity hygienic stainless steel for sterile manufacturing environments.'
  },
  {
    name: 'Shipbuilding',
    icon: Ship,
    image: '/industries/shipbuilding.webp',
    desc: 'Marine-grade alloys for vessel construction and offshore energy platforms.'
  }
]

export function IndustriesSection() {
  return (
    <section className="py-24 lg:py-32 bg-[#FBFBFC] relative overflow-hidden">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12 mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-primary mb-4">Market Sectors</p>
            <h2 className="font-heading text-4xl font-black text-[#111827] sm:text-5xl lg:text-6xl tracking-tight">
              Powering Critical <span className="text-primary italic">Industries.</span>
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link
              href="/industries"
              className="group inline-flex items-center gap-3 rounded-full bg-[#111827] px-8 py-4 text-[13px] font-bold uppercase tracking-widest text-white transition-all hover:scale-105"
            >
              All Industries
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </motion.div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative flex flex-col overflow-hidden rounded-[2.5rem] bg-white border border-black/5 transition-all duration-500 hover:shadow-[0_40px_100px_-30px_rgba(0,0,0,0.1)] hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={industry.image}
                  alt={industry.name}
                  className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent" />

                <div className="absolute left-6 top-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/95 text-primary shadow-lg backdrop-blur-sm">
                  <industry.icon className="size-7" />
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-10">
                <h3 className="mb-4 font-heading text-xl font-black text-[#111827]">
                  {industry.name}
                </h3>
                <p className="mb-8 text-[15px] leading-relaxed text-muted-foreground font-medium">
                  {industry.desc}
                </p>

                <Link
                  href="/industries"
                  className="mt-auto inline-flex items-center text-[12px] font-bold uppercase tracking-widest text-primary transition-all group-hover:translate-x-1"
                >
                  Learn More <ArrowRight className="ml-2 size-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
