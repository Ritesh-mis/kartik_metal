'use client'

import { Shield, Award, Truck, Zap, DollarSign, Headphones } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const features = [
  {
    icon: Shield,
    title: 'Premium Quality',
    description: 'All products manufactured to international standards with full quality control and traceability.'
  },
  {
    icon: Award,
    title: 'Certified Systems',
    description: 'ISO 9001:2015 certified and MSME registered, ensuring rigorous compliance at every stage.'
  },
  {
    icon: Truck,
    title: 'Global Logistics',
    description: 'Efficient worldwide delivery with secure export-grade packaging and customs coordination.'
  },
  {
    icon: Zap,
    title: 'Precision Ready',
    description: 'Extensive inventory and optimized production cycles for rapid response to project demands.'
  },
  {
    icon: DollarSign,
    title: 'Value Engineering',
    description: 'Competitive pricing strategies that deliver superior quality without compromising on project budget.'
  },
  {
    icon: Headphones,
    title: 'Expert Support',
    description: 'Dedicated technical team providing 24/7 consultation and post-delivery industrial support.'
  }
]

export function WhyChooseUs() {
  return (
    <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 industrial-grid opacity-20" />
      
      <div className="mx-auto max-w-[1320px] px-6 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-primary mb-4">Industrial Advantage</p>
            <h2 className="font-heading text-4xl font-black text-[#111827] sm:text-5xl lg:text-6xl tracking-tight">
              Why Global Enterprises <span className="text-primary italic">Trust Us.</span>
            </h2>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-md text-lg text-muted-foreground font-medium"
          >
            We bridge the gap between engineering requirements and material supply with a focus on quality, speed, and technical precision.
          </motion.p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-[2.5rem] bg-neutral-50 p-10 border border-black/5 transition-all duration-500 hover:bg-white hover:shadow-[0_40px_100px_-30px_rgba(0,0,0,0.1)] hover:-translate-y-2"
            >
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm border border-black/5 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                <feature.icon className="size-8" />
              </div>
              <h3 className="mb-4 font-heading text-xl font-black text-[#111827]">
                {feature.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-muted-foreground font-medium">
                {feature.description}
              </p>
              
              {/* Corner accent */}
              <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="size-2 rounded-full bg-primary" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
