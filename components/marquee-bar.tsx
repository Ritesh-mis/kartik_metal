import { Factory, ShieldCheck } from 'lucide-react'

const marqueeItems = [
  "Industrial Valves",
  "Structural Steel",
  "Hose Pipes",
  "Gaskets",
  "Fasteners",
  "IBR Certified",
  "Pan-India Delivery",
  "ISO 9001:2015",
  "Seamless Pipes"
]

export function MarqueeBar() {
  return (
    <div className="relative w-full overflow-hidden border-y border-black/5 bg-primary py-4">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex items-center gap-12 px-6">
            {marqueeItems.map((text, index) => (
              <div key={index} className="flex items-center gap-4">
                {index % 2 === 0 ? (
                  <Factory className="size-4 text-white/60" />
                ) : (
                  <ShieldCheck className="size-4 text-white/60" />
                )}
                <span className="text-[11px] font-black uppercase tracking-[0.2em] text-white">
                  {text}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
