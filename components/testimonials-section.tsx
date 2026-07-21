'use client'

import { Star, Quote } from 'lucide-react'
import { motion } from 'framer-motion'

const testimonials = [
  {
    name: 'Rajesh Mehta',
    text: 'Outstanding quality and reliable delivery timelines. Kartik Metal has been our primary supplier for over a decade, consistently meeting our rigorous technical standards.'
  },
  {
    name: 'Mahesh Singhania',
    text: 'The precision of their stainless steel components is remarkable. Their technical team provided invaluable support for our custom high-pressure piping project.'
  },
  {
    name: 'Ramesh Modi',
    text: 'Exceptional corrosion resistance and material traceability. Their products have significantly improved the longevity of our chemical processing infrastructure.'
  }
]

export function TestimonialsSection() {
  return (
    <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 industrial-grid opacity-10" />
      
      <div className="mx-auto max-w-[1320px] px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[11px] font-bold uppercase tracking-[0.3em] text-primary mb-4"
          >
            Client Success
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl font-black text-[#111827] sm:text-5xl lg:text-6xl tracking-tight"
          >
            Trusted by Industrial <span className="text-primary italic">Leaders.</span>
          </motion.h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-[2.5rem] bg-neutral-50 p-10 border border-black/5 transition-all duration-500 hover:bg-white hover:shadow-[0_40px_100px_-30px_rgba(0,0,0,0.1)] hover:-translate-y-2"
            >
              <div className="flex items-center gap-1 mb-8">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="size-4 fill-primary text-primary" />
                ))}
              </div>
              
              <Quote className="absolute top-10 right-10 size-12 text-primary/10 group-hover:text-primary/20 transition-colors" />
              
              <p className="text-[16px] leading-relaxed text-muted-foreground font-medium mb-10 italic">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center gap-4 pt-8 border-t border-black/5">
                <div className="size-12 rounded-2xl bg-white shadow-sm border border-black/5 flex items-center justify-center text-primary font-black text-xl">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-black text-[#111827]">{testimonial.name}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
