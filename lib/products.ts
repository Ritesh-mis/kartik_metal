export type ProductSpec = { label: string; value: string }
export type ProductFaq = { question: string; answer: string }
export type ChemicalComposition = { element: string; min?: string; max?: string }
export type MechanicalProperty = { property: string; value: string }

export type ProductTypeEntry = {
  name: string
  grade: string
  sizes: string | string[]
  desc: string
  standard?: string
  form?: string
  image?: string
  typeSlug?: string
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

// Builds SEO-friendly, location-targeted URL slugs for individual product-type
// pages, e.g. "stainless-steel-304l-pipes-tubes-STOCKIST-SUPPLIER-IN-MUMBAI-INDIA"
export function citySlug(value: string): string {
  const base = value
    .toLowerCase()
    .trim()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return `${base}-STOCKIST-SUPPLIER-IN-MUMBAI-INDIA`
}

// Representative chemical composition & mechanical property sets per
// material family, used as sensible defaults so every product page shows
// real data instead of a "contact us" placeholder. These reflect typical
// published ranges for the most common grade in that family (e.g. 304/316
// for stainless, A106 Gr B for carbon steel) — exact figures vary by grade.
const compositionByFamily: Record<string, ChemicalComposition[]> = {
  'Stainless Steel Products': [
    { element: 'Carbon (C)', max: '0.08' },
    { element: 'Chromium (Cr)', min: '16.0', max: '18.5' },
    { element: 'Nickel (Ni)', min: '10.0', max: '14.0' },
    { element: 'Molybdenum (Mo)', min: '2.0', max: '3.0' },
    { element: 'Manganese (Mn)', max: '2.0' },
    { element: 'Silicon (Si)', max: '0.75' },
    { element: 'Phosphorus (P)', max: '0.045' },
    { element: 'Sulphur (S)', max: '0.03' },
    { element: 'Iron (Fe)', min: 'Balance' },
  ],
  'Carbon Steel Products': [
    { element: 'Carbon (C)', max: '0.30' },
    { element: 'Manganese (Mn)', min: '0.29', max: '1.06' },
    { element: 'Phosphorus (P)', max: '0.035' },
    { element: 'Sulphur (S)', max: '0.035' },
    { element: 'Silicon (Si)', min: '0.10' },
    { element: 'Iron (Fe)', min: 'Balance' },
  ],
  'Alloy Steel Products': [
    { element: 'Carbon (C)', min: '0.28', max: '0.33' },
    { element: 'Manganese (Mn)', min: '0.40', max: '0.60' },
    { element: 'Chromium (Cr)', min: '0.80', max: '1.10' },
    { element: 'Molybdenum (Mo)', min: '0.15', max: '0.25' },
    { element: 'Phosphorus (P)', max: '0.035' },
    { element: 'Sulphur (S)', max: '0.04' },
    { element: 'Iron (Fe)', min: 'Balance' },
  ],
  'Duplex Steel Products': [
    { element: 'Carbon (C)', max: '0.03' },
    { element: 'Chromium (Cr)', min: '21.0', max: '23.0' },
    { element: 'Nickel (Ni)', min: '4.5', max: '6.5' },
    { element: 'Molybdenum (Mo)', min: '2.5', max: '3.5' },
    { element: 'Nitrogen (N)', min: '0.08', max: '0.20' },
    { element: 'Manganese (Mn)', max: '2.0' },
    { element: 'Iron (Fe)', min: 'Balance' },
  ],
  'Super Duplex Steel Products': [
    { element: 'Carbon (C)', max: '0.03' },
    { element: 'Chromium (Cr)', min: '24.0', max: '26.0' },
    { element: 'Nickel (Ni)', min: '6.0', max: '8.0' },
    { element: 'Molybdenum (Mo)', min: '3.0', max: '5.0' },
    { element: 'Nitrogen (N)', min: '0.24', max: '0.32' },
    { element: 'Copper (Cu)', max: '0.5' },
    { element: 'Iron (Fe)', min: 'Balance' },
  ],
  'Nickel Alloy Products': [
    { element: 'Nickel (Ni)', min: '58.0' },
    { element: 'Chromium (Cr)', min: '20.0', max: '23.0' },
    { element: 'Molybdenum (Mo)', min: '8.0', max: '10.0' },
    { element: 'Iron (Fe)', max: '5.0' },
    { element: 'Niobium (Nb)', min: '3.15', max: '4.15' },
    { element: 'Carbon (C)', max: '0.1' },
  ],
  'Monel Products': [
    { element: 'Nickel (Ni)', min: '63.0' },
    { element: 'Copper (Cu)', min: '28.0', max: '34.0' },
    { element: 'Iron (Fe)', max: '2.5' },
    { element: 'Manganese (Mn)', max: '2.0' },
    { element: 'Carbon (C)', max: '0.3' },
    { element: 'Silicon (Si)', max: '0.5' },
  ],
  'Copper Nickel Products': [
    { element: 'Copper (Cu)', min: 'Balance' },
    { element: 'Nickel (Ni)', min: '9.0', max: '11.0' },
    { element: 'Iron (Fe)', min: '1.0', max: '1.8' },
    { element: 'Manganese (Mn)', min: '0.5', max: '1.0' },
    { element: 'Carbon (C)', max: '0.05' },
  ],
  'Other Products': [
    { element: 'Iron (Fe)', min: 'Balance' },
    { element: 'Carbon (C)', max: '0.25' },
    { element: 'Manganese (Mn)', max: '1.5' },
    { element: 'Chromium (Cr)', max: '18.0' },
  ],
}

const mechanicalByFamily: Record<string, MechanicalProperty[]> = {
  'Stainless Steel Products': [
    { property: 'Tensile Strength', value: '515 MPa min' },
    { property: 'Yield Strength (0.2% offset)', value: '205 MPa min' },
    { property: 'Elongation', value: '35% min' },
    { property: 'Hardness', value: '95 HRB max' },
  ],
  'Carbon Steel Products': [
    { property: 'Tensile Strength', value: '415-585 MPa' },
    { property: 'Yield Strength', value: '240 MPa min' },
    { property: 'Elongation', value: '30% min' },
    { property: 'Hardness', value: '143-187 HB' },
  ],
  'Alloy Steel Products': [
    { property: 'Tensile Strength', value: '655 MPa min' },
    { property: 'Yield Strength', value: '415 MPa min' },
    { property: 'Elongation', value: '20% min' },
    { property: 'Hardness', value: '197-235 HB' },
  ],
  'Duplex Steel Products': [
    { property: 'Tensile Strength', value: '620 MPa min' },
    { property: 'Yield Strength (0.2% offset)', value: '450 MPa min' },
    { property: 'Elongation', value: '25% min' },
    { property: 'Hardness', value: '290 HB max' },
  ],
  'Super Duplex Steel Products': [
    { property: 'Tensile Strength', value: '795 MPa min' },
    { property: 'Yield Strength (0.2% offset)', value: '550 MPa min' },
    { property: 'Elongation', value: '15% min' },
    { property: 'Hardness', value: '310 HB max' },
  ],
  'Nickel Alloy Products': [
    { property: 'Tensile Strength', value: '827 MPa min' },
    { property: 'Yield Strength (0.2% offset)', value: '414 MPa min' },
    { property: 'Elongation', value: '30% min' },
    { property: 'Hardness', value: '220 HB max' },
  ],
  'Monel Products': [
    { property: 'Tensile Strength', value: '480-690 MPa' },
    { property: 'Yield Strength (0.2% offset)', value: '170-380 MPa' },
    { property: 'Elongation', value: '35% min' },
    { property: 'Hardness', value: '110-230 HB' },
  ],
  'Copper Nickel Products': [
    { property: 'Tensile Strength', value: '275-345 MPa' },
    { property: 'Yield Strength (0.5% ext.)', value: '105 MPa min' },
    { property: 'Elongation', value: '30% min' },
    { property: 'Hardness', value: '65-100 HB' },
  ],
  'Other Products': [
    { property: 'Tensile Strength', value: '400 MPa min' },
    { property: 'Yield Strength', value: '235 MPa min' },
    { property: 'Elongation', value: '22% min' },
  ],
}

export type Product = {
  slug: string
  name: string
  category: string
  materialCategory: string
  tagline: string
  image: string
  gallery: string[]
  description: string
  overview: string
  features: string[]
  advantages: string[]
  applications: string[]
  industries: string[]
  materialGrades: string[]
  availableSizes: string[]
  standards: string[]
  productTypes: ProductTypeEntry[]
  specifications: ProductSpec[]
  technicalDetails: ProductSpec[]
  chemicalComposition: ChemicalComposition[]
  mechanicalProperties: MechanicalProperty[]
  equivalentGrades: { standard: string; grade: string }[]
  inspectionAndTesting: string[]
  packagingDetails: string[]
  marking: string[]
  supplyCapability: string
  downloads: { label: string; size: string }[]
  faqs: ProductFaq[]
  seoTitle: string
  seoDescription: string
  seoKeywords: string
}

const categories = [
  { id: 'pipes', name: 'Pipes & Tubes' },
  { id: 'buttweld', name: 'Butt Welded Fittings' },
  { id: 'flanges', name: 'Flanges' },
  { id: 'forged', name: 'Forged Fittings' },
  { id: 'fasteners', name: 'Fasteners' },
  { id: 'plates', name: 'Plates & Sheets' },
  { id: 'roundbar', name: 'Round Bar & Wire' },
  { id: 'perforated', name: 'Perforated Sheets' },
  { id: 'epfittings', name: 'Electropolished Fittings' },
  { id: 'eppipe', name: 'Electropolished Pipe' },
  { id: 'wiremesh', name: 'Wire Mesh' },
  { id: 'instrument', name: 'Instrument Fittings' },
  { id: 'valves', name: 'Valves' },
]

function steelGradeToProductType(grade: any, name: string, sizes: string[]): ProductTypeEntry {
  return {
    name: grade.label,
    grade: grade.grade,
    sizes: sizes,
    desc: grade.blurb,
  }
}

const baseSizes = [
  '1/8" to 24" (Seamless)',
  '1/2" to 60" (Welded)',
  'Custom sizes available',
]

const standardProduct = ({
  slug,
  name,
  category,
  materialCategory,
  image,
  tagline,
  description,
  productTypes,
}: {
  slug: string
  name: string
  category: string
  materialCategory: string
  image: string
  tagline: string
  description: string
  productTypes: ProductTypeEntry[]
}): Product => {
  const seenSlugs = new Set<string>()
  const typesWithSlugs = productTypes.map((t) => {
    let base = t.typeSlug || citySlug(t.name)
    let unique = base
    let i = 2
    while (seenSlugs.has(unique)) {
      unique = `${base}-${i}`
      i += 1
    }
    seenSlugs.add(unique)
    return { ...t, typeSlug: unique }
  })

  return {
  slug,
  name,
  category,
  materialCategory,
  tagline,
  image,
  gallery: [image],
  description,
  overview: `${description} Manufactured with precision and high-grade materials.`,
  features: ['High quality', 'Corrosion resistant', 'Precision engineering', 'Durable construction'],
  advantages: ['Long service life', 'Low maintenance', 'High performance', 'Cost-effective'],
  applications: ['Industrial use', 'Oil and gas', 'Chemical processing', 'Power generation'],
  industries: ['Oil & Gas', 'Petrochemicals', 'Power Generation', 'Construction'],
  materialGrades: typesWithSlugs.map(t => t.grade),
  availableSizes: baseSizes,
  standards: ['ASTM', 'ASME', 'DIN', 'JIS'],
  productTypes: typesWithSlugs,
  specifications: [
    { label: 'Material', value: materialCategory },
    { label: 'Condition', value: 'New' },
  ],
  technicalDetails: [],
  chemicalComposition: compositionByFamily[materialCategory] || [],
  mechanicalProperties: mechanicalByFamily[materialCategory] || [],
  equivalentGrades: [],
  inspectionAndTesting: ['Visual inspection', 'Quality check'],
  packagingDetails: ['Standard packaging', 'Export worthy'],
  marking: ['Grade marking', 'Size marking'],
  supplyCapability: 'Large quantity available',
  downloads: [
    { label: 'Product Catalogue', size: 'PDF - 3 MB' }
  ],
  faqs: [
    { question: 'What materials are available?', answer: 'We offer various grades including stainless steel, carbon steel, and alloy steel.' },
    { question: 'Can you provide custom sizes?', answer: 'Yes, we can manufacture custom sizes as per your specifications.' }
  ],
  seoTitle: `${name} - Kartik Metal Alloys`,
  seoDescription: `Premium quality ${name} for industrial applications.`,
  seoKeywords: `${name}, ${category}, industrial products`
  }
}

const STEEL_GRADES = {
  ss304: { label: 'SS 304', grade: 'Stainless Steel 304 (UNS S30400)', spec: 'ASTM/ASME A312/A358/A213/A249/A269', blurb: 'The standard general-purpose austenitic grade with good corrosion resistance to atmospheric and mild chemical exposure.' },
  ss304l: { label: 'SS 304L', grade: 'Stainless Steel 304L (UNS S31603)', spec: 'ASTM/ASME A312/A358/A213/A249/A269', blurb: 'The low-carbon version of 316, resisting weld-related carbide precipitation.' },
  ss316: { label: 'SS 316', grade: 'Stainless Steel 316 (UNS S31600)', spec: 'ASTM/ASME A312/A358/A213/A249/A269', blurb: 'The standard molybdenum-bearing grade, giving markedly better resistance to pitting and crevice corrosion.' },
  ss316l: { label: 'SS 316L', grade: 'Stainless Steel 316L (UNS S31603)', spec: 'ASTM/ASME A312/A358/A213/A249/A269', blurb: 'The low-carbon version of 316, resisting weld-related carbide precipitation.' },
  csA106B: { label: 'ASTM A106 Gr.B', grade: 'ASTM A106 Grade B', spec: 'ASTM/ASME A106', blurb: 'The standard seamless carbon steel grade for high-temperature process and power piping.' },
  duplex2205: { label: 'Duplex 2205', grade: 'Duplex 2205 (UNS S31803/S32205)', spec: 'ASTM/ASME A790/A789', blurb: 'The workhorse duplex grade, giving roughly double the yield strength of standard austenitic stainless.' },
  superDuplex2507: { label: 'Super Duplex 2507', grade: 'Super Duplex 2507 (UNS S32750/S32760)', spec: 'ASTM/ASME A790/A789', blurb: 'A higher-alloy super duplex grade for the most demanding offshore and high-chloride service.' },
}

const productTypes_ss = [
  steelGradeToProductType(STEEL_GRADES.ss304, 'SS 304', ['1/8" to 24"']),
  steelGradeToProductType(STEEL_GRADES.ss304l, 'SS 304L', ['1/8" to 24"']),
  steelGradeToProductType(STEEL_GRADES.ss316, 'SS 316', ['1/8" to 24"']),
  steelGradeToProductType(STEEL_GRADES.ss316l, 'SS 316L', ['1/8" to 24"']),
]

const productTypes_ss_pipes: ProductTypeEntry[] = [
  { name: 'Stainless Steel 304 Pipes & Tubes', grade: 'Stainless Steel 304 (UNS S30400)', sizes: baseSizes, standard: 'ASTM / ASME A312 / A358', desc: 'The standard general-purpose austenitic grade with good corrosion resistance to atmospheric and mild chemical exposure.' },
  { name: 'Stainless Steel 304L Pipes & Tubes', grade: 'Stainless Steel 304L (UNS S30403)', sizes: baseSizes, standard: 'ASTM / ASME A312 / A358', desc: 'Low-carbon version of 304, resisting weld-related carbide precipitation and intergranular corrosion.' },
  { name: 'Stainless Steel 304H Pipes & Tubes', grade: 'Stainless Steel 304H (UNS S30409)', sizes: baseSizes, standard: 'ASTM / ASME A312 / A358', desc: 'Higher-carbon version of 304 offering improved strength and creep resistance at elevated temperatures.' },
  { name: 'Stainless Steel 309S Pipes & Tubes', grade: 'Stainless Steel 309S (UNS S30908)', sizes: baseSizes, standard: 'ASTM / ASME A312 / A358', desc: 'High-chromium, high-nickel grade with excellent resistance to oxidation and scaling at high temperatures.' },
  { name: 'Stainless Steel 309H Pipes & Tubes', grade: 'Stainless Steel 309H (UNS S30909)', sizes: baseSizes, standard: 'ASTM / ASME A312 / A358', desc: 'Higher-carbon version of 309S, providing greater strength for high-temperature structural service.' },
  { name: 'Stainless Steel 310S Pipes & Tubes', grade: 'Stainless Steel 310S (UNS S31008)', sizes: baseSizes, standard: 'ASTM / ASME A312 / A358', desc: 'Highly alloyed austenitic grade with outstanding resistance to oxidation and carburization at high temperatures.' },
  { name: 'Stainless Steel 310H Pipes & Tubes', grade: 'Stainless Steel 310H (UNS S31009)', sizes: baseSizes, standard: 'ASTM / ASME A312 / A358', desc: 'Higher-carbon version of 310S, offering improved creep and stress-rupture strength at elevated temperatures.' },
  { name: 'Stainless Steel 316 Pipes & Tubes', grade: 'Stainless Steel 316 (UNS S31600)', sizes: baseSizes, standard: 'ASTM / ASME A312 / A358', desc: 'Molybdenum-bearing grade giving markedly better resistance to pitting and crevice corrosion than 304.' },
  { name: 'Stainless Steel 316Ti Pipes & Tubes', grade: 'Stainless Steel 316Ti (UNS S31635)', sizes: baseSizes, standard: 'ASTM / ASME A312 / A358', desc: 'Titanium-stabilized version of 316, resisting sensitization and intergranular corrosion after welding.' },
  { name: 'Stainless Steel 316H Pipes & Tubes', grade: 'Stainless Steel 316H (UNS S31609)', sizes: baseSizes, standard: 'ASTM / ASME A312 / A358', desc: 'Higher-carbon version of 316, offering improved strength for elevated-temperature applications.' },
  { name: 'Stainless Steel 316LN Pipes & Tubes', grade: 'Stainless Steel 316LN (UNS S31653)', sizes: baseSizes, standard: 'ASTM / ASME A312 / A358', desc: 'Nitrogen-enhanced low-carbon 316 combining higher strength with excellent corrosion resistance.' },
  { name: 'Stainless Steel 317 Pipes & Tubes', grade: 'Stainless Steel 317 (UNS S31700)', sizes: baseSizes, standard: 'ASTM / ASME A312 / A358', desc: 'Higher-molybdenum grade than 316, providing superior resistance to pitting and crevice corrosion.' },
  { name: 'Stainless Steel 317L Pipes & Tubes', grade: 'Stainless Steel 317L (UNS S31703)', sizes: baseSizes, standard: 'ASTM / ASME A312 / A358', desc: 'Low-carbon version of 317, resisting weld-related carbide precipitation in aggressive chemical service.' },
  { name: 'Stainless Steel 321 Pipes & Tubes', grade: 'Stainless Steel 321 (UNS S32100)', sizes: baseSizes, standard: 'ASTM / ASME A312 / A358', desc: 'Titanium-stabilized grade resisting sensitization, well suited to elevated-temperature service.' },
  { name: 'Stainless Steel 321H Pipes & Tubes', grade: 'Stainless Steel 321H (UNS S32109)', sizes: baseSizes, standard: 'ASTM / ASME A312 / A358', desc: 'Higher-carbon version of 321, offering improved creep and high-temperature strength.' },
  { name: 'Stainless Steel 347 Pipes & Tubes', grade: 'Stainless Steel 347 (UNS S34700)', sizes: baseSizes, standard: 'ASTM / ASME A312 / A358', desc: 'Niobium-stabilized grade resisting intergranular corrosion in the weld heat-affected zone.' },
  { name: 'Stainless Steel 347H Pipes & Tubes', grade: 'Stainless Steel 347H (UNS S34709)', sizes: baseSizes, standard: 'ASTM / ASME A312 / A358', desc: 'Higher-carbon version of 347, providing enhanced strength for high-temperature pressure service.' },
  { name: 'Stainless Steel 904L Pipes & Tubes', grade: 'Stainless Steel 904L (UNS N08904)', sizes: baseSizes, standard: 'ASTM / ASME A312 / A358', desc: 'Super-austenitic grade with high nickel and molybdenum content for aggressive acid and chloride environments.' },
]

const productTypes_cs = [
  steelGradeToProductType(STEEL_GRADES.csA106B, 'A106 Gr B', ['1/8" to 60"']),
]

const productTypes_duplex = [
  steelGradeToProductType(STEEL_GRADES.duplex2205, 'Duplex 2205', ['1/2" to 24"']),
  steelGradeToProductType(STEEL_GRADES.superDuplex2507, 'Super Duplex 2507', ['1/2" to 24"']),
]

type GradeInfo = { code: string; uns: string; blurb: string }

const SS_GRADES_ALL: GradeInfo[] = [
  { code: '304', uns: 'S30400', blurb: 'The standard general-purpose austenitic grade with good corrosion resistance to atmospheric and mild chemical exposure.' },
  { code: '304L', uns: 'S30403', blurb: 'Low-carbon version of 304, resisting weld-related carbide precipitation and intergranular corrosion.' },
  { code: '304H', uns: 'S30409', blurb: 'Higher-carbon version of 304 offering improved strength and creep resistance at elevated temperatures.' },
  { code: '309S', uns: 'S30908', blurb: 'High-chromium, high-nickel grade with excellent resistance to oxidation and scaling at high temperatures.' },
  { code: '309H', uns: 'S30909', blurb: 'Higher-carbon version of 309S, providing greater strength for high-temperature structural service.' },
  { code: '310S', uns: 'S31008', blurb: 'Highly alloyed austenitic grade with outstanding resistance to oxidation and carburization at high temperatures.' },
  { code: '310H', uns: 'S31009', blurb: 'Higher-carbon version of 310S, offering improved creep and stress-rupture strength at elevated temperatures.' },
  { code: '316', uns: 'S31600', blurb: 'Molybdenum-bearing grade giving markedly better resistance to pitting and crevice corrosion than 304.' },
  { code: '316L', uns: 'S31603', blurb: 'Low-carbon version of 316, resisting weld-related carbide precipitation and intergranular corrosion after welding.' },
  { code: '316Ti', uns: 'S31635', blurb: 'Titanium-stabilized version of 316, resisting sensitization and intergranular corrosion after welding.' },
  { code: '316H', uns: 'S31609', blurb: 'Higher-carbon version of 316, offering improved strength for elevated-temperature applications.' },
  { code: '316LN', uns: 'S31653', blurb: 'Nitrogen-enhanced low-carbon 316 combining higher strength with excellent corrosion resistance.' },
  { code: '317', uns: 'S31700', blurb: 'Higher-molybdenum grade than 316, providing superior resistance to pitting and crevice corrosion.' },
  { code: '317L', uns: 'S31703', blurb: 'Low-carbon version of 317, resisting weld-related carbide precipitation in aggressive chemical service.' },
  { code: '321', uns: 'S32100', blurb: 'Titanium-stabilized grade resisting sensitization, well suited to elevated-temperature service.' },
  { code: '321H', uns: 'S32109', blurb: 'Higher-carbon version of 321, offering improved creep and high-temperature strength.' },
  { code: '347', uns: 'S34700', blurb: 'Niobium-stabilized grade resisting intergranular corrosion in the weld heat-affected zone.' },
  { code: '347H', uns: 'S34709', blurb: 'Higher-carbon version of 347, providing enhanced strength for high-temperature pressure service.' },
  { code: '904L', uns: 'N08904', blurb: 'Super-austenitic grade with high nickel and molybdenum content for aggressive acid and chloride environments.' },
  { code: '310', uns: 'S31000', blurb: 'High-chromium, high-nickel grade offering strong resistance to oxidation and scaling at high temperatures.' },
  { code: '304LN', uns: 'S30453', blurb: 'Nitrogen-enhanced low-carbon 304 combining higher strength with excellent weldability and corrosion resistance.' },
  { code: '309', uns: 'S30900', blurb: 'High-chromium, high-nickel grade offering strong resistance to oxidation and scaling at high temperatures.' },
  { code: '409', uns: 'S40900', blurb: 'Ferritic stainless grade with basic corrosion resistance, widely used in automotive exhaust systems.' },
  { code: '410', uns: 'S41000', blurb: 'Martensitic grade offering high strength and hardness, hardenable by heat treatment.' },
  { code: '420', uns: 'S42000', blurb: 'Higher-carbon martensitic grade offering excellent hardness and wear resistance after heat treatment.' },
  { code: '430', uns: 'S43000', blurb: 'General-purpose ferritic grade with good corrosion resistance and formability for decorative and appliance use.' },
]

function ssTypes(codes: string[], suffix: string, standard: string): ProductTypeEntry[] {
  return SS_GRADES_ALL
    .filter(g => codes.includes(g.code))
    .map(g => ({
      name: `Stainless Steel ${g.code} ${suffix}`,
      grade: `Stainless Steel ${g.code} (UNS ${g.uns})`,
      sizes: baseSizes,
      standard,
      desc: g.blurb,
    }))
}

const SS_PLATES_BARS = ['304', '304L', '304LN', '309', '309S', '309H', '310', '310H', '310S', '316', '316L', '316H', '316LN', '316Ti', '317', '317L', '321', '321H', '347', '347H', '409', '410', '420', '430']
const SS_FITTINGS_BW = ['304', '304H', '310', '316', '316L', '317', '317L', '321', '347', '904L']
const SS_FITTINGS_FORGED = ['304', '304L', '304H', '310', '316', '316L', '317', '317L', '321', '347', '904L']
const SS_COMMON = ['304', '304L', '316', '316L', '321', '347']

const productTypes_ss_plates = ssTypes(SS_PLATES_BARS, 'Plates & Sheets', 'ASTM / ASME A240 / SA240')
const productTypes_ss_bars = ssTypes(SS_PLATES_BARS, 'Round Bars', 'ASTM / ASME A276 / A479')
const productTypes_ss_buttweld = ssTypes(SS_FITTINGS_BW, 'Buttweld Fittings', 'ASTM A403 / ASME B16.9')
const productTypes_ss_forged = ssTypes(SS_FITTINGS_FORGED, 'Forged Fittings', 'ASTM A182 / ASME B16.11')
const productTypes_ss_eppipe = ssTypes(SS_COMMON, 'Electropolished Pipe', 'ASME BPE')
const productTypes_ss_epfittings = ssTypes(SS_COMMON, 'Electropolished Fittings', 'ASME BPE')
const productTypes_ss_bpe = ssTypes(SS_COMMON, 'BPE Tubing', 'ASME BPE')
const productTypes_ss_dairy = ssTypes(SS_COMMON, 'Dairy Fittings', 'ASME BPE / 3-A Sanitary')
const productTypes_ss_pharma = ssTypes(SS_COMMON, 'Pharma Fittings', 'ASME BPE')
const productTypes_ss_wiremesh = ssTypes(SS_COMMON, 'Wire Mesh', 'ASTM A580 / A313')
const productTypes_ss_instrument = ssTypes(SS_COMMON, 'Instrument Fittings', 'ASTM A479 / MSS SP-83')
const productTypes_ss_perforated = ssTypes(SS_COMMON, 'Perforated Sheets', 'ASTM A240')
const productTypes_ss_anglechannel = ssTypes(SS_COMMON, 'Angle & Channel', 'ASTM A276 / A484')
const productTypes_ss_pattistrips = ssTypes(SS_COMMON, 'Patti & Strips', 'ASTM A240 / A666')
const productTypes_ss_circles = ssTypes(SS_COMMON, 'Circles', 'ASTM A240')
const productTypes_ss_rings = ssTypes(SS_COMMON, 'Rings', 'ASTM A276 / A182')
const productTypes_ss_sanitaryvalves = ssTypes(SS_COMMON, 'Sanitary Valves', 'ASME BPE / 3-A Sanitary')

const productTypes_ss_fasteners: ProductTypeEntry[] = [
  { name: 'Stainless Steel 304 Fasteners', grade: 'Stainless Steel 304 / B8 (UNS S30400)', sizes: baseSizes, standard: 'ASTM A193 / A194', desc: 'The standard general-purpose austenitic fastener grade for moderate corrosive and atmospheric service.' },
  { name: 'Stainless Steel 304L Fasteners', grade: 'Stainless Steel 304L / B8A (UNS S30403)', sizes: baseSizes, standard: 'ASTM A193 / A194', desc: 'Low-carbon version of 304, resisting sensitization in welded fastener assemblies.' },
  { name: 'Stainless Steel 316 Fasteners', grade: 'Stainless Steel 316 / B8M (UNS S31600)', sizes: baseSizes, standard: 'ASTM A193 / A194', desc: 'Molybdenum-bearing marine-grade fastener offering superior resistance to chlorides and pitting corrosion.' },
  { name: 'Stainless Steel 316L Fasteners', grade: 'Stainless Steel 316L / B8M2 (UNS S31603)', sizes: baseSizes, standard: 'ASTM A193 / A194', desc: 'Low-carbon version of 316, the preferred choice for welded fastener assemblies in aggressive service.' },
  { name: 'Stainless Steel 321 Fasteners', grade: 'Stainless Steel 321 / B8T (UNS S32100)', sizes: baseSizes, standard: 'ASTM A193 / A194', desc: 'Titanium-stabilized grade for fasteners exposed to sustained elevated-temperature service.' },
  { name: 'Stainless Steel 347 Fasteners', grade: 'Stainless Steel 347 / B8C (UNS S34700)', sizes: baseSizes, standard: 'ASTM A193 / A194', desc: 'Niobium-stabilized grade resisting intergranular corrosion in high-temperature bolted joints.' },
  { name: 'Stainless Steel 410 Fasteners', grade: 'Stainless Steel 410 (UNS S41000)', sizes: baseSizes, standard: 'ASTM A193 / A194', desc: 'Martensitic grade offering high strength and hardness for moderately corrosive fastener applications.' },
  { name: 'Stainless Steel 17-4PH Fasteners', grade: '17-4PH (UNS S17400)', sizes: baseSizes, standard: 'ASTM A564', desc: 'Precipitation-hardening grade combining very high strength with good corrosion resistance.' },
]

const productTypes_ss_valves: ProductTypeEntry[] = [
  { name: 'Stainless Steel CF8 Valves', grade: 'CF8 Cast Stainless Steel (UNS J92600, cast eq. of 304)', sizes: baseSizes, standard: 'ASTM A351 / A182', desc: 'Cast equivalent of 304 stainless, used for valve bodies in general corrosive and atmospheric service.' },
  { name: 'Stainless Steel CF3 Valves', grade: 'CF3 Cast Stainless Steel (UNS J92500, cast eq. of 304L)', sizes: baseSizes, standard: 'ASTM A351 / A182', desc: 'Low-carbon cast equivalent of 304L, resisting carbide precipitation in welded valve bodies.' },
  { name: 'Stainless Steel CF8M Valves', grade: 'CF8M Cast Stainless Steel (UNS J92900, cast eq. of 316)', sizes: baseSizes, standard: 'ASTM A351 / A182', desc: 'Cast equivalent of 316 stainless, giving superior pitting and crevice corrosion resistance for valve bodies.' },
  { name: 'Stainless Steel CF3M Valves', grade: 'CF3M Cast Stainless Steel (UNS J92800, cast eq. of 316L)', sizes: baseSizes, standard: 'ASTM A351 / A182', desc: 'Low-carbon cast equivalent of 316L for welded, corrosion-critical valve bodies.' },
]

const productTypes_cs_pipes: ProductTypeEntry[] = [
  { name: 'Carbon Steel ASTM A53 Gr.A/B Pipes & Tubes', grade: 'ASTM A53 Grade A/B', sizes: baseSizes, standard: 'ASTM A53', desc: 'Welded and seamless carbon steel pipe for general structural and pressure applications.' },
  { name: 'Carbon Steel ASTM A106 Gr.A/B/C Pipes & Tubes', grade: 'ASTM A106 Grade A/B/C', sizes: baseSizes, standard: 'ASTM A106 / ASME SA106', desc: 'The standard seamless carbon steel grade for high-temperature process and power piping.' },
  { name: 'API 5L Gr.B PSL 1 / PSL 2 Line Pipe', grade: 'API 5L Grade B (PSL1/PSL2)', sizes: baseSizes, standard: 'API 5L', desc: 'General-purpose line pipe grade for oil and gas transmission with reliable weldability and toughness.' },
  { name: 'API 5L X42 PSL 1 / PSL 2 Line Pipe', grade: 'API 5L X42 (PSL1/PSL2)', sizes: baseSizes, standard: 'API 5L', desc: 'Higher-strength line pipe grade for moderate-pressure cross-country pipelines.' },
  { name: 'API 5L X46 PSL 1 / PSL 2 Line Pipe', grade: 'API 5L X46 (PSL1/PSL2)', sizes: baseSizes, standard: 'API 5L', desc: 'Higher-strength line pipe grade offering an intermediate step up from X42 service.' },
  { name: 'API 5L X52 PSL 1 / PSL 2 Line Pipe', grade: 'API 5L X52 (PSL1/PSL2)', sizes: baseSizes, standard: 'API 5L', desc: 'Widely used higher-strength line pipe grade for cross-country oil and gas pipelines.' },
  { name: 'API 5L X60 PSL 1 / PSL 2 Line Pipe', grade: 'API 5L X60 (PSL1/PSL2)', sizes: baseSizes, standard: 'API 5L', desc: 'High-strength line pipe grade allowing thinner wall sections for high-pressure transmission.' },
  { name: 'API 5L X65 PSL 1 / PSL 2 Line Pipe', grade: 'API 5L X65 (PSL1/PSL2)', sizes: baseSizes, standard: 'API 5L', desc: 'High-strength line pipe grade for demanding long-distance, high-pressure pipeline projects.' },
  { name: 'API 5L X70 PSL 1 / PSL 2 Line Pipe', grade: 'API 5L X70 (PSL1/PSL2)', sizes: baseSizes, standard: 'API 5L', desc: 'The highest-strength common line pipe grade, reducing wall thickness and weight on major pipelines.' },
  { name: 'Carbon Steel ASTM A333 Gr 1 / Gr 6 Low Temperature Pipes & Tubes', grade: 'ASTM A333 Grade 1/6', sizes: baseSizes, standard: 'ASTM A333', desc: 'Low-temperature carbon steel pipe grade with guaranteed impact toughness down to -45°C.' },
]

const productTypes_cs_buttweld: ProductTypeEntry[] = [
  { name: 'Carbon Steel WPB Buttweld Fittings', grade: 'ASTM A234 WPB', sizes: baseSizes, standard: 'ASTM A234 / ASME B16.9', desc: 'The standard carbon steel buttweld fitting grade for general-purpose process and utility piping.' },
  { name: 'Carbon Steel WPL3 Buttweld Fittings', grade: 'ASTM A420 WPL3', sizes: baseSizes, standard: 'ASTM A420 / ASME B16.9', desc: 'Nickel-alloy low-temperature carbon steel fitting grade with guaranteed toughness down to -101°C.' },
  { name: 'Carbon Steel WPL6 Buttweld Fittings', grade: 'ASTM A420 WPL6', sizes: baseSizes, standard: 'ASTM A420 / ASME B16.9', desc: 'Low-temperature carbon steel fitting grade with guaranteed toughness for cryogenic and cold service.' },
]

const productTypes_cs_forged: ProductTypeEntry[] = [
  { name: 'Carbon Steel A105 Forged Fittings', grade: 'ASTM A105', sizes: baseSizes, standard: 'ASTM A105 / ASME B16.11', desc: 'The standard forged carbon steel grade for socket-weld and threaded fittings in general piping service.' },
  { name: 'Carbon Steel A694 F42 Forged Fittings', grade: 'ASTM A694 F42', sizes: baseSizes, standard: 'ASTM A694 / ASME B16.11', desc: 'High-yield carbon steel forged fitting grade for moderate-pressure pipeline connections.' },
  { name: 'Carbon Steel A694 F46 Forged Fittings', grade: 'ASTM A694 F46', sizes: baseSizes, standard: 'ASTM A694 / ASME B16.11', desc: 'High-yield carbon steel forged fitting grade offering an intermediate strength step up for pipeline service.' },
  { name: 'Carbon Steel A694 F52 Forged Fittings', grade: 'ASTM A694 F52', sizes: baseSizes, standard: 'ASTM A694 / ASME B16.11', desc: 'Widely used high-yield carbon steel forged fitting grade for cross-country oil and gas pipeline connections.' },
  { name: 'Carbon Steel A694 F56 Forged Fittings', grade: 'ASTM A694 F56', sizes: baseSizes, standard: 'ASTM A694 / ASME B16.11', desc: 'High-yield carbon steel forged fitting grade allowing thinner sections for high-pressure transmission piping.' },
  { name: 'Carbon Steel A694 F60 Forged Fittings', grade: 'ASTM A694 F60', sizes: baseSizes, standard: 'ASTM A694 / ASME B16.11', desc: 'High-strength carbon steel forged fitting grade for demanding long-distance, high-pressure pipeline projects.' },
  { name: 'Carbon Steel A694 F65 Forged Fittings', grade: 'ASTM A694 F65', sizes: baseSizes, standard: 'ASTM A694 / ASME B16.11', desc: 'Higher-strength carbon steel forged fitting grade reducing wall thickness and weight on major pipelines.' },
  { name: 'Carbon Steel A694 F70 Forged Fittings', grade: 'ASTM A694 F70', sizes: baseSizes, standard: 'ASTM A694 / ASME B16.11', desc: 'The highest-strength common A694 forged fitting grade for major high-pressure pipeline connections.' },
  { name: 'Carbon Steel A350 LF2 Forged Fittings', grade: 'ASTM A350 LF2', sizes: baseSizes, standard: 'ASTM A350 / ASME B16.11', desc: 'Low-temperature carbon steel forged fitting grade with guaranteed impact toughness for cold service.' },
  { name: 'Carbon Steel A350 LF3 Forged Fittings', grade: 'ASTM A350 LF3', sizes: baseSizes, standard: 'ASTM A350 / ASME B16.11', desc: 'Nickel-alloy low-temperature forged fitting grade with guaranteed impact toughness down to cryogenic service.' },
]

const productTypes_cs_fasteners: ProductTypeEntry[] = [
  { name: 'Carbon Steel A193 B7 Fasteners', grade: 'ASTM A193 Grade B7', sizes: baseSizes, standard: 'ASTM A193 / A194', desc: 'The standard high-strength alloy steel stud bolt grade for flanged piping and pressure vessel joints.' },
  { name: 'Carbon Steel A194 2H Fasteners', grade: 'ASTM A194 Grade 2H', sizes: baseSizes, standard: 'ASTM A194', desc: 'Heavy hex carbon steel nut grade matched for use with A193 B7 stud bolts.' },
  { name: 'Carbon Steel A320 L7 Fasteners', grade: 'ASTM A320 Grade L7', sizes: baseSizes, standard: 'ASTM A320', desc: 'Low-temperature alloy steel fastener grade with guaranteed impact toughness for cold service.' },
]

const productTypes_copper_fasteners: ProductTypeEntry[] = [
  { name: 'Copper Nickel 90/10 Fasteners', grade: 'Copper Nickel 90/10 (UNS C70600)', sizes: baseSizes, standard: 'ASTM B151 / B171', desc: 'The standard marine-grade cupro nickel fastener alloy, valued for biofouling resistance and seawater corrosion resistance.' },
  { name: 'Copper Nickel 70/30 Fasteners', grade: 'Copper Nickel 70/30 (UNS C71500)', sizes: baseSizes, standard: 'ASTM B151 / B171', desc: 'Higher-nickel cupro nickel fastener alloy offering greater strength and erosion-corrosion resistance in seawater service.' },
]


const productTypes_cs_plates: ProductTypeEntry[] = [
  { name: 'Carbon Steel IS 2062 Gr A Plates', grade: 'IS 2062 Grade A', sizes: baseSizes, standard: 'IS 2062', desc: 'General structural-quality carbon steel plate for moderate-strength fabrication applications.' },
  { name: 'Carbon Steel IS 2062 Gr B Plates', grade: 'IS 2062 Grade B', sizes: baseSizes, standard: 'IS 2062', desc: 'Structural-quality carbon steel plate offering improved strength for fabrication and construction.' },
  { name: 'Carbon Steel IS 2062 Gr C Plates', grade: 'IS 2062 Grade C', sizes: baseSizes, standard: 'IS 2062', desc: 'Higher-strength structural carbon steel plate grade for demanding fabrication applications.' },
  { name: 'Carbon Steel IS 2002 Gr 1 Plates', grade: 'IS 2002 Grade 1', sizes: baseSizes, standard: 'IS 2002', desc: 'Pressure-vessel-quality plate grade for boiler and pressure vessel fabrication.' },
  { name: 'Carbon Steel IS 2002 Gr 2 Plates', grade: 'IS 2002 Grade 2', sizes: baseSizes, standard: 'IS 2002', desc: 'Higher-strength pressure-vessel-quality plate grade for boiler and pressure vessel fabrication.' },
  { name: 'Carbon Steel A516 Gr 60 Plates', grade: 'ASTM A516 Grade 60', sizes: baseSizes, standard: 'ASTM A516', desc: 'Pressure-vessel-quality plate grade offering good notch toughness for moderate-temperature service.' },
  { name: 'Carbon Steel A516 Gr 70 Plates', grade: 'ASTM A516 Grade 70', sizes: baseSizes, standard: 'ASTM A516', desc: 'Higher-strength pressure-vessel-quality plate grade widely used in boiler and vessel fabrication.' },
  { name: 'Carbon Steel A515 Gr 70 Plates', grade: 'ASTM A515 Grade 70', sizes: baseSizes, standard: 'ASTM A515', desc: 'Pressure-vessel-quality plate grade for higher-temperature service than the A516 series.' },
]

const productTypes_cs_bars: ProductTypeEntry[] = [
  { name: 'Carbon Steel EN8 Round Bars', grade: 'EN8 (080M40)', sizes: baseSizes, standard: 'EN 10083 / IS 1570', desc: 'Medium-carbon steel bar grade offering good strength and machinability for general engineering.' },
  { name: 'Carbon Steel EN9 Round Bars', grade: 'EN9 (070M55)', sizes: baseSizes, standard: 'EN 10083 / IS 1570', desc: 'Higher-carbon steel bar grade suited to components requiring greater hardness after heat treatment.' },
  { name: 'Carbon Steel A105 Round Bars', grade: 'ASTM A105', sizes: baseSizes, standard: 'ASTM A105', desc: 'Forging-quality carbon steel bar grade used for flanges, fittings and machined components.' },
]

const productTypes_cs_wiremesh: ProductTypeEntry[] = [
  { name: 'Carbon Steel MS Wire Mesh', grade: 'Mild Steel Wire (IS 280)', sizes: baseSizes, standard: 'IS 280', desc: 'General-purpose mild steel wire mesh for industrial screening and fencing applications.' },
]

const productTypes_cs_perforated: ProductTypeEntry[] = [
  { name: 'MS Mild Steel Perforated Sheets', grade: 'Mild Steel (IS 2062)', sizes: baseSizes, standard: 'IS 2062', desc: 'Cost-effective mild steel perforated sheet for general filtration and screening applications.' },
]

const productTypes_cs_valves: ProductTypeEntry[] = [
  { name: 'Carbon Steel WCB Valves', grade: 'ASTM A216 WCB', sizes: baseSizes, standard: 'ASTM A216 / A182', desc: 'The standard cast carbon steel grade for valve bodies in general-purpose piping service.' },
]

const productTypes_alloy_pipes: ProductTypeEntry[] = [
  { name: 'Alloy Steel ASTM A335 P1 Pipes', grade: 'ASTM A335 Grade P1', sizes: baseSizes, standard: 'ASTM A335', desc: '0.5% molybdenum alloy steel pipe grade for moderate-temperature refinery and process piping.' },
  { name: 'Alloy Steel ASTM A335 P2 Pipes & ASTM A213 T2 Tubes', grade: 'ASTM A335 Grade P2 / A213 T2', sizes: baseSizes, standard: 'ASTM A335 / A213', desc: 'Low-chromium, molybdenum-bearing grade for moderate high-temperature piping and tubing service.' },
  { name: 'Alloy Steel ASTM A335 P5/5b/5c Pipes & ASTM A213 T5/5b/5c Tubes', grade: 'ASTM A335 Grade P5/5b/5c / A213 T5/5b/5c', sizes: baseSizes, standard: 'ASTM A335 / A213', desc: '5% chromium alloy steel pipe and tube grade for high-temperature refinery and process piping.' },
  { name: 'Alloy Steel ASTM A335 P9 Pipes & ASTM A213 T9 Tubes', grade: 'ASTM A335 Grade P9 / A213 T9', sizes: baseSizes, standard: 'ASTM A335 / A213', desc: '9% chromium alloy steel pipe and tube grade offering enhanced oxidation resistance at elevated temperatures.' },
  { name: 'Alloy Steel ASTM A335 P11 Pipes & ASTM A213 T11 Tubes', grade: 'ASTM A335 Grade P11 / A213 T11', sizes: baseSizes, standard: 'ASTM A335 / A213', desc: '1.25% chromium, 0.5% molybdenum grade widely used in power plant and refinery piping.' },
  { name: 'Alloy Steel ASTM A335 P12 Pipes & ASTM A213 T12 Tubes', grade: 'ASTM A335 Grade P12 / A213 T12', sizes: baseSizes, standard: 'ASTM A335 / A213', desc: '1% chromium, 0.5% molybdenum grade for moderate high-temperature service.' },
  { name: 'Alloy Steel ASTM A335 P22 Pipes & ASTM A213 T22 Tubes', grade: 'ASTM A335 Grade P22 / A213 T22', sizes: baseSizes, standard: 'ASTM A335 / A213', desc: '2.25% chromium, 1% molybdenum grade for high-temperature, high-pressure steam and process piping.' },
  { name: 'Alloy Steel ASTM A335 P23 Pipes & ASTM A213 T23 Tubes', grade: 'ASTM A335 Grade P23 / A213 T23', sizes: baseSizes, standard: 'ASTM A335 / A213', desc: 'Vanadium-modified 2.25Cr-1Mo grade offering improved weldability and creep strength over P22.' },
  { name: 'Alloy Steel ASTM A335 P91 Pipes & ASTM A213 T91 Tubes', grade: 'ASTM A335 Grade P91 / A213 T91', sizes: baseSizes, standard: 'ASTM A335 / A213', desc: 'Modified 9Cr-1Mo grade with superior creep strength for supercritical power plant piping.' },
  { name: 'Alloy Steel ASTM A335 P92 Pipes & ASTM A213 T92 Tubes', grade: 'ASTM A335 Grade P92 / A213 T92', sizes: baseSizes, standard: 'ASTM A335 / A213', desc: 'Tungsten-modified 9Cr grade with the highest creep strength in the series, for ultra-supercritical power plants.' },
  { name: 'Alloy Steel ASTM A691 Gr 1Cr Pipes', grade: 'ASTM A691 Grade 1Cr', sizes: baseSizes, standard: 'ASTM A691', desc: 'Electric-fusion-welded 1% chromium alloy steel pipe for high-temperature, high-pressure service.' },
  { name: 'Alloy Steel ASTM A691 Gr 1-1/4Cr Pipes', grade: 'ASTM A691 Grade 1-1/4Cr', sizes: baseSizes, standard: 'ASTM A691', desc: 'Electric-fusion-welded 1.25% chromium alloy steel pipe for high-temperature, high-pressure service.' },
  { name: 'Alloy Steel ASTM A691 Gr 2-1/4Cr Pipes', grade: 'ASTM A691 Grade 2-1/4Cr', sizes: baseSizes, standard: 'ASTM A691', desc: 'Electric-fusion-welded 2.25% chromium alloy steel pipe for high-temperature, high-pressure service.' },
]

const productTypes_alloy_buttweld: ProductTypeEntry[] = [
  { name: 'Alloy Steel WP5 Buttweld Fittings', grade: 'ASTM A234 WP5', sizes: baseSizes, standard: 'ASTM A234 / ASME B16.9', desc: '5% chromium fitting grade for high-temperature refinery and process piping.' },
  { name: 'Alloy Steel WP9 Buttweld Fittings', grade: 'ASTM A234 WP9', sizes: baseSizes, standard: 'ASTM A234 / ASME B16.9', desc: '9% chromium fitting grade offering enhanced oxidation resistance at elevated temperatures.' },
  { name: 'Alloy Steel WP11 Buttweld Fittings', grade: 'ASTM A234 WP11', sizes: baseSizes, standard: 'ASTM A234 / ASME B16.9', desc: '1.25% chromium, 0.5% molybdenum fitting grade for power plant and refinery piping.' },
  { name: 'Alloy Steel WP12 Buttweld Fittings', grade: 'ASTM A234 WP12', sizes: baseSizes, standard: 'ASTM A234 / ASME B16.9', desc: '1% chromium, 0.5% molybdenum fitting grade for moderate high-temperature service.' },
  { name: 'Alloy Steel WP22 Buttweld Fittings', grade: 'ASTM A234 WP22', sizes: baseSizes, standard: 'ASTM A234 / ASME B16.9', desc: '2.25% chromium, 1% molybdenum fitting grade for high-temperature, high-pressure piping.' },
  { name: 'Alloy Steel WP91 Buttweld Fittings', grade: 'ASTM A234 WP91', sizes: baseSizes, standard: 'ASTM A234 / ASME B16.9', desc: 'Modified 9Cr-1Mo fitting grade with superior creep strength for supercritical power plant piping.' },
]

const productTypes_alloy_forged: ProductTypeEntry[] = [
  { name: 'Alloy Steel F1 Forged Fittings', grade: 'ASTM A182 F1', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.11', desc: '0.5% molybdenum forged fitting grade for moderate-temperature refinery and process piping.' },
  { name: 'Alloy Steel F5 Forged Fittings', grade: 'ASTM A182 F5', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.11', desc: '5% chromium forged fitting grade for high-temperature refinery and process piping.' },
  { name: 'Alloy Steel F9 Forged Fittings', grade: 'ASTM A182 F9', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.11', desc: '9% chromium forged fitting grade offering enhanced oxidation resistance at elevated temperatures.' },
  { name: 'Alloy Steel F11 Forged Fittings', grade: 'ASTM A182 F11', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.11', desc: '1.25% chromium, 0.5% molybdenum forged fitting grade for power plant and refinery piping.' },
  { name: 'Alloy Steel F22 Forged Fittings', grade: 'ASTM A182 F22', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.11', desc: '2.25% chromium, 1% molybdenum forged fitting grade for high-temperature, high-pressure piping.' },
  { name: 'Alloy Steel F91 Forged Fittings', grade: 'ASTM A182 F91', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.11', desc: 'Modified 9Cr-1Mo forged fitting grade with superior creep strength for supercritical power plant piping.' },
]

const productTypes_alloy_fasteners: ProductTypeEntry[] = [
  { name: 'Alloy Steel B16 Fasteners', grade: 'ASTM A193 Grade B16', sizes: baseSizes, standard: 'ASTM A193 / A194', desc: 'Chromium-molybdenum-vanadium alloy steel stud bolt grade for high-temperature bolted joints.' },
  { name: 'Alloy Steel B7 Fasteners', grade: 'ASTM A193 Grade B7', sizes: baseSizes, standard: 'ASTM A193 / A194', desc: 'The standard high-strength alloy steel stud bolt grade for flanged piping and pressure vessel joints.' },
  { name: 'Alloy Steel L7 Fasteners', grade: 'ASTM A320 Grade L7', sizes: baseSizes, standard: 'ASTM A320', desc: 'Low-temperature alloy steel fastener grade with guaranteed impact toughness for cold service.' },
]

const productTypes_alloy_plates: ProductTypeEntry[] = [
  { name: 'Alloy Steel A387 Gr 2 Plates', grade: 'ASTM A387 Grade 2', sizes: baseSizes, standard: 'ASTM A387', desc: '0.5% chromium, 0.5% molybdenum plate grade for moderate-temperature pressure vessel service.' },
  { name: 'Alloy Steel A387 Gr 5 Plates', grade: 'ASTM A387 Grade 5', sizes: baseSizes, standard: 'ASTM A387', desc: '5% chromium, 0.5% molybdenum plate grade for high-temperature pressure vessel service.' },
  { name: 'Alloy Steel A387 Gr 9 Plates', grade: 'ASTM A387 Grade 9', sizes: baseSizes, standard: 'ASTM A387', desc: '9% chromium, 1% molybdenum plate grade offering enhanced oxidation resistance at elevated temperatures.' },
  { name: 'Alloy Steel A387 Gr 11 Plates', grade: 'ASTM A387 Grade 11', sizes: baseSizes, standard: 'ASTM A387', desc: '1.25% chromium, 0.5% molybdenum plate grade widely used in refinery pressure vessels.' },
  { name: 'Alloy Steel A387 Gr 12 Plates', grade: 'ASTM A387 Grade 12', sizes: baseSizes, standard: 'ASTM A387', desc: '1% chromium, 0.5% molybdenum plate grade for moderate high-temperature vessel service.' },
  { name: 'Alloy Steel A387 Gr 22 Plates', grade: 'ASTM A387 Grade 22', sizes: baseSizes, standard: 'ASTM A387', desc: '2.25% chromium, 1% molybdenum plate grade for high-temperature, high-pressure vessel fabrication.' },
  { name: 'Alloy Steel A204 Gr A Plates', grade: 'ASTM A204 Grade A', sizes: baseSizes, standard: 'ASTM A204', desc: 'Molybdenum-alloy pressure vessel plate grade for moderate elevated-temperature service.' },
  { name: 'Alloy Steel A204 Gr B Plates', grade: 'ASTM A204 Grade B', sizes: baseSizes, standard: 'ASTM A204', desc: 'Higher-strength molybdenum-alloy pressure vessel plate grade for elevated-temperature service.' },
  { name: 'Alloy Steel DIN 17175 15Mo3 Plates', grade: 'DIN 17175 15Mo3', sizes: baseSizes, standard: 'DIN 17175', desc: 'European molybdenum-alloy boiler and pressure vessel plate grade for elevated-temperature service.' },
  { name: 'Alloy Steel DIN 17175 16Mo3 Plates', grade: 'DIN 17175 16Mo3', sizes: baseSizes, standard: 'DIN 17175', desc: 'Widely used European molybdenum-alloy boiler and pressure vessel plate grade.' },
]

const productTypes_alloy_bars: ProductTypeEntry[] = [
  { name: 'Alloy Steel F11 Round Bars', grade: 'ASTM A182 F11', sizes: baseSizes, standard: 'ASTM A182', desc: '1.25% chromium, 0.5% molybdenum bar grade for power plant and refinery components.' },
  { name: 'Alloy Steel F22 Round Bars', grade: 'ASTM A182 F22', sizes: baseSizes, standard: 'ASTM A182', desc: '2.25% chromium, 1% molybdenum bar grade for high-temperature, high-pressure components.' },
  { name: 'Alloy Steel F91 Round Bars', grade: 'ASTM A182 F91', sizes: baseSizes, standard: 'ASTM A182', desc: 'Modified 9Cr-1Mo bar grade with superior creep strength for supercritical power plant components.' },
]

const productTypes_alloy_valves: ProductTypeEntry[] = [
  { name: 'Alloy Steel WC6 Valves', grade: 'ASTM A217 WC6', sizes: baseSizes, standard: 'ASTM A217', desc: '1.25% chromium, 0.5% molybdenum cast valve body grade for high-temperature service.' },
  { name: 'Alloy Steel WC9 Valves', grade: 'ASTM A217 WC9', sizes: baseSizes, standard: 'ASTM A217', desc: '2.25% chromium, 1% molybdenum cast valve body grade for high-temperature, high-pressure service.' },
  { name: 'Alloy Steel C12A Valves', grade: 'ASTM A217 C12A', sizes: baseSizes, standard: 'ASTM A217', desc: 'Modified 9Cr-1Mo cast valve body grade for supercritical power plant service.' },
]

const productTypes_duplex_pipes: ProductTypeEntry[] = [
  { name: 'Duplex 2205 Pipes & Tubes', grade: 'Duplex 2205 (UNS S31803/S32205)', sizes: baseSizes, standard: 'ASTM A790 / A789', desc: 'The workhorse duplex grade, giving roughly double the yield strength of standard austenitic stainless.' },
  { name: 'Duplex 2304 Pipes & Tubes', grade: 'Duplex 2304 (UNS S32304)', sizes: baseSizes, standard: 'ASTM A790 / A789', desc: 'Lean duplex grade with lower alloy content, offering a cost-effective step up from austenitic stainless.' },
]

const productTypes_superduplex_pipes: ProductTypeEntry[] = [
  { name: 'Super Duplex 2507 Pipes & Tubes', grade: 'Super Duplex 2507 (UNS S32750)', sizes: baseSizes, standard: 'ASTM A790 / A789', desc: 'A higher-alloy super duplex grade for the most demanding offshore and high-chloride service.' },
  { name: 'Super Duplex S32760 Pipes & Tubes', grade: 'Super Duplex S32760 (Zeron 100)', sizes: baseSizes, standard: 'ASTM A790 / A789', desc: 'Premium super duplex grade combining exceptional strength with resistance to chloride stress corrosion cracking.' },
]

const productTypes_duplex_fittings: ProductTypeEntry[] = [
  { name: 'Duplex 2205 Buttweld Fittings', grade: 'Duplex 2205 (UNS S31803/S32205)', sizes: baseSizes, standard: 'ASTM A815 / ASME B16.9', desc: 'The workhorse duplex grade, giving roughly double the yield strength of standard austenitic stainless.' },
  { name: 'Duplex 2304 Buttweld Fittings', grade: 'Duplex 2304 (UNS S32304)', sizes: baseSizes, standard: 'ASTM A815 / ASME B16.9', desc: 'Lean duplex grade with lower alloy content, offering a cost-effective step up from austenitic stainless.' },
  { name: 'Super Duplex 2507 Buttweld Fittings', grade: 'Super Duplex 2507 (UNS S32750)', sizes: baseSizes, standard: 'ASTM A815 / ASME B16.9', desc: 'A higher-alloy super duplex grade for the most demanding offshore and high-chloride service.' },
  { name: 'Super Duplex S32760 Buttweld Fittings', grade: 'Super Duplex S32760 (Zeron 100)', sizes: baseSizes, standard: 'ASTM A815 / ASME B16.9', desc: 'Premium super duplex grade combining exceptional strength with resistance to chloride stress corrosion cracking.' },
]

const productTypes_duplex_fasteners: ProductTypeEntry[] = [
  { name: 'Duplex 2205 Fasteners', grade: 'Duplex 2205 (UNS S31803/S32205)', sizes: baseSizes, standard: 'ASTM A276 / A182', desc: 'The workhorse duplex fastener grade, giving roughly double the yield strength of standard austenitic stainless.' },
  { name: 'Super Duplex 2507 Fasteners', grade: 'Super Duplex 2507 (UNS S32750)', sizes: baseSizes, standard: 'ASTM A276 / A182', desc: 'A higher-alloy super duplex fastener grade for the most demanding offshore and high-chloride service.' },
]

type NickelGradeInfo = { name: string; grade: string; standard: string; blurb: string }

const NICKEL_GRADES_ALL: NickelGradeInfo[] = [
  { name: 'Nickel Alloy 200', grade: 'Nickel 200 (UNS N02200)', standard: 'ASTM B160 / B161 / B163', blurb: 'Commercially pure wrought nickel with excellent resistance to caustic alkalis and low-temperature corrosion.' },
  { name: 'Nickel Alloy 201', grade: 'Nickel 201 (UNS N02201)', standard: 'ASTM B160 / B161 / B163', blurb: 'Low-carbon version of Nickel 200, resisting graphitization in high-temperature caustic service above 315°C.' },
  { name: 'Monel 400', grade: 'Monel 400 (UNS N04400)', standard: 'ASTM B164 / B165 / B167', blurb: 'Nickel-copper alloy with outstanding resistance to seawater, hydrofluoric acid and reducing environments.' },
  { name: 'Monel K500', grade: 'Monel K-500 (UNS N05500)', standard: 'ASTM B865', blurb: 'Age-hardenable nickel-copper alloy combining Monel 400 corrosion resistance with roughly triple the strength.' },
  { name: 'Inconel 600', grade: 'Inconel 600 (UNS N06600)', standard: 'ASTM B166 / B167 / B517', blurb: 'Nickel-chromium alloy with high strength and oxidation resistance up to 1093°C.' },
  { name: 'Inconel 601', grade: 'Inconel 601 (UNS N06601)', standard: 'ASTM B166 / B167 / B517', blurb: 'Aluminum-bearing nickel-chromium alloy giving outstanding resistance to high-temperature oxidation and thermal cycling.' },
  { name: 'Inconel 625', grade: 'Inconel 625 (UNS N06625)', standard: 'ASTM B446 / B444 / B704', blurb: 'Nickel-chromium-molybdenum alloy with exceptional strength and fatigue resistance from cryogenic to 980°C.' },
  { name: 'Incoloy 800', grade: 'Incoloy 800 (UNS N08800)', standard: 'ASTM B408 / B407 / B514', blurb: 'Iron-nickel-chromium alloy resisting oxidation, carburization and sulfidation at elevated temperature.' },
  { name: 'Incoloy 825', grade: 'Incoloy 825 (UNS N08825)', standard: 'ASTM B424 / B423 / B704', blurb: 'Nickel-iron-chromium alloy with molybdenum and copper for resistance to both reducing and oxidizing acids.' },
  { name: 'Alloy 20', grade: 'Alloy 20 (UNS N08020)', standard: 'ASTM B473 / B729 / B468', blurb: 'Nickel-iron-chromium alloy developed specifically for resistance to hot sulfuric acid.' },
  { name: 'Hastelloy C276', grade: 'Hastelloy C-276 (UNS N10276)', standard: 'ASTM B575 / B622 / B619', blurb: 'Nickel-molybdenum-chromium alloy offering resistance to pitting, crevice and stress-corrosion cracking in highly oxidizing and reducing media.' },
]

function nickelTypes(suffix: string): ProductTypeEntry[] {
  return NICKEL_GRADES_ALL.map(g => ({
    name: `${g.name} ${suffix}`,
    grade: g.grade,
    sizes: baseSizes,
    standard: g.standard,
    desc: g.blurb,
  }))
}

const productTypes_nickel_plates = nickelTypes('Plates')
const productTypes_nickel_bars = nickelTypes('Round Bars')
const productTypes_nickel_fasteners = nickelTypes('Fasteners')
const productTypes_nickel_buttweld = nickelTypes('Buttweld Fittings')

const productTypes_monel_instrument: ProductTypeEntry[] = NICKEL_GRADES_ALL
  .filter(g => g.name.startsWith('Monel'))
  .map(g => ({
    name: `${g.name} Instrument Fittings`,
    grade: g.grade,
    sizes: baseSizes,
    standard: g.standard,
    desc: g.blurb,
  }))

const productTypes_cuni: ProductTypeEntry[] = [
  { name: 'Copper Nickel 90/10 Round Bars', grade: 'Copper Nickel 90/10 (UNS C70600)', sizes: baseSizes, standard: 'ASTM B151 / B171', desc: 'The standard marine-grade copper-nickel alloy, valued for biofouling resistance and seawater corrosion resistance.' },
  { name: 'Copper Nickel 70/30 Round Bars', grade: 'Copper Nickel 70/30 (UNS C71500)', sizes: baseSizes, standard: 'ASTM B151 / B171', desc: 'Higher-nickel copper alloy offering greater strength and erosion-corrosion resistance in high-velocity seawater service.' },
]

const productTypes_alu: ProductTypeEntry[] = [
  { name: 'Aluminium 5052 Perforated Sheets', grade: 'Aluminium 5052', sizes: baseSizes, standard: 'ASTM B209', desc: 'Marine-grade aluminium alloy with good corrosion resistance and moderate strength for perforated panels.' },
  { name: 'Aluminium 6061 Perforated Sheets', grade: 'Aluminium 6061', sizes: baseSizes, standard: 'ASTM B209', desc: 'Heat-treatable structural aluminium alloy offering higher strength for demanding perforated applications.' },
  { name: 'Aluminium 1100 Perforated Sheets', grade: 'Aluminium 1100', sizes: baseSizes, standard: 'ASTM B209', desc: 'Commercially pure aluminium grade valued for excellent formability and corrosion resistance.' },
]

const productTypes_gi: ProductTypeEntry[] = [
  { name: 'GI Wire Mesh (Hot-Dip Galvanized)', grade: 'Galvanized Iron Wire (IS 4826)', sizes: baseSizes, standard: 'IS 4826', desc: 'Hot-dip galvanized wire mesh offering a durable zinc coating for long-term corrosion protection outdoors.' },
  { name: 'GI Wire Mesh (Electro Galvanized)', grade: 'Galvanized Iron Wire (IS 280)', sizes: baseSizes, standard: 'IS 280', desc: 'Electro-galvanized wire mesh with a smoother, thinner zinc coating suited to general indoor screening.' },
]

const productTypes_brass: ProductTypeEntry[] = [
  { name: 'Brass C36000 Instrument Fittings', grade: 'Brass C36000 (Free-Cutting Brass)', sizes: baseSizes, standard: 'ASTM B453 / B16', desc: 'Highly machinable brass grade widely used for compression and instrument fitting bodies.' },
  { name: 'Brass C26000 Instrument Fittings', grade: 'Brass C26000 (Cartridge Brass)', sizes: baseSizes, standard: 'ASTM B453 / B36', desc: 'Ductile, corrosion-resistant brass grade suited to formed and drawn fitting components.' },
]

export const products: Product[] = [
  // Pipes & Tubes
  standardProduct({
    slug: 'stainless-steel-pipes',
    name: 'Stainless Steel Pipes',
    category: 'Pipes & Tubes',
    materialCategory: 'Stainless Steel Products',
    image: '/stainless-steel-pipes-tubes.webp',
    tagline: 'Seamless & welded pipes engineered for pressure-critical transport lines',
    description: 'Premium quality stainless steel pipes manufactured to international standards.',
    productTypes: productTypes_ss_pipes
  }),
  standardProduct({
    slug: 'carbon-steel-pipes',
    name: 'Carbon Steel Pipes',
    category: 'Pipes & Tubes',
    materialCategory: 'Carbon Steel Products',
    image: '/carbon-steel-pipes-tubes.webp',
    tagline: 'High-strength carbon steel pipes for structural and industrial applications',
    description: 'Durable carbon steel pipes suitable for high-pressure and high-temperature applications.',
    productTypes: productTypes_cs_pipes
  }),
  standardProduct({
    slug: 'alloy-steel-pipes',
    name: 'Alloy Steel Pipes',
    category: 'Pipes & Tubes',
    materialCategory: 'Alloy Steel Products',
    image: '/pipes-tubes.jpg',
    tagline: 'Alloy steel pipes for high-temperature and high-pressure applications',
    description: 'High-performance alloy steel pipes with excellent mechanical properties.',
    productTypes: productTypes_alloy_pipes
  }),
  standardProduct({
    slug: 'duplex-steel-pipes',
    name: 'Duplex Steel Pipes',
    category: 'Pipes & Tubes',
    materialCategory: 'Duplex Steel Products',
    image: '/duplex-super-duplex-pipes-tubes.webp',
    tagline: 'Superior duplex steel pipes with high corrosion resistance',
    description: 'Premium duplex stainless steel pipes for critical applications.',
    productTypes: productTypes_duplex_pipes
  }),
  standardProduct({
    slug: 'super-duplex-steel-pipes',
    name: 'Super Duplex Steel Pipes',
    category: 'Pipes & Tubes',
    materialCategory: 'Super Duplex Steel Products',
    image: '/super-duplex-steel-pipes.jpg',
    tagline: 'Ultra-corrosion-resistant super duplex steel pipes',
    description: 'High-grade super duplex stainless steel pipes for aggressive environments.',
    productTypes: productTypes_superduplex_pipes
  }),
  standardProduct({
    slug: 'electropolished-pipe',
    name: 'Electropolished Pipe',
    category: 'Electropolished Pipe',
    materialCategory: 'Stainless Steel Products',
    image: '/electropolished-pipe.webp',
    tagline: 'High-purity polished tubing for sanitary and semiconductor-grade systems',
    description: 'Ultra-smooth EP pipes for pharmaceutical and semiconductor industries.',
    productTypes: productTypes_ss_eppipe
  }),
  standardProduct({
    slug: 'asme-bpe-tubing',
    name: 'ASME BPE Tubing',
    category: 'Pipes & Tubes',
    materialCategory: 'Stainless Steel Products',
    image: '/asme-bpe-tubing.webp',
    tagline: 'Bioprocessing equipment ASME BPE tubing',
    description: 'Sanitary tubing meeting ASME BPE standards for biotech and pharma.',
    productTypes: productTypes_ss_bpe
  }),
  standardProduct({
    slug: 'nickel-alloy-pipes-tubes',
    name: 'Nickel Alloy Pipes & Tubes',
    category: 'Pipes & Tubes',
    materialCategory: 'Nickel Alloy Products',
    image: '/nickel-alloy-pipes-tubes.jpg',
    tagline: 'High-nickel alloy pipes and tubes for extreme corrosion and heat resistance',
    description: 'Nickel and nickel-alloy pipes and tubes engineered for the most aggressive chemical, marine and high-temperature service conditions.',
    productTypes: [
      { name: 'Nickel Alloy 200 Pipes & Tubes', grade: 'Nickel 200 (UNS N02200)', sizes: baseSizes, standard: 'ASTM B161 / B163', desc: 'Commercially pure wrought nickel with excellent resistance to caustic alkalis and low-temperature corrosion.' },
      { name: 'Nickel Alloy 201 Pipes & Tubes', grade: 'Nickel 201 (UNS N02201)', sizes: baseSizes, standard: 'ASTM B161 / B163', desc: 'Low-carbon version of Nickel 200, resisting graphitization in high-temperature caustic service above 315°C.' },
      { name: 'Monel 400 Pipes & Tubes', grade: 'Monel 400 (UNS N04400)', sizes: baseSizes, standard: 'ASTM B165 / B167', desc: 'Nickel-copper alloy with outstanding resistance to seawater, hydrofluoric acid and reducing environments.' },
      { name: 'Monel K500 Pipes & Tubes', grade: 'Monel K-500 (UNS N05500)', sizes: baseSizes, standard: 'ASTM B865', desc: 'Age-hardenable nickel-copper alloy combining Monel 400 corrosion resistance with roughly triple the strength.' },
      { name: 'Inconel 600 Pipes & Tubes', grade: 'Inconel 600 (UNS N06600)', sizes: baseSizes, standard: 'ASTM B167 / B517', desc: 'Nickel-chromium alloy with high strength and oxidation resistance up to 1093°C.' },
      { name: 'Inconel 601 Pipes & Tubes', grade: 'Inconel 601 (UNS N06601)', sizes: baseSizes, standard: 'ASTM B167 / B517', desc: 'Aluminum-bearing nickel-chromium alloy giving outstanding resistance to high-temperature oxidation and thermal cycling.' },
      { name: 'Inconel 625 Pipes & Tubes', grade: 'Inconel 625 (UNS N06625)', sizes: baseSizes, standard: 'ASTM B444 / B704', desc: 'Nickel-chromium-molybdenum alloy with exceptional strength and fatigue resistance from cryogenic to 980°C.' },
      { name: 'Inconel 800 Pipes & Tubes', grade: 'Incoloy 800 (UNS N08800)', sizes: baseSizes, standard: 'ASTM B407 / B514', desc: 'Iron-nickel-chromium alloy resisting oxidation, carburization and sulfidation at elevated temperature.' },
      { name: 'Inconel 825 Pipes & Tubes', grade: 'Incoloy 825 (UNS N08825)', sizes: baseSizes, standard: 'ASTM B423 / B704', desc: 'Nickel-iron-chromium alloy with molybdenum and copper for resistance to both reducing and oxidizing acids.' },
      { name: 'Alloy 20 Pipes & Tubes', grade: 'Alloy 20 (UNS N08020)', sizes: baseSizes, standard: 'ASTM B729 / B468', desc: 'Nickel-iron-chromium alloy developed specifically for resistance to hot sulfuric acid.' },
      { name: 'Hastelloy C276 Pipes & Tubes', grade: 'Hastelloy C-276 (UNS N10276)', sizes: baseSizes, standard: 'ASTM B622 / B619', desc: 'Nickel-molybdenum-chromium alloy offering resistance to pitting, crevice and stress-corrosion cracking in highly oxidizing and reducing media.' },
    ]
  }),
  standardProduct({
    slug: 'copper-alloy-pipes-tubes',
    name: 'Copper Alloy Pipes & Tubes',
    category: 'Pipes & Tubes',
    materialCategory: 'Copper Nickel Products',
    image: '/copper-alloy-pipes-tubes.jpg',
    tagline: 'Cupro nickel pipes and tubes engineered for seawater and marine service',
    description: 'Copper-nickel (cupro nickel) seamless and welded pipes and tubes offering outstanding resistance to seawater corrosion, biofouling and erosion-corrosion in marine and desalination applications.',
    productTypes: [
      { name: 'Copper Nickel 90/10 Pipes & Tubes', grade: 'Copper Nickel 90/10 (UNS C70600)', sizes: baseSizes, standard: 'ASTM B466 / B467 / B111', desc: 'The standard marine-grade cupro nickel alloy, valued for biofouling resistance and excellent seawater corrosion resistance.' },
      { name: 'Copper Nickel 70/30 Pipes & Tubes', grade: 'Copper Nickel 70/30 (UNS C71500)', sizes: baseSizes, standard: 'ASTM B466 / B467 / B111', desc: 'Higher-nickel cupro nickel alloy offering greater strength and erosion-corrosion resistance in high-velocity seawater service.' },
    ]
  }),

  // Butt Welded Fittings
  standardProduct({
    slug: 'stainless-butt-welded-fittings',
    name: 'Stainless Butt Welded Fittings',
    category: 'Butt Welded Fittings',
    materialCategory: 'Stainless Steel Products',
    image: '/stainless-butt-weld.webp',
    tagline: 'Elbows, tees, reducers & caps engineered for high-pressure piping circuits',
    description: 'Premium buttweld fittings manufactured to international standards.',
    productTypes: productTypes_ss_buttweld
  }),
  standardProduct({
    slug: 'carbon-butt-welded-fittings',
    name: 'Carbon Butt Welded Fittings',
    category: 'Butt Welded Fittings',
    materialCategory: 'Carbon Steel Products',
    image: '/carbon-butt-weld-fittings.jpg',
    tagline: 'Carbon steel buttweld fittings for industrial piping',
    description: 'Durable carbon steel buttweld fittings.',
    productTypes: productTypes_cs_buttweld
  }),
  standardProduct({
    slug: 'duplex-butt-welded-fittings',
    name: 'Duplex Butt Welded Fittings',
    category: 'Butt Welded Fittings',
    materialCategory: 'Duplex Steel Products',
    image: '/duplex-butt-weld.webp',
    tagline: 'Duplex buttweld fittings for corrosion-resistant piping',
    description: 'High-performance duplex buttweld fittings.',
    productTypes: productTypes_duplex_fittings
  }),
  standardProduct({
    slug: 'alloy-butt-welded-fittings',
    name: 'Alloy Butt Welded Fittings',
    category: 'Butt Welded Fittings',
    materialCategory: 'Alloy Steel Products',
    image: '/alloy-butt-weld.webp',
    tagline: 'Alloy steel buttweld fittings for high-temperature service',
    description: 'Heat-resistant alloy buttweld fittings.',
    productTypes: productTypes_alloy_buttweld
  }),
  standardProduct({
    slug: 'nickel-alloy-butt-welded-fittings',
    name: 'Nickel Alloy Butt Welded Fittings',
    category: 'Butt Welded Fittings',
    materialCategory: 'Nickel Alloy Products',
    image: '/nickel-alloy-butt-weld-fittings.jpg',
    tagline: 'Nickel alloy buttweld fittings for the most aggressive chemical and marine service',
    description: 'Buttweld fittings across the full nickel and high-nickel alloy family for extreme corrosion and high-temperature service.',
    productTypes: productTypes_nickel_buttweld
  }),
  standardProduct({
    slug: 'copper-alloy-butt-welded-fittings',
    name: 'Copper Alloy Butt Welded Fittings',
    category: 'Butt Welded Fittings',
    materialCategory: 'Copper Nickel Products',
    image: '/copper-alloy-butt-weld-fittings.jpg',
    tagline: 'Cupro nickel buttweld fittings for seawater and marine piping systems',
    description: 'Copper-nickel buttweld fittings offering outstanding resistance to seawater corrosion and biofouling.',
    productTypes: [
      { name: 'Copper Nickel 90/10 Buttweld Fittings', grade: 'Copper Nickel 90/10 (UNS C70600)', sizes: baseSizes, standard: 'ASTM B466 / B467', desc: 'The standard marine-grade cupro nickel alloy, valued for biofouling resistance and excellent seawater corrosion resistance.' },
      { name: 'Copper Nickel 70/30 Buttweld Fittings', grade: 'Copper Nickel 70/30 (UNS C71500)', sizes: baseSizes, standard: 'ASTM B466 / B467', desc: 'Higher-nickel cupro nickel alloy offering greater strength and erosion-corrosion resistance in high-velocity seawater service.' },
    ]
  }),

  // Flanges
  standardProduct({
    slug: 'stainless-steel-flanges',
    name: 'Stainless Steel Flanges',
    category: 'Flanges',
    materialCategory: 'Stainless Steel Products',
    image: '/ss-flanges-1.webp',
    tagline: 'Precision-forged flanges in every face and pressure class for leak-tight joints',
    description: 'Precision-machined stainless steel flanges for piping connections across every ASTM F-grade.',
    productTypes: [
      { name: 'Stainless Steel F304 Flanges', grade: 'ASTM A182 F304 (UNS S30400)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'Standard general-purpose austenitic stainless flange grade for moderate corrosive and atmospheric service.' },
      { name: 'Stainless Steel F304L Flanges', grade: 'ASTM A182 F304L (UNS S30403)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'Low-carbon version of F304, resisting carbide precipitation and intergranular corrosion after welding.' },
      { name: 'Stainless Steel F304H Flanges', grade: 'ASTM A182 F304H (UNS S30409)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'Higher-carbon F304 variant giving improved creep and stress-rupture strength at elevated temperature.' },
      { name: 'Stainless Steel F310 Flanges', grade: 'ASTM A182 F310 (UNS S31000)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'High-chromium-nickel grade with excellent oxidation resistance for high-temperature furnace and heat-treatment piping.' },
      { name: 'Stainless Steel F316 Flanges', grade: 'ASTM A182 F316 (UNS S31600)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'Molybdenum-bearing grade with markedly better resistance to pitting and crevice corrosion in chloride environments.' },
      { name: 'Stainless Steel F316L Flanges', grade: 'ASTM A182 F316L (UNS S31603)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'Low-carbon version of F316, the standard choice for welded chemical and pharmaceutical piping.' },
      { name: 'Stainless Steel F317 Flanges', grade: 'ASTM A182 F317 (UNS S31700)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'Higher-molybdenum grade offering superior pitting resistance versus F316 in sulfite and sulfuric process streams.' },
      { name: 'Stainless Steel F317L Flanges', grade: 'ASTM A182 F317L (UNS S31703)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'Low-carbon F317 variant for welded assemblies requiring maximum resistance to sensitization.' },
      { name: 'Stainless Steel F321 Flanges', grade: 'ASTM A182 F321 (UNS S32100)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'Titanium-stabilized grade resisting intergranular corrosion in the 425-870°C weld heat-affected zone.' },
      { name: 'Stainless Steel F347 Flanges', grade: 'ASTM A182 F347 (UNS S34700)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'Niobium-stabilized grade for high-temperature service where titanium pickup during welding must be avoided.' },
      { name: 'Stainless Steel F904L Flanges', grade: 'ASTM A182 F904L (UNS N08904)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'Super-austenitic grade with high nickel and molybdenum content for the most aggressive acid and chloride environments.' },
    ]
  }),
  standardProduct({
    slug: 'carbon-steel-flanges',
    name: 'Carbon Steel Flanges',
    category: 'Flanges',
    materialCategory: 'Carbon Steel Products',
    image: '/carbon-steel-flanges.jpg',
    tagline: 'Forged carbon steel flanges for general-purpose and structural piping',
    description: 'Precision-forged carbon steel flanges across the common A105 and A694 high-yield grades for piping and structural connections.',
    productTypes: [
      { name: 'Carbon Steel A105 Flanges', grade: 'ASTM A105', sizes: baseSizes, standard: 'ASTM A105 / ASME B16.5', desc: 'The standard forged carbon steel flange grade for general-purpose process and utility piping.' },
      { name: 'Carbon Steel A694 F42 Flanges', grade: 'ASTM A694 F42', sizes: baseSizes, standard: 'ASTM A694 / ASME B16.5', desc: 'High-yield carbon steel flange grade for moderate-pressure cross-country pipeline connections.' },
      { name: 'Carbon Steel A694 F46 Flanges', grade: 'ASTM A694 F46', sizes: baseSizes, standard: 'ASTM A694 / ASME B16.5', desc: 'High-yield carbon steel flange grade offering an intermediate strength step up for pipeline service.' },
      { name: 'Carbon Steel A694 F52 Flanges', grade: 'ASTM A694 F52', sizes: baseSizes, standard: 'ASTM A694 / ASME B16.5', desc: 'Widely used high-yield carbon steel flange grade for cross-country oil and gas pipeline connections.' },
      { name: 'Carbon Steel A694 F56 Flanges', grade: 'ASTM A694 F56', sizes: baseSizes, standard: 'ASTM A694 / ASME B16.5', desc: 'High-yield carbon steel flange grade allowing thinner sections for high-pressure transmission piping.' },
      { name: 'Carbon Steel A694 F60 Flanges', grade: 'ASTM A694 F60', sizes: baseSizes, standard: 'ASTM A694 / ASME B16.5', desc: 'High-strength carbon steel flange grade for demanding long-distance, high-pressure pipeline projects.' },
      { name: 'Carbon Steel A694 F65 Flanges', grade: 'ASTM A694 F65', sizes: baseSizes, standard: 'ASTM A694 / ASME B16.5', desc: 'Higher-strength carbon steel flange grade reducing wall thickness and weight on major pipelines.' },
      { name: 'Carbon Steel A694 F70 Flanges', grade: 'ASTM A694 F70', sizes: baseSizes, standard: 'ASTM A694 / ASME B16.5', desc: 'The highest-strength common A694 flange grade for major high-pressure pipeline connections.' },
      { name: 'Carbon Steel A350 LF2 Flanges', grade: 'ASTM A350 LF2', sizes: baseSizes, standard: 'ASTM A350 / ASME B16.5', desc: 'Low-temperature carbon steel flange grade with guaranteed impact toughness for cold service.' },
      { name: 'Carbon Steel A350 LF3 Flanges', grade: 'ASTM A350 LF3', sizes: baseSizes, standard: 'ASTM A350 / ASME B16.5', desc: 'Nickel-alloy low-temperature flange grade with guaranteed impact toughness down to cryogenic service.' },
    ]
  }),
  standardProduct({
    slug: 'alloy-steel-flanges',
    name: 'Alloy Steel Flanges',
    category: 'Flanges',
    materialCategory: 'Alloy Steel Products',
    image: '/alloy-steel-flanges.jpg',
    tagline: 'Chrome-moly forged flanges for high-temperature refinery and power piping',
    description: 'Forged alloy steel flanges across the standard chrome-molybdenum F-grades for high-temperature, high-pressure piping connections.',
    productTypes: [
      { name: 'Alloy Steel F1 Flanges', grade: 'ASTM A182 F1', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: '0.5% molybdenum alloy steel flange grade for moderate-temperature refinery and process piping.' },
      { name: 'Alloy Steel F5 Flanges', grade: 'ASTM A182 F5', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: '5% chromium alloy steel flange grade for high-temperature refinery and process piping.' },
      { name: 'Alloy Steel F9 Flanges', grade: 'ASTM A182 F9', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: '9% chromium alloy steel flange grade offering enhanced oxidation resistance at elevated temperatures.' },
      { name: 'Alloy Steel F11 Flanges', grade: 'ASTM A182 F11', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: '1.25% chromium, 0.5% molybdenum flange grade widely used in power plant and refinery piping.' },
      { name: 'Alloy Steel F22 Flanges', grade: 'ASTM A182 F22', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: '2.25% chromium, 1% molybdenum flange grade for high-temperature, high-pressure steam and process piping.' },
      { name: 'Alloy Steel F91 Flanges', grade: 'ASTM A182 F91', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'Modified 9Cr-1Mo flange grade with superior creep strength for supercritical power plant piping.' },
    ]
  }),
  standardProduct({
    slug: 'duplex-flanges',
    name: 'Duplex Steel Flanges',
    category: 'Flanges',
    materialCategory: 'Duplex Steel Products',
    image: '/duplex-steel-flanges.jpg',
    tagline: 'Duplex and super duplex forged flanges for chloride and high-strength service',
    description: 'Forged duplex and super duplex flanges combining high strength with excellent resistance to chloride stress corrosion cracking.',
    productTypes: [
      { name: 'Duplex Steel F51 Flanges', grade: 'ASTM A182 F51 (UNS S31803/S32205)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'The workhorse duplex flange grade, giving roughly double the yield strength of standard austenitic stainless.' },
      { name: 'Duplex Steel F60 Flanges', grade: 'ASTM A182 F60 (UNS S32304)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'Lean duplex flange grade with lower alloy content, offering a cost-effective step up from austenitic stainless.' },
      { name: 'Super Duplex Steel F53 Flanges', grade: 'ASTM A182 F53 (UNS S32750)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'A higher-alloy super duplex flange grade for the most demanding offshore and high-chloride service.' },
      { name: 'Super Duplex Steel F55 Flanges', grade: 'ASTM A182 F55 (UNS S32760)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'Premium super duplex flange grade combining exceptional strength with resistance to chloride stress corrosion cracking.' },
    ]
  }),

  // Forged Fittings
  standardProduct({
    slug: 'stainless-forged-fittings',
    name: 'Stainless Forged Fittings',
    category: 'Forged Fittings',
    materialCategory: 'Stainless Steel Products',
    image: '/stainless-forged-fittings.webp',
    tagline: 'Socket-weld & threaded forged fittings built for high-pressure instrumentation lines',
    description: 'Premium forged fittings for critical piping systems.',
    productTypes: productTypes_ss_forged
  }),
  standardProduct({
    slug: 'alloy-forged-fittings',
    name: 'Alloy Forged Fittings',
    category: 'Forged Fittings',
    materialCategory: 'Alloy Steel Products',
    image: '/alloy-forged-fittings.webp',
    tagline: 'Alloy steel forged fittings for high-pressure applications',
    description: 'Heat-resistant forged fittings.',
    productTypes: productTypes_alloy_forged
  }),

  // Fasteners
  standardProduct({
    slug: 'stainless-fasteners',
    name: 'Stainless Fasteners',
    category: 'Fasteners',
    materialCategory: 'Stainless Steel Products',
    image: '/stainless-fasteners.webp',
    tagline: 'Stud bolts, hex bolts & nuts manufactured to exacting torque and corrosion specs',
    description: 'Comprehensive range of fasteners for all applications.',
    productTypes: productTypes_ss_fasteners
  }),
  standardProduct({
    slug: 'carbon-steel-fasteners',
    name: 'Carbon Steel Fasteners',
    category: 'Fasteners',
    materialCategory: 'Carbon Steel Products',
    image: '/carbon-steel-fasteners.jpg',
    tagline: 'Carbon and low-alloy steel fasteners for general pressure piping joints',
    description: 'Stud bolts, nuts and washers in the standard B7/2H/L7 grade family for flanged piping and pressure vessel connections.',
    productTypes: productTypes_cs_fasteners
  }),
  standardProduct({
    slug: 'copper-alloy-fasteners',
    name: 'Copper Alloy Fasteners',
    category: 'Fasteners',
    materialCategory: 'Copper Nickel Products',
    image: '/copper-alloy-fasteners.jpg',
    tagline: 'Cupro nickel fasteners for seawater and marine bolted connections',
    description: 'Copper-nickel fasteners offering excellent resistance to seawater corrosion and biofouling in marine bolted assemblies.',
    productTypes: productTypes_copper_fasteners
  }),
  standardProduct({
    slug: 'duplex-fasteners',
    name: 'Duplex Fasteners',
    category: 'Fasteners',
    materialCategory: 'Duplex Steel Products',
    image: '/duplex-fasteners.webp',
    tagline: 'High-strength duplex fasteners for corrosion-resistant applications',
    description: 'Premium duplex fasteners for demanding environments.',
    productTypes: productTypes_duplex_fasteners
  }),
  standardProduct({
    slug: 'alloy-fasteners',
    name: 'Alloy Fasteners',
    category: 'Fasteners',
    materialCategory: 'Alloy Steel Products',
    image: '/alloy-fasteners.webp',
    tagline: 'Alloy steel fasteners for high-temperature service',
    description: 'Heat-resistant alloy fasteners.',
    productTypes: productTypes_alloy_fasteners
  }),
  standardProduct({
    slug: 'nickel-fasteners',
    name: 'Nickel Fasteners',
    category: 'Fasteners',
    materialCategory: 'Nickel Alloy Products',
    image: '/nickel-fasteners.webp',
    tagline: 'Nickel alloy fasteners for highly corrosive environments',
    description: 'Premium nickel fasteners.',
    productTypes: productTypes_nickel_fasteners
  }),

  // Plates & Sheets
  standardProduct({
    slug: 'stainless-steel-plates',
    name: 'Stainless Steel Plates',
    category: 'Plates & Sheets',
    materialCategory: 'Stainless Steel Products',
    image: '/plates-sheets.jpg',
    tagline: 'Hot & cold rolled sheets, plates and coils stocked across a wide thickness range',
    description: 'Premium stainless steel plates for industrial and structural use.',
    productTypes: productTypes_ss_plates
  }),
  standardProduct({
    slug: 'carbon-steel-plates',
    name: 'Carbon Steel Plates',
    category: 'Plates & Sheets',
    materialCategory: 'Carbon Steel Products',
    image: '/carbon-steel-plates-sheets.webp',
    tagline: 'Durable carbon steel plates for structural applications',
    description: 'High-strength carbon steel plates for heavy-duty use.',
    productTypes: productTypes_cs_plates
  }),
  standardProduct({
    slug: 'alloy-steel-plates',
    name: 'Alloy Steel Plates',
    category: 'Plates & Sheets',
    materialCategory: 'Alloy Steel Products',
    image: '/alloy-steel-plates.webp',
    tagline: 'Alloy steel plates for high-temperature service',
    description: 'Heat-resistant alloy steel plates for industrial furnaces.',
    productTypes: productTypes_alloy_plates
  }),
  standardProduct({
    slug: 'nickel-alloy-plates',
    name: 'Nickel Alloy Plates',
    category: 'Plates & Sheets',
    materialCategory: 'Nickel Alloy Products',
    image: '/nickel-alloy-plates-sheets.webp',
    tagline: 'Nickel alloy plates for highly corrosive applications',
    description: 'Premium nickel alloy plates.',
    productTypes: productTypes_nickel_plates
  }),

  // Round Bar & Wire
  standardProduct({
    slug: 'stainless-round-bars',
    name: 'Stainless Round Bars',
    category: 'Round Bar & Wire',
    materialCategory: 'Stainless Steel Products',
    image: '/round-bar-wire.jpg',
    tagline: 'Bright bars and wires precision-finished for machining and fabrication',
    description: 'Premium round bars for machining and fabrication.',
    productTypes: productTypes_ss_bars
  }),
  standardProduct({
    slug: 'carbon-round-bars',
    name: 'Carbon Round Bars',
    category: 'Round Bar & Wire',
    materialCategory: 'Carbon Steel Products',
    image: '/carbon-steel-bar-wire.webp',
    tagline: 'Carbon steel bars for structural and fabrication use',
    description: 'Durable carbon steel bars.',
    productTypes: productTypes_cs_bars
  }),
  standardProduct({
    slug: 'alloy-round-bars',
    name: 'Alloy Round Bars',
    category: 'Round Bar & Wire',
    materialCategory: 'Alloy Steel Products',
    image: '/alloy-steel-bar.webp',
    tagline: 'Alloy steel bars for high-temperature applications',
    description: 'Heat-resistant alloy steel bars.',
    productTypes: productTypes_alloy_bars
  }),
  standardProduct({
    slug: 'nickel-round-bars',
    name: 'Nickel Round Bars',
    category: 'Round Bar & Wire',
    materialCategory: 'Nickel Alloy Products',
    image: '/nickel-alloy-round-bar.webp',
    tagline: 'Nickel alloy bars for corrosion resistance',
    description: 'Premium nickel round bars.',
    productTypes: productTypes_nickel_bars
  }),
  standardProduct({
    slug: 'copper-nickel-round-bars',
    name: 'Copper Nickel Round Bars',
    category: 'Round Bar & Wire',
    materialCategory: 'Copper Nickel Products',
    image: '/copper-nickel-round-bar.webp',
    tagline: 'Copper nickel bars for marine applications',
    description: 'Corrosion-resistant copper nickel bars.',
    productTypes: productTypes_cuni
  }),

  // Perforated Sheets
  standardProduct({
    slug: 'stainless-perforated-sheets',
    name: 'Stainless Perforated Sheets',
    category: 'Perforated Sheets',
    materialCategory: 'Stainless Steel Products',
    image: '/perforated-sheets.jpg',
    tagline: 'Custom-perforated sheets for filtration, architecture and screening applications',
    description: 'Quality perforated sheets for industrial use.',
    productTypes: productTypes_ss_perforated
  }),
  standardProduct({
    slug: 'mild-perforated-sheets',
    name: 'Mild Perforated Sheets',
    category: 'Perforated Sheets',
    materialCategory: 'Carbon Steel Products',
    image: '/mild-steel-perforated.webp',
    tagline: 'Mild steel perforated sheets for general applications',
    description: 'Cost-effective perforated sheets.',
    productTypes: productTypes_cs_perforated
  }),
  standardProduct({
    slug: 'aluminium-perforated-sheets',
    name: 'Aluminium Perforated Sheets',
    category: 'Perforated Sheets',
    materialCategory: 'Other Products',
    image: '/aluminium-perforated.webp',
    tagline: 'Lightweight aluminium perforated sheets',
    description: 'Durable aluminium perforated sheets.',
    productTypes: productTypes_alu
  }),

  // Electropolished Fittings
  standardProduct({
    slug: 'electropolished-fittings',
    name: 'Electropolished Fittings',
    category: 'Electropolished Fittings',
    materialCategory: 'Stainless Steel Products',
    image: '/pharma-fittings-main.webp',
    tagline: 'Mirror-finish fittings engineered for pharma, dairy and high-purity process lines',
    description: 'GMP-compliant fittings for biotech and pharmaceutical industries.',
    productTypes: productTypes_ss_epfittings
  }),
  standardProduct({
    slug: 'dairy-fittings',
    name: 'Dairy Fittings',
    category: 'Electropolished Fittings',
    materialCategory: 'Stainless Steel Products',
    image: '/dairy-fittings-main.webp',
    tagline: 'Dairy-grade fittings for food and beverage processing',
    description: 'Sanitary dairy fittings.',
    productTypes: productTypes_ss_dairy
  }),
  standardProduct({
    slug: 'pharma-fittings',
    name: 'Pharma Fittings',
    category: 'Electropolished Fittings',
    materialCategory: 'Stainless Steel Products',
    image: '/pharma-fittings-product.jpg',
    tagline: 'Pharmaceutical-grade fittings for sterile processes',
    description: 'GMP-compliant pharma fittings.',
    productTypes: productTypes_ss_pharma
  }),

  // Wire Mesh
  standardProduct({
    slug: 'stainless-wire-mesh',
    name: 'Stainless Wire Mesh',
    category: 'Wire Mesh',
    materialCategory: 'Stainless Steel Products',
    image: '/wire-mesh.webp',
    tagline: 'Woven and welded mesh for filtration, sieving and structural reinforcement',
    description: 'Quality wire mesh for filtration and screening.',
    productTypes: productTypes_ss_wiremesh
  }),
  standardProduct({
    slug: 'carbon-wire-mesh',
    name: 'Carbon Wire Mesh',
    category: 'Wire Mesh',
    materialCategory: 'Carbon Steel Products',
    image: '/carbon-steel-wire-mesh.webp',
    tagline: 'Carbon steel wire mesh for industrial screening',
    description: 'Durable carbon steel mesh.',
    productTypes: productTypes_cs_wiremesh
  }),
  standardProduct({
    slug: 'gi-wire-mesh',
    name: 'GI Wire Mesh',
    category: 'Wire Mesh',
    materialCategory: 'Carbon Steel Products',
    image: '/galvanized-wire-mesh.webp',
    tagline: 'Galvanized iron wire mesh for corrosion resistance',
    description: 'Zinc-coated wire mesh.',
    productTypes: productTypes_gi
  }),

  // Instrument Fittings
  standardProduct({
    slug: 'instrument-fittings',
    name: 'Instrument Fittings',
    category: 'Instrument Fittings',
    materialCategory: 'Stainless Steel Products',
    image: '/instrument-fittings.webp',
    tagline: 'Compression & tube fittings engineered for precise instrumentation control lines',
    description: 'Premium instrument fittings for industrial use.',
    productTypes: productTypes_ss_instrument
  }),
  standardProduct({
    slug: 'brass-instrument-fittings',
    name: 'Brass Instrument Fittings',
    category: 'Instrument Fittings',
    materialCategory: 'Other Products',
    image: '/brass-instrument-fittings.webp',
    tagline: 'Brass instrument fittings for general use',
    description: 'Cost-effective brass fittings.',
    productTypes: productTypes_brass
  }),
  standardProduct({
    slug: 'monel-instrument-fittings',
    name: 'Monel Instrument Fittings',
    category: 'Instrument Fittings',
    materialCategory: 'Monel Products',
    image: '/monel-instrument-fittings.webp',
    tagline: 'Monel instrument fittings for corrosion resistance',
    description: 'High-quality monel fittings.',
    productTypes: productTypes_monel_instrument
  }),

  // Valves
  standardProduct({
    slug: 'industrial-valves',
    name: 'Industrial Valves',
    category: 'Valves',
    materialCategory: 'Stainless Steel Products',
    image: '/valves-main.webp',
    tagline: 'Ball, gate, globe and check valves rated for demanding industrial duty cycles',
    description: 'High-quality valves for flow control and isolation.',
    productTypes: productTypes_ss_valves
  }),
  standardProduct({
    slug: 'sanitary-valves',
    name: 'Sanitary Valves',
    category: 'Valves',
    materialCategory: 'Stainless Steel Products',
    image: '/sanitary-valves.webp',
    tagline: 'Hygienic valves for food, dairy and pharmaceutical industries',
    description: 'Cleanable sanitary valves for hygienic applications.',
    productTypes: productTypes_ss_sanitaryvalves
  }),
  standardProduct({
    slug: 'carbon-steel-valves',
    name: 'Carbon Steel Valves',
    category: 'Valves',
    materialCategory: 'Carbon Steel Products',
    image: '/carbon-steel-valves.jpg',
    tagline: 'Cast carbon steel gate, globe and check valves for general-purpose piping',
    description: 'Cast carbon steel valve bodies for general-purpose isolation and flow control in oil, gas and water piping systems.',
    productTypes: productTypes_cs_valves
  }),
  standardProduct({
    slug: 'alloy-steel-valves',
    name: 'Alloy Steel Valves',
    category: 'Valves',
    materialCategory: 'Alloy Steel Products',
    image: '/alloy-steel-valves.webp',
    tagline: 'Alloy steel valves for high-temperature applications',
    description: 'Heat-resistant alloy valves.',
    productTypes: productTypes_alloy_valves
  }),
  standardProduct({
    slug: 'duplex-steel-valves',
    name: 'Duplex Steel Valves',
    category: 'Valves',
    materialCategory: 'Duplex Steel Products',
    image: '/duplex-steel-valves.jpg',
    tagline: 'Duplex and super duplex valve bodies for chloride and high-strength service',
    description: 'Cast duplex and super duplex valve bodies combining high strength with excellent resistance to chloride stress corrosion cracking.',
    productTypes: [
      { name: 'Duplex Steel CD3MN Valves', grade: 'CD3MN Cast Duplex Steel (UNS J92205, cast eq. of 2205)', sizes: baseSizes, standard: 'ASTM A890 / A995', desc: 'Cast equivalent of Duplex 2205, giving roughly double the yield strength of standard austenitic stainless valve bodies.' },
      { name: 'Super Duplex Steel CE3MN Valves', grade: 'CE3MN Cast Super Duplex Steel (UNS J93404, cast eq. of 2507)', sizes: baseSizes, standard: 'ASTM A890 / A995', desc: 'Cast super duplex valve body grade for the most demanding offshore and high-chloride service.' },
    ]
  }),
  standardProduct({
    slug: 'nickel-alloy-valves',
    name: 'Nickel Alloy Valves',
    category: 'Valves',
    materialCategory: 'Nickel Alloy Products',
    image: '/nickel-alloy-valves.jpg',
    tagline: 'Nickel alloy valves for the most aggressive chemical and marine service',
    description: 'Valve bodies across the nickel and high-nickel alloy family for extreme corrosion and high-temperature flow control.',
    productTypes: nickelTypes('Valves')
  }),
  standardProduct({
    slug: 'copper-alloy-valves',
    name: 'Copper Alloy Valves',
    category: 'Valves',
    materialCategory: 'Copper Nickel Products',
    image: '/copper-alloy-valves.jpg',
    tagline: 'Cupro nickel valve bodies for seawater and marine flow control',
    description: 'Copper-nickel valve bodies offering outstanding resistance to seawater corrosion and biofouling.',
    productTypes: [
      { name: 'Copper Nickel 90/10 Valves', grade: 'Copper Nickel 90/10 (UNS C70600)', sizes: baseSizes, standard: 'ASTM B62 / B148', desc: 'The standard marine-grade cupro nickel valve body alloy, valued for biofouling resistance and seawater corrosion resistance.' },
      { name: 'Copper Nickel 70/30 Valves', grade: 'Copper Nickel 70/30 (UNS C71500)', sizes: baseSizes, standard: 'ASTM B62 / B148', desc: 'Higher-nickel cupro nickel valve body alloy offering greater strength and erosion-corrosion resistance in seawater service.' },
    ]
  }),

  // Additional Products
  standardProduct({
    slug: 'stainless-angle-channel',
    name: 'Stainless Angle & Channel',
    category: 'Round Bar & Wire',
    materialCategory: 'Stainless Steel Products',
    image: '/angle-channel-main.webp',
    tagline: 'Stainless steel angles and channels for structural use',
    description: 'Durable stainless steel structural profiles.',
    productTypes: productTypes_ss_anglechannel
  }),
  standardProduct({
    slug: 'stainless-patti-strips',
    name: 'Stainless Patti & Strips',
    category: 'Round Bar & Wire',
    materialCategory: 'Stainless Steel Products',
    image: '/patta-patti-main.webp',
    tagline: 'Stainless steel strips and patta for fabrication',
    description: 'Precision stainless steel strips.',
    productTypes: productTypes_ss_pattistrips
  }),
  standardProduct({
    slug: 'stainless-circles',
    name: 'Stainless Circles',
    category: 'Round Bar & Wire',
    materialCategory: 'Stainless Steel Products',
    image: '/industrial-circles-main.webp',
    tagline: 'Stainless steel circles for manufacturing utensils and parts',
    description: 'High-quality stainless circles.',
    productTypes: productTypes_ss_circles
  }),
  standardProduct({
    slug: 'industrial-rings',
    name: 'Industrial Rings',
    category: 'Round Bar & Wire',
    materialCategory: 'Stainless Steel Products',
    image: '/industrial-rings-main.webp',
    tagline: 'Stainless and alloy steel industrial rings',
    description: 'Precision industrial rings for various applications.',
    productTypes: productTypes_ss_rings
  }),
]

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductType(productSlug: string, typeSlug: string): { product: Product; type: ProductTypeEntry } | undefined {
  const product = getProduct(productSlug)
  if (!product) return undefined
  const type = product.productTypes.find((t) => t.typeSlug === typeSlug)
  if (!type) return undefined
  return { product, type }
}

export function getRelatedProducts(slug: string, count = 4): Product[] {
  const currentProduct = getProduct(slug)
  return products
    .filter((p) => p.slug !== slug && p.category === currentProduct?.category)
    .slice(0, count)
}

export const categoriesList = [
  'All Products', 
  'Pipes & Tubes', 
  'Butt Welded Fittings', 
  'Flanges', 
  'Forged Fittings', 
  'Fasteners', 
  'Plates & Sheets', 
  'Round Bar & Wire', 
  'Perforated Sheets', 
  'Electropolished Fittings', 
  'Electropolished Pipe', 
  'Wire Mesh', 
  'Instrument Fittings', 
  'Valves'
]

export const materialCategories = [
  'All Materials', 
  'Stainless Steel Products', 
  'Carbon Steel Products', 
  'Alloy Steel Products', 
  'Duplex Steel Products', 
  'Super Duplex Steel Products', 
  'Nickel Alloy Products', 
  'Copper Nickel Products', 
  'Inconel Products', 
  'Incoloy Products', 
  'Monel Products', 
  'Hastelloy Products', 
  'Titanium Products'
]

export const applications = [
  'All Applications', 
  'Oil and Gas', 
  'Petrochemical', 
  'Power Generation', 
  'Chemical Processing', 
  'Pharmaceutical', 
  'Food and Beverage', 
  'Water Treatment', 
  'Construction', 
  'Marine', 
  'Mining', 
  'Aerospace'
]
