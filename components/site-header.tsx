'use client'

import { type KeyboardEvent, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Menu, X, ChevronRight, Phone, Mail, ArrowUpRight, MapPin, ShieldCheck, FileText, ArrowDown } from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12.05 2C6.51 2 2 6.477 2 12c0 1.822.483 3.53 1.323 5.014L2 22l5.146-1.302A9.994 9.994 0 0 0 12.05 22C17.59 22 22 17.523 22 12S17.59 2 12.05 2zm0 18.18a8.13 8.13 0 0 1-4.15-1.14l-.298-.177-3.079.78.82-3.006-.194-.31A8.116 8.116 0 0 1 3.87 12c0-4.518 3.671-8.18 8.18-8.18 4.51 0 8.18 3.662 8.18 8.18 0 4.518-3.67 8.18-8.18 8.18z" />
    </svg>
  )
}

// lucide-react (this project's version) does not export an Instagram icon,
// so it's defined locally as a lightweight inline SVG instead.
function Instagram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
      <path d="M16 11.37a4 4 0 1 1-7.914 1.174 4 4 0 0 1 7.914-1.174z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isProductsOpen, setIsProductsOpen] = useState(false)
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false)
  const [headerHeight, setHeaderHeight] = useState(0)
  const headerRef = useRef<HTMLElement | null>(null)
  const productsMenuRef = useRef<HTMLDivElement | null>(null)
  const productsTriggerRef = useRef<HTMLButtonElement | null>(null)
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const closeDelay = 200

  // Measures the header's real rendered height so the spacer below can hold
  // its place in the page flow. Using fixed positioning (rather than relying
  // on `sticky`, which silently breaks under an ancestor with overflow or a
  // transform) guarantees the header can never be hidden or scrolled away —
  // matching how Apple, Amazon, Tata Steel and JSW Steel implement theirs.
  useEffect(() => {
    const node = headerRef.current
    if (!node) return

    const updateHeight = () => setHeaderHeight(node.offsetHeight)
    updateHeight()

    const resizeObserver = new ResizeObserver(updateHeight)
    resizeObserver.observe(node)
    window.addEventListener('resize', updateHeight)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', updateHeight)
    }
  }, [isMenuOpen])

  useEffect(() => {
    let ticking = false

    const evaluateScroll = () => {
      ticking = false
      // Hysteresis band (enter at 64px, exit at 32px) prevents the
      // isScrolled state from flapping back and forth — and the header
      // from visibly "shaking" — when the user's scroll position hovers
      // right around a single threshold value.
      setIsScrolled((current) => {
        const y = window.scrollY
        if (!current && y > 64) return true
        if (current && y < 32) return false
        return current
      })
    }

    const handleScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(evaluateScroll)
      }
    }

    // Set initial state on mount (e.g. page loaded mid-scroll / restored position)
    evaluateScroll()

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current)
      }
    }
  }, [])

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node
      if (!headerRef.current?.contains(target)) {
        setIsProductsOpen(false)
        setIsMobileProductsOpen(false)
        setIsMenuOpen(false)
      }
    }

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMenuOpen(false)
        setIsMobileProductsOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('resize', handleResize)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const productCategories = [
    { name: 'Pipes & Tubes', href: '/products?category=pipes-tubes', description: 'Seamless and ERW industrial pipes' },
    { name: 'Buttweld Fittings', href: '/products?category=butt-welded-fittings', description: 'Elbows, Tees, Reducers & Caps' },
    { name: 'Forged Fittings', href: '/products?category=forged-fittings', description: 'High-pressure threaded fittings' },
    { name: 'Flanges', href: '/products?category=flanges', description: 'Industrial grade pipe connections' },
    { name: 'Valves', href: '/products?category=valves', description: 'Precision flow control solutions' },
    { name: 'Fasteners', href: '/products?category=fasteners', description: 'Nuts, bolts and heavy fixings' },
    { name: 'Sheets, Plates & Coils', href: '/products?category=plates-sheets', description: 'Custom cut metal flatware' },
    { name: 'Rods, Bars & Wire', href: '/products?category=round-bar-wire', description: 'Structural and precision bars' },
  ]

  const navLinks = [
    { name: 'About', href: '/about' },
    { name: 'Industries', href: '/industries' },
    { name: 'Certifications', href: '/certifications' },
    { name: 'Contact', href: '/contact' },
  ]

  const clearCloseTimeout = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
  }

  const openProductsMenu = () => {
    clearCloseTimeout()
    setIsProductsOpen(true)
  }

  const scheduleProductsClose = () => {
    clearCloseTimeout()
    closeTimeoutRef.current = setTimeout(() => {
      setIsProductsOpen(false)
    }, closeDelay)
  }

  const focusProductItem = (index: number) => {
    const items = productsMenuRef.current?.querySelectorAll<HTMLAnchorElement>('[data-product-menu-item="true"]')
    if (!items?.length) {
      return
    }

    const targetIndex = (index + items.length) % items.length
    items[targetIndex]?.focus()
  }

  const handleProductsTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    switch (event.key) {
      case 'ArrowDown':
      case 'Enter':
      case ' ':
        event.preventDefault()
        openProductsMenu()
        requestAnimationFrame(() => focusProductItem(0))
        break
      case 'ArrowUp':
        event.preventDefault()
        openProductsMenu()
        requestAnimationFrame(() => focusProductItem(productCategories.length - 1))
        break
      case 'Escape':
        event.preventDefault()
        setIsProductsOpen(false)
        break
    }
  }

  const handleProductsItemKeyDown = (event: KeyboardEvent<HTMLAnchorElement>, index: number) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        focusProductItem(index + 1)
        break
      case 'ArrowUp':
        event.preventDefault()
        focusProductItem(index - 1)
        break
      case 'Home':
        event.preventDefault()
        focusProductItem(0)
        break
      case 'End':
        event.preventDefault()
        focusProductItem(productCategories.length - 1)
        break
      case 'Escape':
        event.preventDefault()
        setIsProductsOpen(false)
        productsTriggerRef.current?.focus()
        break
    }
  }

  const toggleMobileMenu = () => {
    setIsMenuOpen((current) => {
      const next = !current
      if (!next) {
        setIsMobileProductsOpen(false)
      }
      return next
    })
  }

  const closeMobileMenu = () => {
    setIsMenuOpen(false)
    setIsMobileProductsOpen(false)
  }

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          'fixed inset-x-0 top-0 z-[9999] w-full border-b border-black/5 bg-white transition-all duration-500',
          isScrolled
            ? 'shadow-[0_12px_30px_-8px_rgba(0,0,0,0.18)]'
            : 'shadow-[0_2px_12px_-4px_rgba(0,0,0,0.06)]'
        )}
      >
      {/* Top information bar — slim, single line */}
      <div className="hidden md:block bg-[#0B3D91] text-white">
        <div className="mx-auto flex h-8 max-w-[1320px] items-center justify-between px-5 sm:px-8 text-[11px] font-medium tracking-wide">
          <span className="flex items-center gap-1.5">
            <MapPin className="size-3 shrink-0" />
            Mumbai, Maharashtra, India
          </span>
          <div className="flex items-center gap-5">
            <Link href="mailto:kartikmetal923@gmail.com" className="flex items-center gap-1.5 transition-colors hover:text-blue-200">
              <Mail className="size-3" />
              kartikmetal923@gmail.com
            </Link>
            <Link href="tel:+912266394496" className="flex items-center gap-1.5 transition-colors hover:text-blue-200">
              <Phone className="size-3" />
              +91 22 6639 4496
            </Link>
            <span className="flex items-center gap-3 border-l border-white/20 pl-4">
              <Link
                href="https://wa.me/919022119358"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                className="transition-colors hover:text-blue-200"
              >
                <WhatsAppIcon className="size-3.5" />
              </Link>
              <Link
                href="https://www.instagram.com/kartik_metal_alloys?igsh=MTBwMDloa2g2M3FmNw=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                className="transition-colors hover:text-blue-200"
              >
                <Instagram className="size-3.5" />
              </Link>
            </span>
          </div>
        </div>
      </div>

      {/* Main nav — single row: logo + links + CTA */}
      <div className="mx-auto flex h-16 w-full max-w-[1320px] items-center gap-6 px-5 sm:px-8 sm:h-20">
        <BrandLogo
          priority
          className="h-10 w-auto shrink-0 sm:h-12"
          imageClassName="object-contain"
        />

        <nav className="hidden items-center gap-6 lg:flex">
          <Link
            href="/"
            className="group relative text-[13px] font-semibold uppercase tracking-[0.08em] text-foreground transition-colors hover:text-primary"
          >
            Home
            <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full" />
          </Link>

          <div
            className="relative"
            onMouseEnter={openProductsMenu}
            onMouseLeave={scheduleProductsClose}
          >
            <button
              ref={productsTriggerRef}
              type="button"
              className="group relative flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-foreground transition-colors hover:text-primary"
              onClick={() => setIsProductsOpen(!isProductsOpen)}
              onKeyDown={handleProductsTriggerKeyDown}
            >
              Products
              <ChevronRight className={cn("size-4 transition-transform duration-300", isProductsOpen ? "rotate-90" : "")} />
              <span className={cn("absolute -bottom-1.5 left-0 h-0.5 bg-primary transition-all duration-300", isProductsOpen ? "w-full" : "w-0 group-hover:w-full")} />
            </button>

            <AnimatePresence>
              {isProductsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                  className="absolute left-1/2 top-full z-50 w-[42rem] -translate-x-1/2 pt-6"
                >
                  <div className="overflow-hidden rounded-3xl border border-black/5 bg-white shadow-[0_40px_100px_-30px_rgba(0,0,0,0.15)] ring-1 ring-black/5">
                    <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
                      <div className="p-8">
                        <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.25em] text-primary/60">
                          Product Portfolio
                        </p>
                        <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
                          {productCategories.map((category, index) => (
                            <Link
                              data-product-menu-item="true"
                              key={category.name}
                              href={category.href}
                              className="group flex flex-col gap-0.5 rounded-xl p-3 transition-all hover:bg-neutral-50"
                              onClick={() => setIsProductsOpen(false)}
                              onKeyDown={(event) => handleProductsItemKeyDown(event, index)}
                            >
                              <span className="text-[13px] font-bold text-foreground group-hover:text-primary transition-colors">
                                {category.name}
                              </span>
                              <span className="text-[11px] text-muted-foreground line-clamp-1">
                                {category.description}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                      <div className="relative overflow-hidden bg-[#111827] p-8 text-white">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
                        <div className="relative z-10 flex h-full flex-col justify-between">
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/50">
                              Enterprise Solutions
                            </p>
                            <h3 className="mt-4 font-heading text-2xl font-black leading-tight tracking-tight">
                              High Performance Metal Alloys
                            </h3>
                            <p className="mt-4 text-sm leading-relaxed text-white/60">
                              Engineering precision components for critical industrial infrastructures worldwide.
                            </p>
                          </div>
                          <Link
                            href="/products"
                            className="mt-8 flex items-center justify-between rounded-xl bg-white px-5 py-3.5 text-[13px] font-bold text-black transition-transform hover:scale-[1.02]"
                            onClick={() => setIsProductsOpen(false)}
                          >
                            Explore Catalogue
                            <ArrowUpRight className="size-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="group relative text-[13px] font-semibold uppercase tracking-[0.08em] text-foreground transition-colors hover:text-primary"
            >
              {link.name}
              <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Download Catalogue — PDF badge style */}
        <a
          href="/downloads/Kartik-Metal-Alloys-Catalogue.pdf"
          download="Kartik-Metal-Alloys-Catalogue.pdf"
          className="ml-auto hidden shrink-0 items-center gap-3 rounded-full border border-black/10 bg-neutral-100 pl-1.5 pr-1.5 py-1.5 transition-all hover:bg-neutral-200 md:flex"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-red-700 text-white shadow-sm">
            <FileText className="size-4.5" />
          </span>
          <span className="text-xs font-bold uppercase leading-tight text-neutral-500">
            Download<br />
            <span className="text-red-600">Catalogue</span>
          </span>
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-neutral-400 text-white mr-1">
            <ArrowDown className="size-4" />
          </span>
        </a>

        <button
          type="button"
          onClick={toggleMobileMenu}
          className="ml-auto flex shrink-0 items-center justify-center rounded-full border border-black/10 bg-neutral-50 p-2.5 text-foreground lg:hidden"
        >
          {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-black/5 bg-white lg:hidden overflow-hidden"
          >
            <nav className="flex flex-col gap-2 p-6">
              <div className="mb-4 space-y-4">
                <button
                  type="button"
                  className="flex w-full items-center justify-between rounded-2xl bg-neutral-50 px-5 py-4 text-[13px] font-bold uppercase tracking-widest text-foreground"
                  onClick={() => setIsMobileProductsOpen(!isMobileProductsOpen)}
                >
                  <span>Products</span>
                  <ChevronRight className={cn("size-5 transition-transform", isMobileProductsOpen ? "rotate-90" : "")} />
                </button>
                {isMobileProductsOpen && (
                  <div className="grid grid-cols-1 gap-2 pl-4">
                    {productCategories.map((category) => (
                      <Link
                        key={category.name}
                        href={category.href}
                        onClick={closeMobileMenu}
                        className="flex items-center gap-3 rounded-xl py-3 px-4 text-[13px] font-medium text-foreground/70 hover:bg-neutral-50"
                      >
                        <div className="size-1 rounded-full bg-primary" />
                        {category.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className="rounded-2xl px-5 py-4 text-[13px] font-bold uppercase tracking-widest text-foreground/70 hover:bg-neutral-50"
                >
                  {link.name}
                </Link>
              ))}

              <a
                href="/downloads/Kartik-Metal-Alloys-Catalogue.pdf"
                download="Kartik-Metal-Alloys-Catalogue.pdf"
                onClick={closeMobileMenu}
                className="mt-4 flex items-center justify-center gap-3 rounded-2xl border border-black/10 bg-neutral-100 py-3 px-4"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-red-700 text-white shadow-sm">
                  <FileText className="size-4.5" />
                </span>
                <span className="text-xs font-bold uppercase leading-tight text-neutral-500">
                  Download<br />
                  <span className="text-red-600">Catalogue</span>
                </span>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-neutral-400 text-white">
                  <ArrowDown className="size-4" />
                </span>
              </a>

              <div className="mt-8 flex flex-col gap-4 border-t border-black/5 pt-8">
                <div className="flex items-center gap-4">
                  <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Phone className="size-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-black/40">Sales Support</p>
                    <p className="text-sm font-bold">+91 22 6639 4496</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <ShieldCheck className="size-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-black/40">Certification</p>
                    <p className="text-sm font-bold">ISO 9001:2015 Registered</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 pt-2">
                  <a
                    href="https://wa.me/919022119358"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMobileMenu}
                    className="flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-[12px] font-bold text-foreground/70 hover:border-primary/30 hover:text-primary"
                  >
                    <WhatsAppIcon className="size-4" /> WhatsApp
                  </a>
                  <a
                    href="https://www.instagram.com/kartik_metal_alloys?igsh=MTBwMDloa2g2M3FmNw=="
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMobileMenu}
                    className="flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-[12px] font-bold text-foreground/70 hover:border-primary/30 hover:text-primary"
                  >
                    <Instagram className="size-4" /> Instagram
                  </a>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
      </header>
      {/* Spacer — reserves the header's real height in the page flow since
          the header itself is now fixed (removed from flow) */}
      <div style={{ height: headerHeight }} aria-hidden="true" />
    </>
  )
}
