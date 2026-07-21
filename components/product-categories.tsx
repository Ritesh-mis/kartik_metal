import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const categories = [
  {
    name: 'Pipes & Tubes',
    image: '/product-featured-1362.webp',
    href: '/products?category=pipes-tubes',
    desc: 'Seamless & welded pipes engineered for pressure-critical transport lines'
  },
  {
    name: 'Butt Welded Fittings',
    image: '/buttweld-main.webp',
    href: '/products?category=butt-welded-fittings',
    desc: 'Elbows, tees, reducers & caps engineered for high-pressure piping circuits'
  },
  {
    name: 'Flanges',
    image: '/ss-flanges-1.webp',
    href: '/products?category=flanges',
    desc: 'Precision-forged flanges in every face and pressure class for leak-tight joints'
  },
  {
    name: 'Forged Fittings',
    image: '/forged-fittings-main.webp',
    href: '/products?category=forged-fittings',
    desc: 'Socket-weld & threaded forged fittings built for high-pressure instrumentation lines'
  },
  {
    name: 'Fasteners',
    image: '/stainless-fasteners.webp',
    href: '/products?category=fasteners',
    desc: 'Stud bolts, hex bolts & nuts manufactured to exacting torque and corrosion specs'
  },
  {
    name: 'Plates & Sheets',
    image: '/plates-sheets.jpg',
    href: '/products?category=plates-sheets',
    desc: 'Hot & cold rolled sheets, plates and coils stocked across a wide thickness range'
  },
  {
    name: 'Round Bar & Wire',
    image: '/round-bar-wire.jpg',
    href: '/products?category=round-bar-wire',
    desc: 'Bright bars and wires precision-finished for machining and fabrication'
  },
  {
    name: 'Perforated Sheets',
    image: '/perforated-sheets.jpg',
    href: '/products?category=perforated-sheets',
    desc: 'Custom-perforated sheets for filtration, architecture and screening applications'
  },
  {
    name: 'Electropolished Fittings',
    image: '/pharma-fittings-main.webp',
    href: '/products?category=electropolished-fittings',
    desc: 'Mirror-finish fittings engineered for pharma, dairy and high-purity process lines'
  },
  {
    name: 'Electropolished Pipe',
    image: '/ep-pipes.webp',
    href: '/products?category=electropolished-pipe',
    desc: 'High-purity polished tubing for sanitary and semiconductor-grade systems'
  },
  {
    name: 'Wire Mesh',
    image: '/wire-mesh.webp',
    href: '/products?category=wire-mesh',
    desc: 'Woven and welded mesh for filtration, sieving and structural reinforcement'
  },
  {
    name: 'Instrument Fittings',
    image: '/union.webp',
    href: '/products?category=instrument-fittings',
    desc: 'Compression & tube fittings engineered for precise instrumentation control lines'
  },
  {
    name: 'Valves',
    image: '/valves-main.webp',
    href: '/products?category=valves',
    desc: 'Ball, gate, globe and check valves rated for demanding industrial duty cycles'
  }
]

export function ProductCategories() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="mx-auto max-w-[1320px] px-5">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary mb-2">
            Product Categories
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-black text-foreground mb-4">
            Comprehensive Range of Steel Products
          </h2>
          <p className="text-muted-foreground">
            Explore our wide range of premium quality steel products for all industrial applications
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, i) => (
            <Link
              key={i}
              href={category.href}
              className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm hover:shadow-xl transition-all"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-heading text-xl font-bold text-white">
                    {category.name}
                  </h3>
                </div>
              </div>
              <div className="p-4 flex items-center justify-between">
                <span className="font-semibold text-foreground">View Products</span>
                <ArrowRight className="size-5 text-primary" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 font-semibold text-foreground shadow-sm transition-all hover:bg-accent"
          >
            View All Products
            <ArrowRight className="size-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
