'use client'

import Link from 'next/link'
import { Phone, MessageCircle, X, ChevronUp } from 'lucide-react'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

export function FloatingCTA() {
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end gap-4">
      {/* Action Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            className="flex flex-col gap-3 mb-2"
          >
            <Link
              href="tel:+919022119358"
              className="flex items-center gap-3 rounded-full bg-white px-6 py-4 shadow-2xl border border-black/5 text-sm font-bold text-foreground group transition-all hover:bg-neutral-50"
            >
              <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Phone className="size-4" />
              </div>
              Call Sales
            </Link>
            <Link
              href="https://wa.me/919022119358"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-full bg-white px-6 py-4 shadow-2xl border border-black/5 text-sm font-bold text-foreground group transition-all hover:bg-neutral-50"
            >
              <div className="size-8 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                <MessageCircle className="size-4" />
              </div>
              WhatsApp
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-3">
        {/* Scroll Top */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              onClick={scrollToTop}
              className="size-14 rounded-full bg-white border border-black/5 shadow-xl flex items-center justify-center text-black/40 hover:text-primary transition-colors"
              aria-label="Scroll to top"
            >
              <ChevronUp className="size-6" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "size-16 rounded-full shadow-2xl flex items-center justify-center text-white transition-all duration-500",
            isOpen ? "bg-[#111827] rotate-90" : "bg-primary hover:scale-105"
          )}
        >
          {isOpen ? <X className="size-7" /> : <MessageCircle className="size-7" />}
        </button>
      </div>
    </div>
  )
}
