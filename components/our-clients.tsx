import { Users } from "lucide-react";

const clients = [
  { name: "Woolworths", render: () => (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-[#e2231a] flex items-center justify-center text-white font-black text-lg">P</div>
        <span className="font-bold text-lg text-[#111827]">Woolworths</span>
      </div>
  )},
  { name: "Virgin Australia", render: () => (
      <div className="font-bold text-xl text-[#e2001a] italic tracking-tight">Virgin <span className="text-[#111827] not-italic font-medium">Australia</span></div>
  )},
  { name: "Bank of Queensland", sub: "BOQ", render: () => (
      <div className="px-3 py-1.5 bg-gradient-to-r from-[#f7941e] to-[#e2231a] text-white font-black text-lg tracking-wide">BOQ</div>
  )},
  { name: "NSW Government", render: () => (
      <div className="flex flex-col items-center gap-0.5">
        <span className="font-bold text-sm text-[#111827] tracking-wide">NSW</span>
        <span className="text-[9px] uppercase tracking-[0.15em] text-slate-600">Government</span>
      </div>
  )},
  { name: "REA Group", render: () => (
      <div className="font-black text-xl text-[#e2231a] tracking-tight">REA <span className="text-[#111827] font-medium">Group</span></div>
  )},
  { name: "Grant Thornton", render: () => (
      <div className="font-semibold text-base text-[#663399] text-center leading-tight">Grant<br/>Thornton</div>
  )},
  { name: "Stockland", render: () => (
      <div className="font-black text-xl text-[#0b3d91] tracking-tight uppercase">Stockland</div>
  )},
  { name: "PPB Advisory", render: () => (
      <div className="font-bold text-lg text-[#111827] tracking-tight">PPB <span className="text-[#0b3d91]">Advisory</span></div>
  )},
  { name: "Wesfarmers", render: () => (
      <div className="font-bold text-lg text-[#059669] tracking-tight">Wesfarmers</div>
  )},
  { name: "ABC", render: () => (
      <div className="w-11 h-11 rounded-full bg-[#111827] flex items-center justify-center font-black text-sm text-white tracking-wide">ABC</div>
  )},
  { name: "Jetstar", render: () => (
      <div className="font-black text-2xl text-[#e2231a] italic tracking-tight">Jetstar</div>
  )},
  { name: "Foxtel", render: () => (
      <div className="font-black text-2xl text-[#e2231a] tracking-tighter">FOXTEL</div>
  )},
  { name: "Dept. of Communications", sub: "Australian Government", render: () => (
      <div className="flex flex-col items-center gap-1 text-center">
        <span className="text-[9px] uppercase tracking-[0.1em] text-slate-600">Australian Government</span>
        <span className="font-bold text-xs text-[#111827] leading-tight">Dept. of Communications</span>
      </div>
  )},
  { name: "TransGrid", render: () => (
      <div className="font-bold text-lg text-[#0b5ea8] tracking-tight">Trans<span className="text-[#111827]">Grid</span></div>
  )},
  { name: "FIIG", render: () => (
      <div className="font-black text-2xl text-[#111827] tracking-tight">FIIG</div>
  )},
  { name: "TOLL", render: () => (
      <div className="font-black text-2xl text-[#059669] tracking-tighter">TOLL</div>
  )},
  { name: "EnergyAustralia", render: () => (
      <div className="font-bold text-base text-[#84bd00] tracking-tight">Energy<span className="text-[#111827]">Australia</span></div>
  )},
  { name: "BlueScope Steel", render: () => (
      <div className="font-bold text-base text-[#0b3d91] text-center leading-tight">BlueScope<br/>Steel</div>
  )},
  { name: "Hastings Deering", sub: "CAT", render: () => (
      <div className="flex flex-col items-center gap-1">
        <div className="px-2 py-0.5 bg-[#ffcd11] text-black font-black text-sm tracking-wide">CAT</div>
        <span className="text-[9px] uppercase tracking-widest text-slate-600">Hastings Deering</span>
      </div>
  )},
  { name: "SKILLED Group", render: () => (
      <div className="font-black text-lg tracking-tight"><span className="text-[#0b3d91]">SKILLED</span> <span className="text-slate-500 font-medium">Group</span></div>
  )},
  { name: "Lazard", render: () => (
      <div className="font-serif text-2xl text-[#111827] tracking-tight">Lazard</div>
  )},
  { name: "Animal Logic", render: () => (
      <div className="font-bold text-sm text-[#111827] text-center leading-tight">Animal<br/>Logic</div>
  )},
  { name: "Woods Bagot", render: () => (
      <div className="px-3 py-1.5 bg-[#0b3d91] text-white font-bold text-sm tracking-wide">WOODS BAGOT</div>
  )},
];

function ClientCard({ client }: { client: typeof clients[0] }) {
  return (
    <div className="shrink-0 w-48 sm:w-64 h-28 sm:h-36 mx-3 sm:mx-4 flex items-center justify-center rounded-xl border border-primary/20 bg-white shadow-sm px-6 py-4">
      <div className="w-full h-full flex items-center justify-center transform scale-110 sm:scale-125">
        {client.render()}
      </div>
    </div>
  );
}

export function OurClients() {
  return (
    <section id="our-clients" className="scroll-mt-24 relative bg-white py-20 border-t border-slate-200 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-primary font-semibold">
            <Users size={16} /> Our Clients
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl mt-4 text-[#111827] leading-tight">
            Trusted by leading organisations
          </h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            We're proud to supply high-performance metal alloys to a growing list of
            respected businesses and institutions across sectors.
          </p>
        </div>
      </div>

      <div className="relative w-full">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center shrink-0">
              {clients.map((client) => (
                <ClientCard key={`${copy}-${client.name}`} client={client} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
