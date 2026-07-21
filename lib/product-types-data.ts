// Reusable grade / size / type generator — mirrors the depth of grade-wise
// spec tables (grade, standard, size range, form, description) used across
// the industry, applied consistently across every product line.

export type ProductTypeEntry = {
  grade: string
  standard: string
  size: string
  form: string
  description: string
}

type GradeStd = { grade: string; standard: string }

// Grade families keyed by materialCategory (chemistry stays the same across
// product lines; only the governing standard/size/form change by category).
const GRADE_MAP: Record<string, GradeStd[]> = {
  "Stainless Steel Products": [
    { grade: "SS 304", standard: "UNS S30400" },
    { grade: "SS 304L", standard: "UNS S30403" },
    { grade: "SS 316", standard: "UNS S31600" },
    { grade: "SS 316L", standard: "UNS S31603" },
    { grade: "SS 316Ti", standard: "UNS S31635" },
    { grade: "SS 321", standard: "UNS S32100" },
    { grade: "SS 310S", standard: "UNS S31008" },
    { grade: "SS 347", standard: "UNS S34700" },
  ],
  "Carbon Steel Products": [
    { grade: "CS A105", standard: "ASTM A105" },
    { grade: "CS A106 Gr.B", standard: "ASTM A106" },
    { grade: "CS A53 Gr.B", standard: "ASTM A53" },
    { grade: "CS A333 Gr.6", standard: "ASTM A333 (LTCS)" },
    { grade: "CS A516 Gr.70", standard: "ASTM A516" },
    { grade: "CS IS 2062", standard: "IS 2062" },
  ],
  "Alloy Steel Products": [
    { grade: "Alloy Steel P5", standard: "ASTM A335 / A182" },
    { grade: "Alloy Steel P9", standard: "ASTM A335 / A182" },
    { grade: "Alloy Steel P11", standard: "ASTM A335 / A182" },
    { grade: "Alloy Steel P22", standard: "ASTM A335 / A182" },
    { grade: "Alloy Steel P91", standard: "ASTM A335 / A182" },
  ],
  "Duplex Steel Products": [
    { grade: "Duplex 2205", standard: "UNS S32205" },
    { grade: "Duplex 2304", standard: "UNS S32304" },
  ],
  "Super Duplex Steel Products": [
    { grade: "Super Duplex 2507", standard: "UNS S32750" },
    { grade: "Super Duplex UNS S32760", standard: "UNS S32760" },
  ],
  "Nickel Alloy Products": [
    { grade: "Nickel 200/201", standard: "UNS N02200 / N02201" },
    { grade: "Monel 400", standard: "UNS N04400" },
    { grade: "Inconel 600", standard: "UNS N06600" },
    { grade: "Inconel 625", standard: "UNS N06625" },
    { grade: "Incoloy 800/800H", standard: "UNS N08800 / N08810" },
    { grade: "Hastelloy C276", standard: "UNS N10276" },
  ],
}

// Size range shown per product category.
const CATEGORY_SIZE: Record<string, string> = {
  "Pipes": "1/8\" NB to 24\" NB, SCH 5S to SCH XXS",
  "Tubes": "6mm to 101.6mm OD, 0.5mm to 5mm WT",
  "Plates": "3mm to 100mm thickness x up to 2500mm width x up to 12000mm length",
  "Sheets": "0.3mm to 6mm thickness x up to 2000mm width",
  "Coils": "0.3mm to 6mm thickness x up to 1500mm width, coil weight up to 8 MT",
  "Buttweld Fittings": "1/2\" NB to 48\" NB, SCH 5S to SCH XXS",
  "Flanges": "1/2\" NB to 60\" NB, Class 150 to 2500",
  "Forged Fittings": "1/8\" NB to 4\" NB, Class 2000# to 9000#",
  "Valves": "1/2\" NB to 24\" NB, Class 150 to 1500",
  "Fasteners": "M6 to M100 / 1/4\" to 4\" dia",
  "Round Bars": "3.17mm to 400mm dia",
  "Wire": "0.1mm to 12mm wire dia; Mesh 4 to 400 mesh count",
  "Pipe Fittings": "1/2\" to 6\" OD, Tri-clamp / Butt-weld ends",
  "Perforated Sheets": "Custom hole patterns & sheet sizes on request",
  "Electropolished Fittings": "1/2\" NB to 12\" NB",
  "Electropolished Pipe": "1/2\" NB to 12\" NB, Ra <20 on request",
  "Wire Mesh": "Custom mesh count & wire diameter",
  "Instrument Fittings": "1/8\" NB to 2\" tube OD",
}

// Manufacturing form / finish shown per product category.
const CATEGORY_FORM: Record<string, string> = {
  "Pipes": "Seamless, ERW, EFW & Welded",
  "Tubes": "Seamless & Welded, Bright Annealed",
  "Plates": "Hot Rolled Plate & Sheet",
  "Sheets": "Cold Rolled, 2B / BA / No.4 / Mirror Finish",
  "Coils": "Hot Rolled / Cold Rolled Coil",
  "Buttweld Fittings": "Seamless & Fabricated, Butt-weld Ends",
  "Flanges": "Forged, Machined Finish",
  "Forged Fittings": "Forged, Socket-weld / Threaded Ends",
  "Valves": "Flanged End, Screwed End & Butt-weld End",
  "Fasteners": "Hot Forged / Cold Forged, Hex / Socket Head",
  "Round Bars": "Hot Rolled / Cold Drawn / Peeled & Polished",
  "Wire": "Cold Drawn, Bright / Annealed Finish",
  "Pipe Fittings": "Tri-clamp, Butt-weld & Sanitary Ends",
  "Perforated Sheets": "Custom-perforated",
  "Electropolished Fittings": "Mirror-finish",
  "Electropolished Pipe": "High-purity polished",
  "Wire Mesh": "Woven and welded",
  "Instrument Fittings": "Compression & tube fittings",
}

export function generateProductTypes(productName: string, category: string, materialCategory: string): ProductTypeEntry[] {
  const grades = GRADE_MAP[materialCategory] || GRADE_MAP["Stainless Steel Products"]
  const size = CATEGORY_SIZE[category] || "Custom sizes available on request"
  const form = CATEGORY_FORM[category] || "Standard industrial form"

  return grades.map(({ grade, standard }) => ({
    grade,
    standard,
    size,
    form,
    description: `${productName} manufactured in ${grade} (${standard}), supplied in ${size.toLowerCase()}. Offered in ${form.toLowerCase()} as per international quality norms and dispatched with complete mill test certification.`,
  }))
}

export function generateAvailableSizes(category: string): string[] {
  const size = CATEGORY_SIZE[category] || "Custom sizes available on request"
  return [size, "Custom / non-standard sizes on request"]
}
