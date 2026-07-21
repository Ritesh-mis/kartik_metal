'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

const faqs = [
  {
    question: 'What types of steel products do you manufacture?',
    answer: 'We manufacture and supply a wide range of steel products including stainless steel, carbon steel, alloy steel, duplex steel, super duplex steel, nickel alloys, copper nickel, inconel, incoloy, monel, hastelloy, and titanium products in various forms like pipes, tubes, plates, sheets, coils, flanges, fittings, fasteners, valves, and more.'
  },
  {
    question: 'Do you provide mill test certificates?',
    answer: 'Yes, all our products come with EN 10204 3.1 mill test certificates. We can also provide EN 10204 3.2 certificates and third-party inspection reports upon request at an additional cost.'
  },
  {
    question: 'What is your delivery time?',
    answer: 'We maintain a large ready stock of most products for immediate delivery. For custom requirements, delivery time depends on the product type and quantity. We always strive to meet our customers\' delivery schedules.'
  },
  {
    question: 'Do you export internationally?',
    answer: 'Yes, we export to over 50 countries worldwide. We have extensive experience in international shipping and can handle all export documentation and logistics for you.'
  },
  {
    question: 'Can you provide custom sizes and grades?',
    answer: 'Yes, we can manufacture custom sizes, grades, and specifications as per customer requirements. Please contact us with your specific needs.'
  }
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-20 md:py-28 bg-secondary/30">
      <div className="mx-auto max-w-4xl px-5">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="eyebrow">FAQ</p>
          <h2 className="section-heading mt-4">
            Frequently Asked Questions
          </h2>
          <p className="section-copy mt-4">
            Find answers to commonly asked questions about our products and services
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <div
                key={faq.question}
                className={cn(
                  'steel-panel rounded-2xl overflow-hidden transition-colors',
                  isOpen && 'ring-1 ring-primary/20'
                )}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-5 p-6 text-left"
                >
                  <span
                    className={cn(
                      'flex size-9 shrink-0 items-center justify-center rounded-full text-[13px] font-black transition-colors',
                      isOpen ? 'bg-primary text-white' : 'bg-primary/10 text-primary'
                    )}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <span className="flex-1 font-heading text-base md:text-lg font-bold text-foreground">
                    {faq.question}
                  </span>

                  <span
                    className={cn(
                      'flex size-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
                      isOpen
                        ? 'rotate-45 border-primary bg-primary text-white'
                        : 'border-border text-primary'
                    )}
                  >
                    <Plus className="size-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pl-[4.75rem]">
                        <p className="section-copy !text-[15px] leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
