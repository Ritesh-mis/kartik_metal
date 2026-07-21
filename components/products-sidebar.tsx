'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { categoriesList, products } from '@/lib/products'
import { cn } from '@/lib/utils'

interface ProductsSidebarProps {
  /** slug of the product family currently open, if any — keeps its group expanded and highlighted */
  activeProductSlug?: string
  /** typeSlug of the individual grade/type currently open, if any — highlighted in the list */
  activeTypeSlug?: string
  className?: string
}

export function ProductsSidebar({ activeProductSlug, activeTypeSlug, className }: ProductsSidebarProps) {
  // Track which product-family rows are expanded. The family that owns the
  // currently active product/type starts open automatically.
  const [openSlugs, setOpenSlugs] = useState<Set<string>>(
    () => new Set(activeProductSlug ? [activeProductSlug] : [])
  )

  const toggle = (slug: string) => {
    setOpenSlugs((current) => {
      const next = new Set(current)
      if (next.has(slug)) {
        next.delete(slug)
      } else {
        next.add(slug)
      }
      return next
    })
  }

  const categories = categoriesList.filter((c) => c !== 'All Products')

  return (
    <nav className={cn('overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm', className)}>
      {categories.map((category) => {
        const categoryProducts = products.filter((p) => p.category === category)
        if (categoryProducts.length === 0) return null

        return (
          <div key={category} className="border-b border-black/5 last:border-b-0">
            {/* Category header — dark bar */}
            <div className="bg-[#0B1F2A] px-5 py-3.5">
              <span className="text-[12px] font-bold uppercase tracking-[0.15em] text-white">
                {category}
              </span>
            </div>

            {/* Product families within this category */}
            <div>
              {categoryProducts.map((product) => {
                const isOpen = openSlugs.has(product.slug) || activeProductSlug === product.slug
                const isActiveProduct = activeProductSlug === product.slug

                return (
                  <div key={product.slug} className="border-b border-black/5 last:border-b-0">
                    <div
                      className={cn(
                        'flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors',
                        isActiveProduct ? 'bg-primary/10' : 'bg-neutral-50 hover:bg-neutral-100'
                      )}
                    >
                      <Link
                        href={`/products/${product.slug}`}
                        className={cn(
                          'text-[13px] font-bold leading-snug transition-colors hover:text-primary',
                          isActiveProduct ? 'text-primary' : 'text-foreground'
                        )}
                      >
                        {product.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggle(product.slug)}
                        aria-label={isOpen ? `Collapse ${product.name}` : `Expand ${product.name}`}
                        className="flex items-center gap-2 shrink-0"
                      >
                        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary/15 px-1.5 text-[10px] font-bold text-primary">
                          {product.productTypes.length}
                        </span>
                        <ChevronDown
                          className={cn('size-4 text-black/40 transition-transform duration-300', isOpen ? 'rotate-180' : '')}
                        />
                      </button>
                    </div>

                    {isOpen && (
                      <ul className="bg-white py-1.5">
                        {product.productTypes.map((type) => {
                          const isActiveType = activeTypeSlug === type.typeSlug && isActiveProduct
                          return (
                            <li key={type.typeSlug}>
                              <Link
                                href={`/products/${product.slug}/${type.typeSlug}`}
                                className={cn(
                                  'block px-5 py-2 text-[12.5px] font-medium leading-snug transition-colors',
                                  isActiveType
                                    ? 'bg-primary/10 text-primary font-bold'
                                    : 'text-muted-foreground hover:bg-neutral-50 hover:text-primary'
                                )}
                              >
                                {type.name}
                              </Link>
                            </li>
                          )
                        })}
                      </ul>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </nav>
  )
}
