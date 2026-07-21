const countries = [
  { name: "India", code: "in" },
  { name: "UAE", code: "ae" },
  { name: "Saudi Arabia", code: "sa" },
  { name: "Qatar", code: "qa" },
  { name: "Oman", code: "om" },
  { name: "Kuwait", code: "kw" },
  { name: "Bahrain", code: "bh" },
  { name: "Singapore", code: "sg" },
  { name: "Malaysia", code: "my" },
  { name: "Indonesia", code: "id" },
  { name: "Vietnam", code: "vn" },
  { name: "Thailand", code: "th" },
  { name: "Philippines", code: "ph" },
  { name: "Germany", code: "de" },
  { name: "Netherlands", code: "nl" },
  { name: "UK", code: "gb" },
  { name: "Italy", code: "it" },
  { name: "France", code: "fr" },
  { name: "Spain", code: "es" },
  { name: "Belgium", code: "be" },
  { name: "South Africa", code: "za" },
  { name: "Nigeria", code: "ng" },
  { name: "Egypt", code: "eg" },
  { name: "Kenya", code: "ke" },
  { name: "Ghana", code: "gh" },
  { name: "Tanzania", code: "tz" },
  { name: "USA", code: "us" },
  { name: "Canada", code: "ca" },
  { name: "Mexico", code: "mx" },
  { name: "Brazil", code: "br" },
  { name: "Argentina", code: "ar" },
  { name: "Bangladesh", code: "bd" },
  { name: "Sri Lanka", code: "lk" },
  { name: "Nepal", code: "np" },
  { name: "Australia", code: "au" },
  { name: "New Zealand", code: "nz" },
  { name: "China", code: "cn" },
  { name: "Japan", code: "jp" },
  { name: "South Korea", code: "kr" },
  { name: "Turkey", code: "tr" },
  { name: "Iran", code: "ir" },
  { name: "Israel", code: "il" },
];

function CountryCard({ country }: { country: (typeof countries)[0] }) {
  return (
    <div className="group relative shrink-0 w-36 sm:w-40 mx-2 sm:mx-3 bg-white rounded-xl border border-[#059669]/20 shadow-sm p-6 text-center hover:bg-[#0b3537] transition-colors duration-300">
      <img
        src={`https://flagcdn.com/w80/${country.code}.png`}
        alt={`${country.name} flag`}
        className="mx-auto h-10 w-auto object-contain mb-3"
        loading="lazy"
      />
      <div className="font-heading uppercase text-xs text-[#111827] group-hover:text-white transition-colors duration-300">
        {country.name}
      </div>
    </div>
  );
}

export function TrustedBy() {
  return (
    <section className="relative bg-slate-50 py-24 border-t border-slate-200 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-[0.25em] text-[#059669] font-semibold">
            Global Reach
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl mt-3 text-[#111827] leading-tight">
            Trusted by importers and contractors<br className="hidden sm:block" /> in 40+ countries
          </h2>
        </div>
      </div>

      <div className="relative w-full">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-slate-50 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-slate-50 to-transparent z-10" />

        <div className="flex w-max animate-marquee" style={{ animationDuration: "50s" }}>
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center shrink-0">
              {countries.map((country) => (
                <CountryCard key={`${copy}-${country.code}`} country={country} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
