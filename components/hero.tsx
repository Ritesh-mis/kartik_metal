'use client'

import Link from 'next/link'
import { Factory, PhoneCall, ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react'
import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const heroSlides = [
  { src: '/hero/hero-flanges.webp', alt: 'Stainless steel flanges in warehouse' },
  { src: '/hero/hero-pipes.webp', alt: 'Stainless steel pipes stacked in warehouse' },
  { src: '/hero/hero-coils-sheets.webp', alt: 'Steel coils and sheets in warehouse' },
  { src: '/hero/hero-buttweld-fittings.webp', alt: 'Butt weld pipe fittings in warehouse' },
  { src: '/hero/hero-fasteners.webp', alt: 'Steel nuts, bolts and fasteners in warehouse' },
  { src: '/hero/hero-bars.webp', alt: 'Round, hex and square steel bars in warehouse' },
  { src: '/hero/hero-valves-warehouse.jpg', alt: 'Industrial valves and ball valves stacked in warehouse' },
  { src: '/hero/hero-coils-steel-warehouse.jpg', alt: 'Steel coils and round bars stacked in warehouse' },
  { src: '/hero/hero-round-bars-warehouse.jpg', alt: 'Round, square and hex steel bars stacked in warehouse' },
]

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goTo = useCallback((index: number) => {
    setCurrentIndex((index + heroSlides.length) % heroSlides.length)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-[560px] w-full overflow-hidden bg-[#0A0C10] py-20 text-white sm:min-h-[620px] sm:py-24 lg:min-h-[680px] lg:py-28">
      {/* Background slider — fade transition */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          {heroSlides.map((slide, index) => (
            index === currentIndex && (
              <motion.div
                key={slide.src}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
                className="absolute inset-0"
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className="size-full object-cover object-center"
                />
              </motion.div>
            )
          ))}
        </AnimatePresence>
        {/* Lighter overlay + left-side gradient — keeps text legible without hiding the steel products */}
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0C10]/70 via-[#0A0C10]/25 to-transparent" />
      </div>

      {/* Content — 40/60 two column layout */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] items-center px-4 sm:px-5 lg:px-6">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[40%_60%]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Premium Industrial Steel Supplier
            </div>

            <h1 className="font-heading font-extrabold leading-[1.1] tracking-tight uppercase text-[32px] sm:text-4xl lg:text-5xl xl:text-[54px]">
              Engineering <br />
              The Future Of <br />
              <span className="text-primary">Industrial Steel</span>
            </h1>

            <div className="mt-5 h-1 w-16 rounded-full bg-primary" />

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/75 md:text-base font-medium">
              High-quality steel products and solutions for a stronger, sustainable tomorrow. Trusted by government and private sectors since 2010.
            </p>

            <div className="mt-5 flex items-center gap-6">
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-primary" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">ISO 9001:2015</span>
              </div>
              <div className="flex items-center gap-2">
                <Factory className="size-4 text-primary" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">MSME Registered</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 sm:gap-6">
              <Link
                href="/products"
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-primary px-8 py-4 text-[13px] font-bold uppercase tracking-widest text-white transition-all hover:scale-105 hover:bg-[#0a2f73]"
              >
                View Products
                <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/5 px-8 py-4 text-[13px] font-bold uppercase tracking-widest text-white backdrop-blur-md transition-all hover:bg-white hover:text-[#0A0C10]"
              >
                Contact Us
                <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* Right column intentionally empty — image is the full-bleed background,
              cropped/positioned so the warehouse & steel inventory remain visible */}
          <div className="hidden lg:block" />
        </div>
      </div>

      {/* Circular slider arrows */}
      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => goTo(currentIndex - 1)}
        className="absolute left-4 top-1/2 z-20 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-primary/90 text-white shadow-lg backdrop-blur-md transition-all hover:scale-110 hover:bg-primary sm:left-6"
      >
        <ChevronLeft className="size-5" />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => goTo(currentIndex + 1)}
        className="absolute right-4 top-1/2 z-20 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-primary/90 text-white shadow-lg backdrop-blur-md transition-all hover:scale-110 hover:bg-primary sm:right-6"
      >
        <ChevronRight className="size-5" />
      </button>

      {/* Slide indicators */}
      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => goTo(index)}
            className={cn(
              'h-2.5 rounded-full transition-all duration-300',
              index === currentIndex ? 'w-7 bg-primary' : 'w-2.5 bg-white/50 hover:bg-white/80'
            )}
          />
        ))}
      </div>
    </section>
  )
}
