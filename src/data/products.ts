export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductModel {
  name: string;
  description: string;
  finishType: string;
}

export interface ProductCategory {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  summary: string;
  fullDescription: string;
  heroImage: string;
  heroAlt: string;
  gallery: { src: string; alt: string; caption: string }[];
  authorizedBrands: string[];
  models: ProductModel[];
  colors: { name: string; hex: string }[];
  designs: string[];
  specifications: ProductSpec[];
  applications: string[];
  whatsappEnquiry: string;
  seoTitle: string;
  seoDescription: string;
}

export const productCategories: ProductCategory[] = [
  {
    slug: "pvc-doors",
    name: "PVC Doors",
    shortName: "PVC Doors",
    tagline: "100% Waterproof, Termite-Proof & Coastal-Ready Doors",
    summary:
      "Durable single-panel, flush, and designer embossed PVC doors engineered for bathrooms, bedrooms, utility rooms, and humid Puducherry homes.",
    fullDescription:
      "Vinayaga Enterprises supplies precision-built PVC doors from trusted brands including Star Plastic and Qute. Designed to withstand constant moisture without swelling, warping, or termite damage, our PVC door collection pairs practical strength with clean woodgrain, matte ivory, and contemporary routed finishes.",
    heroImage: "/images/cat-pvc-doors.webp",
    heroAlt:
      "Waterproof PVC doors in teak woodgrain and matte ivory finishes at Vinayaga Enterprises Puducherry",
    gallery: [
      {
        src: "/images/cat-pvc-doors.webp",
        alt: "PVC designer flush and woodgrain doors display",
        caption: "Teak Woodgrain & Matte Ivory PVC Doors with Brushed Brass Hardware",
      },
      {
        src: "/images/project-renovation-after.webp",
        alt: "Installed PVC door and modular interior doorway",
        caption: "Clean Interior Doorway & Moisture-Safe Kitchen Transition",
      },
    ],
    authorizedBrands: ["Star Plastic", "Qute"],
    models: [
      {
        name: "Heavy-Duty Solid Flush PVC Door",
        description:
          "Smooth architectural door leaf ideal for bathrooms, toilets, and utility spaces requiring maximum moisture resistance.",
        finishType: "Matte / Gloss Solid",
      },
      {
        name: "Woodgrain Laminated PVC Door",
        description:
          "Warm teak, walnut, and rosewood surface textures offering timber aesthetics with zero maintenance.",
        finishType: "Textured Woodgrain",
      },
      {
        name: "3D CNC & Designer Panel PVC Door",
        description:
          "Contemporary geometric grooves and decorative insert panels tailored for bedrooms and study rooms.",
        finishType: "Embossed / Routed",
      },
    ],
    colors: [
      { name: "Ivory White", hex: "#F5F2EA" },
      { name: "Golden Teak", hex: "#9E6B3B" },
      { name: "Dark Walnut", hex: "#4E3424" },
      { name: "Charcoal Grey", hex: "#383D3B" },
      { name: "Sage Green", hex: "#3A5A4A" },
    ],
    designs: [
      "Minimalist Vertical Flute",
      "Classic Raised Moulding",
      "Frosted Glass Vision Panel",
      "Dual-Tone Wood & Ivory",
    ],
    specifications: [
      { label: "Standard Thickness", value: "24 mm / 28 mm / 30 mm (Model Dependent)" },
      { label: "Frame Compatibility", value: "PVC Frame, WPC Frame, or Existing Frame" },
      { label: "Moisture Resistance", value: "100% Waterproof & Swell-Free" },
      { label: "Pest Protection", value: "Termite-Proof & Borer-Free" },
      { label: "Custom Sizing", value: "Cut-to-size available per site measurement" },
    ],
    applications: ["Bathrooms & Washrooms", "Bedrooms", "Balcony Utility Doors", "Commercial Restrooms"],
    whatsappEnquiry:
      "Hello Vinayaga Enterprises (Puducherry), I am interested in PVC Doors (Star Plastic / Qute). Please share available models, sizes, and price details.",
    seoTitle: "PVC Doors in Puducherry | Star Plastic & Qute — Vinayaga Enterprises",
    seoDescription:
      "Explore waterproof, termite-proof PVC doors in Puducherry from Star Plastic and Qute at Vinayaga Enterprises. View flush, woodgrain & designer models.",
  },
  {
    slug: "pvc-interiors",
    name: "PVC Interiors",
    shortName: "PVC Interiors",
    tagline: "Modular Kitchens, Wardrobes & Lofts Built for Humidity",
    summary:
      "Washable, termite-proof modular PVC kitchens, wardrobe shutters, lofts, and pooja units crafted for clean modern living.",
    fullDescription:
      "Upgrade damp-prone kitchen cabinets and bedroom storage with Star Plastic and Qute PVC interior systems from Vinayaga Enterprises. Our modular PVC panels resist coastal humidity, oil stains, and termites while offering crisp matte, glossy, and wood-textured finishes tailored to your room layout.",
    heroImage: "/images/cat-pvc-interiors.webp",
    heroAlt:
      "Modular PVC kitchen cabinetry in ivory and walnut woodgrain by Vinayaga Enterprises Puducherry",
    gallery: [
      {
        src: "/images/cat-pvc-interiors.webp",
        alt: "Modern modular PVC kitchen cabinets with warm under-cabinet lighting",
        caption: "Modular PVC Kitchen with Ivory Upper Cabinets & Walnut Base Units",
      },
      {
        src: "/images/project-renovation-after.webp",
        alt: "Completed PVC modular kitchen renovation",
        caption: "Full Kitchen Upgrade — Clean Washable PVC Finish",
      },
    ],
    authorizedBrands: ["Star Plastic", "Qute"],
    models: [
      {
        name: "Modular PVC Kitchen Cabinets",
        description:
          "Base units, wall-mounted overhead cabinets, and under-sink waterproof shutters with soft-close hinge support.",
        finishType: "High-Gloss / Matte Laminate",
      },
      {
        name: "PVC Wardrobe & Loft Shutters",
        description:
          "Lightweight, warp-free hinged and sliding wardrobe doors with clean aluminum or PVC edge trims.",
        finishType: "Woodgrain / Dual-Tone",
      },
      {
        name: "PVC Crockery, TV & Pooja Units",
        description:
          "Custom-proportioned living room display consoles and compact pooja mandapam cabinetry.",
        finishType: "Designer Paneling",
      },
    ],
    colors: [
      { name: "Warm Ivory", hex: "#F4EFE6" },
      { name: "Forest Green", hex: "#144D3A" },
      { name: "Natural Oak", hex: "#B58D5B" },
      { name: "Matte Charcoal", hex: "#2A2E2C" },
      { name: "Champagne Gold Accent", hex: "#C6A253" },
    ],
    designs: [
      "Handleless Gola-Style Profile",
      "Fluted Glass & PVC Frame Shutters",
      "Two-Tone Kitchen Combinations",
      "Full-Height Loft & Wardrobe Integration",
    ],
    specifications: [
      { label: "Board Core", value: "High-Density Rigid PVC Foam / Hollow Profile" },
      { label: "Water & Steam Resistance", value: "100% Waterproof — Ideal Under Sinks" },
      { label: "Hardware", value: "Stainless Steel Hinges & Telescopic Channels" },
      { label: "Maintenance", value: "Wipe-Clean Stain-Resistant Surface" },
      { label: "Fire Behavior", value: "Self-Extinguishing Flame Retardant Grade" },
    ],
    applications: ["Modular Kitchens", "Bedroom Wardrobes", "Ceiling Lofts", "Washroom Vanities"],
    whatsappEnquiry:
      "Hello Vinayaga Enterprises (Puducherry), I want to enquire about PVC Interiors (Modular Kitchen / Wardrobe / Loft). Please share quotation details.",
    seoTitle: "PVC Interiors & Modular Kitchens in Puducherry | Vinayaga Enterprises",
    seoDescription:
      "Waterproof PVC modular kitchens, wardrobes, and loft interiors in Puducherry by Vinayaga Enterprises featuring Star Plastic and Qute systems.",
  },
  {
    slug: "upvc-interiors",
    name: "UPVC Interiors",
    shortName: "UPVC Interiors",
    tagline: "Heavy-Duty Architectural Cabinetry & Wall Systems",
    summary:
      "High-rigidity UPVC modular wardrobes, kitchens, TV consoles, and office partitions engineered for long-term structural stability.",
    fullDescription:
      "For spaces demanding extra screw-holding strength and crisp architectural alignment, Vinayaga Enterprises provides premium UPVC interior systems from Qute, ARC, and Real Plast. Unplasticized PVC resists sagging over wide wardrobe spans, withstands coastal climate fluctuations, and maintains a refined satin-matte aesthetic.",
    heroImage: "/images/cat-upvc-interiors.webp",
    heroAlt:
      "Contemporary UPVC modular wardrobe and TV console interior in Puducherry",
    gallery: [
      {
        src: "/images/cat-upvc-interiors.webp",
        alt: "Modern living room with UPVC wardrobes and wall-mounted console",
        caption: "Full-Height UPVC Wardrobe & Integrated Living Console",
      },
      {
        src: "/images/hero-interior.webp",
        alt: "Architectural living room featuring UPVC interior trim",
        caption: "Cohesive Living Room & Hallway Interior Finish",
      },
    ],
    authorizedBrands: ["Qute", "ARC", "Real Plast"],
    models: [
      {
        name: "UPVC Heavy-Duty Modular Kitchen",
        description:
          "Rigid unplasticized carcasses and shutters engineered to support heavy stone countertops and daily kitchen wear.",
        finishType: "Satin Matte / Textured",
      },
      {
        name: "UPVC Floor-to-Ceiling Wardrobes",
        description:
          "Sleek sliding or swing wardrobes with internal drawer organizers, hanging bays, and loft compartments.",
        finishType: "Oak / Ivory / Charcoal",
      },
      {
        name: "UPVC Partition & Study Workstations",
        description:
          "Clean acoustic-friendly room dividers, TV feature walls, and compact home-office desks.",
        finishType: "Architectural Laminate",
      },
    ],
    colors: [
      { name: "Pearl White", hex: "#F7F6F2" },
      { name: "Slate Charcoal", hex: "#2D3230" },
      { name: "Smoked Teak", hex: "#7C5836" },
      { name: "Deep Olive Green", hex: "#1B4332" },
      { name: "Brushed Gold Trim", hex: "#C6A253" },
    ],
    designs: [
      "Slim Aluminum-Framed Glass Wardrobe",
      "Matte Charcoal & Gold Inlay Console",
      "Floor-to-Ceiling Seamless Shutters",
      "L-Shaped & Parallel Kitchen Layouts",
    ],
    specifications: [
      { label: "Material Grade", value: "Lead-Free Rigid Unplasticized PVC (UPVC)" },
      { label: "Structural Rigidity", value: "High Flexural Strength & Zero Sagging" },
      { label: "Coastal Durability", value: "Zero Rust, Rot, or Termite Infestation" },
      { label: "Edge Banding", value: "Precision Heat-Sealed Matching Edge Profiles" },
      { label: "Fabrication", value: "Custom Measured & Installed On-Site" },
    ],
    applications: ["Master Bedrooms", "Executive Kitchens", "Living Room Consoles", "Clinic & Office Interiors"],
    whatsappEnquiry:
      "Hello Vinayaga Enterprises (Puducherry), I would like details and pricing for UPVC Interiors (Qute / ARC / Real Plast).",
    seoTitle: "UPVC Interiors & Wardrobes in Puducherry | Qute, ARC, Real Plast",
    seoDescription:
      "Shop rigid, termite-proof UPVC wardrobes, kitchens, and TV units in Puducherry from Qute, ARC, and Real Plast at Vinayaga Enterprises.",
  },
  {
    slug: "upvc-windows",
    name: "UPVC Windows",
    shortName: "UPVC Windows",
    tagline: "Multi-Chamber Thermal & Acoustic Comfort for Puducherry Homes",
    summary:
      "Precision sliding, casement, French, and ventilator UPVC windows built for sea-breeze durability, noise reduction, and energy efficiency.",
    fullDescription:
      "Built for Puducherry's bright sunshine, coastal humidity, and monsoon rains, our ARC and Real Plast UPVC window systems combine multi-chamber insulated frames with galvanized steel reinforcement. Enjoy smoother operation, reduced street noise, cooler interiors, and dust-tight sealing without repainting or corrosion.",
    heroImage: "/images/cat-upvc-windows.webp",
    heroAlt:
      "White and charcoal multi-chamber UPVC sliding and casement windows overlooking a sunlit terrace",
    gallery: [
      {
        src: "/images/cat-upvc-windows.webp",
        alt: "Multi-chamber UPVC sliding and casement window detail",
        caption: "Twin-Track Sliding & Casement UPVC Window System",
      },
      {
        src: "/images/project-villa-windows.webp",
        alt: "Modern villa facade with floor-to-ceiling UPVC French windows",
        caption: "Full-Height Villa French Doors & Courtyard UPVC Glazing",
      },
    ],
    authorizedBrands: ["ARC", "Real Plast"],
    models: [
      {
        name: "2-Track & 3-Track UPVC Sliding Windows",
        description:
          "Space-saving smooth-gliding panels with optional integrated mosquito mesh track for effortless ventilation.",
        finishType: "White / Charcoal / Wood Foil",
      },
      {
        name: "Side-Hung Casement & French Windows",
        description:
          "Outward or inward opening sashes with heavy-duty friction stays and EPDM double weather gaskets.",
        finishType: "Multi-Chamber Reinforced",
      },
      {
        name: "Fixed Picture, Top-Hung & Exhaust Ventilators",
        description:
          "Custom architectural glazing for stairwells, bathrooms, and double-height living spaces.",
        finishType: "Clear / Frosted / Tinted Glass",
      },
    ],
    colors: [
      { name: "Classic Alpine White", hex: "#FFFFFF" },
      { name: "Anthracite Charcoal", hex: "#2F3533" },
      { name: "Golden Oak Foil", hex: "#A8743E" },
      { name: "Dark Walnut Foil", hex: "#4D3324" },
    ],
    designs: [
      "3-Track Sliding with Mosquito Mesh",
      "Georgian Bar Heritage French Windows",
      "Corner Bay & L-Angle Glazing",
      "Arch & Louvered Bathroom Ventilators",
    ],
    specifications: [
      { label: "Profile Construction", value: "Multi-Chamber UV-Stabilized UPVC" },
      { label: "Reinforcement", value: "Galvanized Iron (GI) Steel Core" },
      { label: "Glass Options", value: "5mm–8mm Single, Toughened, or Double Glazed (DGU)" },
      { label: "Sealing & Locking", value: "EPDM Weather Gaskets & Multi-Point Locks" },
      { label: "Maintenance", value: "No Rust, No Peeling Paint, Easy Wipe-Clean" },
    ],
    applications: ["Villas & Independent Homes", "Apartments", "Coastal Balconies", "Commercial Showrooms"],
    whatsappEnquiry:
      "Hello Vinayaga Enterprises (Puducherry), I need a quote for UPVC Windows (ARC / Real Plast). Please let me know about site measurement.",
    seoTitle: "UPVC Windows in Puducherry | ARC & Real Plast — Vinayaga Enterprises",
    seoDescription:
      "Authorized dealer for ARC and Real Plast UPVC sliding, casement, and French windows in Puducherry. Coastal-ready, noise-reducing & UV-stabilized.",
  },
  {
    slug: "wooden-doors",
    name: "Wooden Doors",
    shortName: "Wooden Doors",
    tagline: "Timeless Solid Timber & Engineered Designer Entrance Doors",
    summary:
      "Grand teak main entrance doors, flush wooden doors, and laminated designer interior doors crafted for warmth and lasting strength.",
    fullDescription:
      "Make an unforgettable first impression with Vinayaga Enterprises' curated Wooden Door collection. From stately carved and brass-inlaid main entrance doors to precision-calibrated engineered flush and veneer doors for bedrooms, every shutter is seasoned and finished to offer classic warmth and dependable security.",
    heroImage: "/images/cat-wooden-doors.webp",
    heroAlt:
      "Luxury solid teak wooden main entrance door with gold brass inlay at Vinayaga Enterprises Puducherry",
    gallery: [
      {
        src: "/images/cat-wooden-doors.webp",
        alt: "Solid teak main entrance wooden door with brass geometric inlay",
        caption: "Main Entrance Teak Door with Subtle Brushed Brass Inlay",
      },
      {
        src: "/images/hero-interior.webp",
        alt: "Wooden interior door paired with modern living space",
        caption: "Coordinated Interior Timber & Glass Architectural Finish",
      },
    ],
    authorizedBrands: ["Curated Timber & Engineered Door Collection"],
    models: [
      {
        name: "Main Entrance Teak & Designer Doors",
        description:
          "Heavy-section seasoned timber doors featuring traditional panels, clean vertical flutes, or subtle brass inlay lines.",
        finishType: "Natural PU Polish / Melamine",
      },
      {
        name: "Flush & Laminated Bedroom Doors",
        description:
          "Dimensionally stable blockboard-core flush doors finished in scratch-resistant decorative laminates or veneers.",
        finishType: "Teak Veneer / Matte Laminate",
      },
      {
        name: "Solid Wood Frames (Chaukhat)",
        description:
          "Precision-planed door frames sized to match your masonry openings with clean rebate joints.",
        finishType: "Seasoned Hardwood",
      },
    ],
    colors: [
      { name: "Royal Burma Teak", hex: "#8B572A" },
      { name: "Honey Oak", hex: "#B98348" },
      { name: "Espresso Walnut", hex: "#3D2618" },
      { name: "Natural Satin Finish", hex: "#A67549" },
    ],
    designs: [
      "Brushed Brass Strip Minimalist Door",
      "Traditional Vertical Groove Main Door",
      "Double-Leaf Grand Pooja / Foyer Door",
      "Flush Veneer Bedroom Door",
    ],
    specifications: [
      { label: "Door Thickness", value: "32 mm / 35 mm / 38 mm / 45 mm (Main Doors)" },
      { label: "Core Options", value: "Seasoned Solid Timber / High-Density Tubular & Solid Core" },
      { label: "Surface Treatment", value: "PU Matte, Satin Melamine, or High-Pressure Laminate" },
      { label: "Hardware Compatibility", value: "Mortise Locks, Smart Digital Locks & Brass Handles" },
      { label: "Sizing", value: "Standard & Custom Architectural Heights" },
    ],
    applications: ["Main Villa Entrances", "Living & Pooja Rooms", "Master Bedrooms", "Office Cabins"],
    whatsappEnquiry:
      "Hello Vinayaga Enterprises (Puducherry), I am looking for Wooden Doors (Main Entrance / Bedroom). Please share available designs and specifications.",
    seoTitle: "Wooden Doors & Teak Main Doors in Puducherry | Vinayaga Enterprises",
    seoDescription:
      "Discover solid teak main entrance doors, engineered veneer doors, and flush wooden doors in Puducherry at Vinayaga Enterprises.",
  },
  {
    slug: "water-tanks",
    name: "Water Tanks",
    shortName: "Water Tanks",
    tagline: "Multi-Layer UV-Stabilized Hygienic Water Storage Solutions",
    summary:
      "Food-grade virgin polymer overhead and loft water tanks built to keep stored water cool, algae-free, and safe under harsh sunlight.",
    fullDescription:
      "Protect your household water supply with multi-layered, UV-stabilized polymer water tanks available at Vinayaga Enterprises, Puducherry. Built with food-grade inner layers, thermal insulation mid-layers, and rugged ribbed outer shells, our tanks resist heat absorption, cracking, and algae growth across every season.",
    heroImage: "/images/cat-water-tanks.webp",
    heroAlt:
      "Clean multi-layer UV-stabilized overhead polymer water storage tanks on modern terrace",
    gallery: [
      {
        src: "/images/cat-water-tanks.webp",
        alt: "Ivory white and charcoal UV-stabilized overhead water tanks on tiled roof",
        caption: "Multi-Layer Overhead Terrace Tanks (Ivory & Charcoal Variants)",
      },
    ],
    authorizedBrands: ["Multi-Layer Virgin Polymer Series"],
    models: [
      {
        name: "3-Layer & 4-Layer Overhead Terrace Tanks",
        description:
          "Insulated foam/black-shield middle layer keeps water noticeably cooler even on peak summer rooftops.",
        finishType: "UV-Stabilized Ribbed Shell",
      },
      {
        name: "Compact Indoor Loft Tanks",
        description:
          "Low-profile horizontal and vertical polymer tanks tailored for bathroom and kitchen loft spaces.",
        finishType: "Space-Saving Rectangular / Cylindrical",
      },
      {
        name: "High-Capacity Commercial & Apartment Tanks",
        description:
          "Heavy-duty 2000L to 5000L+ storage tanks engineered with reinforced structural ribs for apartments and businesses.",
        finishType: "Heavy-Duty Virgin Polymer",
      },
    ],
    colors: [
      { name: "Cool Ivory White", hex: "#F3F2ED" },
      { name: "Granite Charcoal", hex: "#2F3331" },
      { name: "Terracotta Gold", hex: "#C28E3A" },
    ],
    designs: [
      "Threaded Wind-Proof Inspection Lid",
      "Stress-Relieving Ribbed Cylindrical Body",
      "Compact Loft Rectangular Profile",
      "Multi-Layer Anti-Algae Inner Lining",
    ],
    specifications: [
      { label: "Available Capacities", value: "300 L, 500 L, 750 L, 1000 L, 1500 L, 2000 L, 3000 L, 5000 L" },
      { label: "Inner Layer", value: "100% Virgin Food-Grade Polymer (BPA-Free)" },
      { label: "UV & Heat Protection", value: "Carbon-Black UV Barrier + Foam Thermal Mid-Layer" },
      { label: "Algae Resistance", value: "Opaque Light-Blocking Construction" },
      { label: "Placement", value: "Rooftop Terraces, Ground Stands & Indoor Lofts" },
    ],
    applications: ["Residential Rooftops", "Bathroom Lofts", "Apartment Buildings", "Commercial Complexes"],
    whatsappEnquiry:
      "Hello Vinayaga Enterprises (Puducherry), I want to enquire about Water Tanks. Please share available capacities (500L/1000L/2000L) and prices.",
    seoTitle: "UV-Stabilized Water Tanks in Puducherry | Vinayaga Enterprises",
    seoDescription:
      "Buy multi-layer food-grade overhead and loft water tanks in Puducherry at Vinayaga Enterprises. Available from 300L to 5000L capacities.",
  },
];

export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return productCategories.find((c) => c.slug === slug);
}
