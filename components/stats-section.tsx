'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useSpring, useTransform } from 'framer-motion'

const stats = [
  { value: '30+', label: 'Years Experience' },
  { value: '1000+', label: 'Products' },
  { value: '5000+', label: 'Happy Clients' },
  { value: '50+', label: 'Countries Served' }
]

function Counter({ target }: { target: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })
  
  const numericValue = parseInt(target.replace(/[^0-9]/g, ''))
  const suffix = target.replace(/[0-9]/g, '')

  const spring = useSpring(0, {
    mass: 1,
    stiffness: 40,
    damping: 20,
  })

  const display = useTransform(spring, (current) => 
    Math.round(current).toLocaleString()
  )

  useEffect(() => {
    if (isInView) {
      spring.set(numericValue)
    }
  }, [isInView, numericValue, spring])

  return (
    <span ref={ref} className="font-heading text-5xl md:text-7xl font-black text-white">
      <motion.span>{display}</motion.span>
      <span className="text-primary">{suffix}</span>
    </span>
  )
}

export function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-[#111827] py-24 lg:py-32">
      <div className="absolute inset-0 industrial-grid opacity-10" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="relative z-10 mx-auto max-w-[1320px] px-6">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative text-center lg:text-left"
            >
              <div className="mb-4 inline-block lg:block">
                <Counter target={stat.value} />
              </div>
              <p className="text-[12px] font-bold uppercase tracking-[0.25em] text-white/40">
                {stat.label}
              </p>
              
              {/* Decorative line */}
              <div className="mt-6 h-0.5 w-12 bg-primary/30 mx-auto lg:mx-0" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
