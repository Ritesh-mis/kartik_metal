import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { products } from '@/lib/products'

export function FeaturedProducts() {
  const featuredProducts = products.slice(0, 4)

  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-[1320px] px-5">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary mb-2">
            Featured Products
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-black text-foreground mb-4">
            Our Popular Products
          </h2>
          <p className="text-muted-foreground">
            Explore our most popular and highest quality products
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product, i) => (
            <Link
              key={i}
              href={`/products/${product.slug}`}
              className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm hover:shadow-xl transition-all"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary/90 text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm">
                    {product.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-heading text-xl font-bold text-foreground mb-2">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-primary font-semibold">View Details</span>
                  <ArrowRight className="size-5 text-primary" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-sm transition-all hover:shadow-md"
          >
            View All Products
            <ArrowRight className="size-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
