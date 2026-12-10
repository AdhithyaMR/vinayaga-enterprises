export interface WorkProject {
  id: string;
  title: string;
  location: string;
  category:
    | "PVC Doors"
    | "PVC Interiors"
    | "UPVC Interiors"
    | "UPVC Windows"
    | "Wooden Doors"
    | "Water Tanks";
  brandUsed: string;
  summary: string;
  scope: string[];
  image: string;
  imageAlt: string;
  isShowcaseSample: boolean;
}

export const workCategories = [
  "All",
  "PVC Doors",
  "PVC Interiors",
  "UPVC Interiors",
  "UPVC Windows",
  "Wooden Doors",
  "Water Tanks",
] as const;

export const beforeAfterShowcase = {
  title: "Kitchen & Utility Doorway Transformation",
  location: "Sample Residential Renovation, Puducherry",
  description:
    "Drag the slider to compare a bare utility space before installation against a bright, moisture-proof modular PVC kitchen and sleek UPVC glazed partition finish.",
  beforeImage: "/images/project-renovation-before.webp",
  beforeAlt: "Unfinished kitchen and utility room before PVC interior installation",
  afterImage: "/images/project-renovation-after.webp",
  afterAlt: "Completed modular PVC kitchen and UPVC partition doorway after installation",
  highlights: [
    "Waterproof PVC base & wall cabinets in warm ivory and forest green",
    "Slim UPVC framed glass partition for natural light flow",
    "Clean washable surfaces built for coastal humidity",
  ],
};

export const workProjects: WorkProject[] = [
  {
    id: "villa-upvc-glazing",
    title: "Courtyard Villa UPVC French Doors & Sliding Windows",
    location: "Puducherry (Sample Showcase)",
    category: "UPVC Windows",
    brandUsed: "ARC / Real Plast",
    summary:
      "Floor-to-ceiling UPVC sliding and French window installation opening onto a landscaped courtyard for abundant daylight and acoustic insulation.",
    scope: [
      "Multi-chamber steel-reinforced UPVC profiles",
      "Clear toughened safety glass panels",
      "Weather-sealed EPDM gaskets for coastal rain protection",
    ],
    image: "/images/project-villa-windows.webp",
    imageAlt: "Modern villa courtyard with floor-to-ceiling UPVC windows and French doors",
    isShowcaseSample: true,
  },
  {
    id: "modular-pvc-kitchen",
    title: "Moisture-Proof Modular PVC Kitchen Suite",
    location: "Puducherry (Sample Showcase)",
    category: "PVC Interiors",
    brandUsed: "Star Plastic / Qute",
    summary:
      "Two-tone modular PVC kitchen combining matte ivory overhead storage with warm walnut base units and concealed profile handles.",
    scope: [
      "100% waterproof under-sink PVC carcass",
      "Soft-close stainless steel hinges",
      "Warm LED task lighting integration",
    ],
    image: "/images/cat-pvc-interiors.webp",
    imageAlt: "Modular PVC kitchen with matte ivory and walnut woodgrain cabinets",
    isShowcaseSample: true,
  },
  {
    id: "upvc-wardrobe-console",
    title: "Master Suite UPVC Wardrobe & Living Console",
    location: "Puducherry (Sample Showcase)",
    category: "UPVC Interiors",
    brandUsed: "Qute / Real Plast",
    summary:
      "Full-height rigid UPVC wardrobe and coordinated TV unit with brushed gold trim lines and matte charcoal accents.",
    scope: [
      "Zero-sag rigid UPVC shutter construction",
      "Integrated loft storage bays",
      "Termite-proof and moisture-resistant finish",
    ],
    image: "/images/cat-upvc-interiors.webp",
    imageAlt: "Contemporary UPVC wardrobe and wall-mounted living room console",
    isShowcaseSample: true,
  },
  {
    id: "teak-main-door",
    title: "Solid Teak Main Entrance Door with Brass Inlay",
    location: "Puducherry (Sample Showcase)",
    category: "Wooden Doors",
    brandUsed: "Curated Timber Collection",
    summary:
      "Statement main entrance door crafted from seasoned teak with refined vertical brass inlay lines and satin PU finish.",
    scope: [
      "Heavy-section seasoned main door shutter",
      "Brushed brass geometric inlay accents",
      "Compatible with mortise and smart locks",
    ],
    image: "/images/cat-wooden-doors.webp",
    imageAlt: "Solid teak main entrance door with brass inlay in white plaster foyer",
    isShowcaseSample: true,
  },
  {
    id: "designer-pvc-doors",
    title: "Waterproof Woodgrain & Ivory PVC Door Package",
    location: "Puducherry (Sample Showcase)",
    category: "PVC Doors",
    brandUsed: "Star Plastic / Qute",
    summary:
      "Coordinated interior and washroom PVC door installation balancing natural teak textures with crisp ivory panels.",
    scope: [
      "100% waterproof bathroom and utility doors",
      "Matching PVC/WPC frames",
      "Brushed gold architectural levers",
    ],
    image: "/images/cat-pvc-doors.webp",
    imageAlt: "Modern waterproof PVC doors in teak woodgrain and matte ivory",
    isShowcaseSample: true,
  },
  {
    id: "terrace-water-tanks",
    title: "Dual Multi-Layer Rooftop Water Storage Setup",
    location: "Puducherry (Sample Showcase)",
    category: "Water Tanks",
    brandUsed: "Multi-Layer UV Series",
    summary:
      "High-capacity UV-stabilized overhead polymer water tanks installed neatly on a tiled rooftop terrace platform.",
    scope: [
      "Food-grade virgin polymer inner lining",
      "Thermal foam insulation mid-layer",
      "Wind-secure threaded inspection lids",
    ],
    image: "/images/cat-water-tanks.webp",
    imageAlt: "Overhead UV-stabilized polymer water tanks installed on modern rooftop",
    isShowcaseSample: true,
  },
];
