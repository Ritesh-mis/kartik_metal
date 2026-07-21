import { ShieldCheck } from "lucide-react";

const agencies = [
  { name: "DNV", sub: "Det Norske Veritas", render: () => (
      <div className="flex flex-col items-center gap-1.5">
        <div className="px-3 py-1 bg-[#0f5ea8] text-white font-bold text-lg tracking-wide">DNV</div>
        <span className="text-[9px] uppercase tracking-[0.15em] text-slate-700">Det Norske Veritas</span>
      </div>
  )},
  { name: "Bureau Veritas", img: "/certifications/logos/bureau_veritas.webp" },
  { name: "NPCIL", sub: "Nuclear Power Corp. of India", render: () => (
      <div className="flex flex-col items-center gap-1">
        <span className="font-bold text-xl text-[#111827]">NPCIL</span>
        <span className="text-[9px] uppercase tracking-[0.12em] text-slate-700 text-center leading-tight">Nuclear Power Corp.<br/>of India Ltd.</span>
      </div>
  )},
  { name: "TUV India", render: () => (
      <div className="font-black text-2xl text-[#111827] tracking-tight">
        TÜV <span className="text-[#059669]">INDIA</span>
      </div>
  )},
  { name: "PDIL", img: "/certifications/logos/pdil.webp" },
  { name: "Lloyd's Register", render: () => (
      <div className="font-bold text-base text-[#0b3d91] leading-tight text-center">
        Lloyd's<br/>Register
      </div>
  )},
  { name: "SGS", render: () => (
      <div className="font-black text-3xl text-[#111827] italic tracking-tighter">SGS</div>
  )},
  { name: "TATA Projects", img: "/certifications/logos/tata_projects.webp" },
  { name: "BHEL", render: () => (
      <div className="px-2.5 py-1 bg-[#1a4fa0] text-white font-bold text-lg tracking-wide">BHEL</div>
  )},
  { name: "Larsen & Toubro", img: "/certifications/logos/lt.webp" },
  { name: "HEG Ltd.", render: () => (
      <div className="font-bold text-2xl tracking-tight">
        <span className="text-[#0f5ea8]">HE</span><span className="text-slate-600">G</span>
      </div>
  )},
  { name: "TUV SUD", img: "/certifications/logos/tuv_sud.webp" },
  { name: "EIL", sub: "Engineers India Ltd.", render: () => (
      <div className="flex flex-col items-center gap-1">
        <div className="w-11 h-11 rounded-full border-2 border-[#1a4fa0] flex items-center justify-center font-bold text-sm text-[#1a4fa0]">EIL</div>
      </div>
  )},
  { name: "VELOSI", render: () => (
      <div className="font-bold text-xl text-[#111827] tracking-wide uppercase">Velosi</div>
  )},
  { name: "IQC", render: () => (
      <div className="font-black text-2xl text-[#1a4fa0] tracking-tight">IQC</div>
  )},
  { name: "Germanischer Lloyd", render: () => (
      <div className="font-semibold text-sm text-[#111827] text-center leading-tight">
        Germanischer<br/>Lloyd
      </div>
  )},
  { name: "Bechtel", render: () => (
      <div className="font-bold text-2xl text-[#b8202e] tracking-tight">BECHTEL</div>
  )},
  { name: "RITES", img: "/certifications/logos/rites.webp" },
  { name: "Lloyd Register Quality Assurance", img: "/certifications/logos/lloyd.webp" },
  { name: "Quest", img: "/certifications/logos/quest.webp" },
  { name: "TUV NORD", img: "/certifications/logos/tuv_nord.webp" },
  { name: "Thermotech Boiler", img: "/certifications/logos/thermotech.webp" },
  { name: "KHD Humboldt Wedag", img: "/certifications/logos/khd.webp" },
];

function LogoCard({ agency }: { agency: typeof agencies[0] }) {
  return (
    <div className="shrink-0 w-48 sm:w-64 h-28 sm:h-36 mx-3 sm:mx-4 flex items-center justify-center rounded-xl border border-[#059669]/20 bg-white shadow-sm px-6 py-4">
      {agency.img ? (
        <img
          src={agency.img}
          alt={agency.name}
          loading="lazy"
          decoding="async"
          className="max-w-full max-h-full w-auto h-auto object-contain"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center transform scale-110 sm:scale-125">
          {agency.render?.()}
        </div>
      )}
    </div>
  );
}

export function ThirdPartyInspection() {
  return (
    <section id="third-party-inspection" className="scroll-mt-24 relative bg-white py-20 border-t border-slate-200 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#059669] font-semibold">
            <ShieldCheck size={16} /> Third-Party Inspection
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl mt-4 text-[#111827] leading-tight">
            Inspected and approved by global agencies
          </h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Every consignment can be verified by independent, internationally recognised
            inspection and certification bodies before it leaves our facility.
          </p>
        </div>
      </div>

      <div className="relative w-full">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center shrink-0">
              {agencies.map((agency) => (
                <LogoCard key={`${copy}-${agency.name}`} agency={agency} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
