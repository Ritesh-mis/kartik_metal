const galleryImages = [
  { src: "/about-facility.jpg", category: "Facility", title: "Manufacturing Unit" },
  { src: "/product-pipes.jpg", category: "Products", title: "Steel Pipes" },
  { src: "/product-plates.jpg", category: "Products", title: "Steel Plates" },
  { src: "/product-flanges.jpg", category: "Products", title: "Flanges" },
  { src: "/hero-steel.jpg", category: "Warehouse", title: "Storage Facility" },
  { src: "/product-bars.jpg", category: "Products", title: "Round Bars" },
  { src: "/product-coils.jpg", category: "Products", title: "Steel Coils" },
  { src: "/product-fasteners.jpg", category: "Products", title: "Fasteners" },
]

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 text-white py-24">
        <div className="relative mx-auto max-w-[1320px] px-5 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Our Gallery
            </h1>
            <p className="mt-4 text-lg text-white/70">
              A glimpse into our manufacturing facilities, products, and operations
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {galleryImages.map((image, idx) => (
              <div key={idx} className="break-inside-avoid group relative overflow-hidden rounded-2xl">
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-end p-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                    {image.category}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-white mt-2">
                    {image.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}