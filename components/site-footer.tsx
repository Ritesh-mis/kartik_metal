import Link from 'next/link'
import { Phone, Mail, MapPin, Clock, ShieldCheck, ArrowUpRight } from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'
import { certificationBadges } from '@/lib/company-assets'

// Lucide-react no longer ships brand/social icons, so these are defined
// locally as lightweight inline SVGs instead of importing from a package.
function WhatsApp({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12.05 2C6.51 2 2 6.477 2 12c0 1.822.483 3.53 1.323 5.014L2 22l5.146-1.302A9.994 9.994 0 0 0 12.05 22C17.59 22 22 17.523 22 12S17.59 2 12.05 2zm0 18.18a8.13 8.13 0 0 1-4.15-1.14l-.298-.177-3.079.78.82-3.006-.194-.31A8.116 8.116 0 0 1 3.87 12c0-4.518 3.671-8.18 8.18-8.18 4.51 0 8.18 3.662 8.18 8.18 0 4.518-3.67 8.18-8.18 8.18z" />
    </svg>
  )
}

function Instagram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
      <path d="M16 11.37a4 4 0 1 1-7.914 1.174 4 4 0 0 1 7.914-1.174z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-[#0B3D91] text-white pt-24 pb-12 overflow-hidden relative">
      <div className="absolute inset-0 industrial-grid opacity-5" />
      
      <div className="mx-auto max-w-[1320px] px-6 relative z-10">
        <div className="grid gap-16 lg:grid-cols-[1.5fr_0.5fr_0.5fr_1fr]">
          {/* Company info */}
          <div className="space-y-8">
            <BrandLogo
              className="w-[200px] sm:w-[260px] lg:w-[320px]"
              imageClassName="object-contain"
            />
            <p className="text-white/40 text-sm leading-relaxed max-w-sm font-medium">
              Enterprise-grade manufacturer and global supplier of high-performance metal alloys. Engineered for critical infrastructures worldwide since 1994.
            </p>
            <div className="flex flex-wrap gap-3">
              {certificationBadges.map((badge) => (
                <div
                  key={badge}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white/60"
                >
                  {badge}
                </div>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary mb-8">
              Navigation
            </h3>
            <div className="flex flex-col gap-4">
              {['Home', 'About Us', 'Products', 'Industries', 'Contact'].map((item) => (
                <Link 
                  key={item}
                  href={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '')}`} 
                  className="text-sm font-bold text-white/50 hover:text-primary transition-colors flex items-center group"
                >
                  {item}
                  <ArrowUpRight className="ml-1 size-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 transition-all" />
                </Link>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary mb-8">
              Solutions
            </h3>
            <div className="flex flex-col gap-4">
              {['Pipes & Tubes', 'Fittings', 'Flanges', 'Valves', 'Fasteners'].map((item) => (
                <Link 
                  key={item}
                  href="/products" 
                  className="text-sm font-bold text-white/50 hover:text-primary transition-colors"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact info */}
          <div className="space-y-8">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary mb-8">
              Global Headquarters
            </h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <MapPin className="size-5 text-primary shrink-0" />
                <p className="text-sm font-bold text-white/60 leading-relaxed">
                  BLDG. NO. 56/72, ASMA BLDG., OFFICE NO. 5, 1st FLOOR, DURGADEVI STREET, KUMBHARWADA, GIRGAON, MUMBAI - 400004
                </p>
              </div>
              <div className="flex gap-4">
                <Phone className="size-5 text-primary shrink-0" />
                <div className="space-y-1">
                  <Link href="tel:+912266394496" className="block text-sm font-bold text-white/80 hover:text-primary transition-colors">+91 22 6639 4496</Link>
                  <Link href="tel:+919022119358" className="block text-sm font-bold text-white/80 hover:text-primary transition-colors">+91 90221 19358</Link>
                </div>
              </div>
              <div className="flex gap-4">
                <Mail className="size-5 text-primary shrink-0" />
                <Link href="mailto:kartikmetal923@gmail.com" className="text-sm font-bold text-white/80 hover:text-primary transition-colors">
                  kartikmetal923@gmail.com
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <p className="text-[11px] font-bold uppercase tracking-widest text-white/20">
            © {new Date().getFullYear()} Kartik Metal Alloys Pvt. Ltd. Industrial Excellence.
          </p>
          
          <div className="flex items-center gap-8">
            <div className="flex gap-6">
              <Link href="#" className="text-[11px] font-bold uppercase tracking-widest text-white/20 hover:text-white transition-colors">Privacy</Link>
              <Link href="#" className="text-[11px] font-bold uppercase tracking-widest text-white/20 hover:text-white transition-colors">Terms</Link>
            </div>
            
            <div className="h-4 w-px bg-white/10 hidden md:block" />
            
            <div className="flex gap-4">
              {[
                { Icon: WhatsApp, href: 'https://wa.me/919022119358', label: 'WhatsApp' },
                { Icon: Instagram, href: 'https://www.instagram.com/kartik_metal_alloys?igsh=MTBwMDloa2g2M3FmNw==', label: 'Instagram' },
              ].map(({ Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="size-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:bg-white hover:text-[#0B3D91] hover:border-white transition-all"
                >
                  <Icon className="size-4" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
