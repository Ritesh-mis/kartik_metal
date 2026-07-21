'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ChevronRight, ArrowUpRight, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ProductCardProps {
  product: {
    name: string
    slug: string
    category: string
    image: string
    tagline: string
    materialCategory?: string
  }
  index: number
}

export function ProductCard({ product, index }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.23, 1, 0.32, 1] }}
      className="group relative flex flex-col h-full overflow-hidden rounded-[2rem] bg-white border border-black/5 premium-shadow transition-all duration-500 hover:-translate-y-2"
    >
      {/* Image Container */}
      <div className="relative aspect-[1/1] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        
        {/* Category Badge */}
        <div className="absolute left-6 top-6 z-10">
          <span className="inline-flex items-center rounded-full bg-white/90 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-black backdrop-blur-md">
            {product.category}
          </span>
        </div>

        {/* Action Buttons on Hover */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-end p-8 opacity-0 transition-all duration-500 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0">
          <div className="flex flex-col w-full gap-3">
            <Button
              asChild
              className="w-full rounded-full bg-primary text-[13px] font-bold uppercase tracking-widest text-white hover:bg-[#11632F]"
            >
              <Link href={`/products/${product.slug}`}>
                View Details
              </Link>
            </Button>
            <Button
              variant="outline"
              asChild
              className="w-full rounded-full border-white/40 bg-white/10 text-[13px] font-bold uppercase tracking-widest text-white backdrop-blur-md hover:bg-white/20 hover:border-white"
            >
              <Link href={`/quote?product=${product.slug}`}>
                Request Quote
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-8">
        <div className="mb-4">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/70">
            {product.materialCategory || 'Premium Grade'}
          </span>
          <h3 className="mt-2 font-heading text-xl font-black leading-tight text-foreground transition-colors group-hover:text-primary">
            {product.name}
          </h3>
        </div>
        
        <p className="mb-8 text-sm leading-relaxed text-muted-foreground line-clamp-2 font-medium">
          {product.tagline}
        </p>

        <div className="mt-auto flex items-center justify-between pt-6 border-t border-black/5">
          <Link 
            href={`/products/${product.slug}`}
            className="inline-flex items-center text-[12px] font-bold uppercase tracking-widest text-foreground hover:text-primary transition-colors"
          >
            Learn More <ArrowUpRight className="ml-1.5 size-3.5" />
          </Link>
          <div className="flex gap-2">
            <a 
              href={`https://wa.me/919022119358?text=I'm interested in ${product.name}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-green-50 text-green-600 hover:bg-green-100 transition-colors"
              title="WhatsApp Enquiry"
            >
              <MessageCircle className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
