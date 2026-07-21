'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { CertificatesGallery } from '@/components/certificates-gallery'
import { motion } from 'framer-motion'

export function CertificationsSection() {
  return (
    <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-primary mb-4">Quality Assurance</p>
            <h2 className="font-heading text-4xl font-black text-[#111827] sm:text-5xl lg:text-6xl tracking-tight">
              Recognized <span className="text-primary italic">Excellence.</span>
            </h2>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-md text-lg text-muted-foreground font-medium"
          >
            We adhere to the highest international quality standards, ensuring every product meets rigorous industrial compliance and testing protocols.
          </motion.p>
        </div>

        <div className="rounded-[3rem] bg-neutral-50 p-8 lg:p-12 border border-black/5">
          <CertificatesGallery />
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/certifications"
            className="group inline-flex items-center gap-3 rounded-full bg-[#111827] px-10 py-5 text-[13px] font-bold uppercase tracking-widest text-white transition-all hover:scale-105"
          >
            All Certifications
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
