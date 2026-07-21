"use client"

import { CheckCircle, Award, Factory, Users, Target, Lightbulb, ShieldCheck, ArrowUpRight, Globe, Zap, ChevronRight } from "lucide-react"
import { CertificatesGallery } from "@/components/certificates-gallery"
import { motion } from "framer-motion"
import Link from "next/link"

const values = [
  { icon: Target, title: "Our Mission", desc: "To engineer and deliver superior quality steel solutions with technical precision and global reliability." },
  { icon: Lightbulb, title: "Our Vision", desc: "To be the premier global partner for high-performance metal alloys in critical industrial infrastructures." },
  { icon: Award, title: "Our Values", desc: "Integrity, innovation, and an unwavering commitment to international quality standards in every supply." },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FBFBFC]">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-48 text-white lg:pt-48 lg:pb-64">
        <img
          src="/about-facility.jpg"
          alt="Kartik Metal Alloys manufacturing facility"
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
              <span className="text-primary">About</span>
            </nav>
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-primary mb-6">Who We Are</p>
            <h1 className="font-heading text-5xl font-black leading-[1.1] sm:text-7xl lg:text-8xl tracking-tight">
              A Name Built on <span className="text-primary italic">Alloys & Accountability.</span>
            </h1>
            <p className="mt-8 text-lg leading-relaxed text-white/70 md:text-xl font-medium max-w-2xl">
              Since 1994, Kartik Metal Alloys has been at the forefront of the industrial steel supply chain, delivering specification-driven solutions for global infrastructures.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="relative z-20 -mt-32 pb-24">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="overflow-hidden rounded-[3rem] bg-white border border-black/5 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.1)]">
            <div className="grid lg:grid-cols-2">
              <div className="p-8 lg:p-20">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary mb-6">Our Legacy</p>
                <h2 className="font-heading text-4xl font-black text-[#111827] sm:text-5xl leading-tight mb-8">
                  Building Excellence Through Decades.
                </h2>
                <div className="space-y-6 text-lg text-muted-foreground font-medium leading-relaxed">
                  <p>
                    Kartik Metal Alloys was founded with a vision to redefine the industrial metal supply landscape. What started as a focused manufacturing unit has evolved into a comprehensive global supply network.
                  </p>
                  <p>
                    Today, we serve critical sectors from Petrochemicals to Aerospace, providing high-performance stainless, carbon, and alloy steel components that power modern industry.
                  </p>
                </div>
                
                <div className="mt-12 grid grid-cols-2 gap-8 pt-12 border-t border-black/5">
                  <div>
                    <p className="text-4xl font-black font-heading text-[#111827]">1994</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-black/30">Established</p>
                  </div>
                  <div>
                    <p className="text-4xl font-black font-heading text-[#111827]">50+</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-black/30">Global Markets</p>
                  </div>
                </div>
              </div>
              <div className="relative h-full min-h-[400px]">
                <img
                  src="/product-featured-1362.webp"
                  alt="Industrial manufacturing"
                  className="absolute inset-0 size-full object-cover"
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-primary mb-4">Core Philosophy</p>
            <h2 className="font-heading text-4xl font-black text-[#111827] sm:text-5xl lg:text-6xl tracking-tight">
              Mission, Vision & <span className="text-primary italic">Principles.</span>
            </h2>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            {values.map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-10 rounded-[2.5rem] bg-white border border-black/5 premium-shadow transition-all hover:-translate-y-2"
              >
                <div className="size-16 rounded-2xl bg-neutral-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors mb-8">
                  <value.icon className="size-8" />
                </div>
                <h3 className="text-xl font-black font-heading text-[#111827] mb-4">{value.title}</h3>
                <p className="text-[15px] font-medium text-muted-foreground leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing Section */}
      <section className="py-24 lg:py-32 bg-[#111827] text-white relative overflow-hidden">
        <div className="absolute inset-0 industrial-grid opacity-10" />
        <div className="mx-auto max-w-[1320px] px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img src="/duplex-butt-welded-fittings.jpg" className="rounded-[2rem] aspect-[4/5] object-cover" />
                  <img src="/product-featured-1376.webp" className="rounded-[2rem] aspect-square object-cover" />
                </div>
                <div className="space-y-4 pt-8">
                  <img src="/alloy-steel-valves.jpg" className="rounded-[2rem] aspect-square object-cover" />
                  <img src="/product-featured-1409.webp" className="rounded-[2rem] aspect-[4/5] object-cover" />
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-primary mb-6">Infrastructure</p>
              <h2 className="font-heading text-4xl font-black sm:text-5xl lg:text-6xl tracking-tight leading-tight mb-8">
                State-of-the-Art <br /><span className="text-primary italic">Facility.</span>
              </h2>
              <p className="text-lg text-white/60 font-medium leading-relaxed mb-10">
                Our manufacturing centers integrate advanced metallurgical testing with precision engineering, ensuring every component adheres to the strictest international protocols.
              </p>
              <ul className="space-y-6">
                {[
                  { icon: ShieldCheck, text: "ISO 9001:2015 Audited Systems" },
                  { icon: Factory, text: "Advanced CNC & Forging Capabilities" },
                  { icon: Globe, text: "Automated Global Dispatch Logistics" },
                  { icon: Zap, text: "24/7 Quality Control Monitoring" }
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-sm font-bold tracking-wide">
                    <div className="size-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                      <item.icon className="size-5" />
                    </div>
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-primary mb-4">Quality Verified</p>
            <h2 className="font-heading text-4xl font-black text-[#111827] sm:text-5xl lg:text-6xl tracking-tight">
              International <span className="text-primary italic">Standards.</span>
            </h2>
          </div>
          
          <div className="p-8 lg:p-16 rounded-[3rem] bg-neutral-50 border border-black/5">
            <CertificatesGallery />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="pb-24">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="relative overflow-hidden rounded-[3rem] bg-primary p-12 lg:p-20 text-white">
            <div className="absolute inset-0 industrial-grid opacity-10" />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-12 text-center lg:text-left">
              <div className="max-w-2xl">
                <h2 className="font-heading text-4xl font-black leading-tight lg:text-5xl">
                  Ready to partner with an industry leader?
                </h2>
                <p className="mt-6 text-lg font-medium text-white/80">
                  Connect with our technical consultants to discuss your project requirements and material specifications.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-white px-10 py-5 text-[13px] font-bold uppercase tracking-widest text-primary transition-all hover:scale-105"
                >
                  Contact Sales
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-10 py-5 text-[13px] font-bold uppercase tracking-widest text-white backdrop-blur-md transition-all hover:bg-white/20"
                >
                  Explore Products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
