import { ASSETS } from './brand';
import {
  calculateItemPrice,
  getFinalPrice,
  WOOD_GRADE_MAP,
  WOOD_GRADES,
  WoodGradeId,
} from './pricing';

export { calculateItemPrice, getFinalPrice, WOOD_GRADE_MAP, WOOD_GRADES };
export type { WoodGradeId };

export type Category =
  | 'Sofa Sets'
  | 'Beds'
  | 'Pooja Mandirs'
  | 'Dining Tables'
  | 'Study Tables'
  | 'Wardrobes'
  | 'Bookshelves'
  | 'Modular Kitchen & Storage'
  | 'Bedroom Essentials'
  | 'Living & Home Utility'
  | 'Doors, Windows & Curtain Fittings';

export type PolishFinish = 'Honey Oak' | 'Royal Walnut' | 'Natural Teak' | 'Rosewood';

export interface ProductMaterials {
  timberCft: number;
  timberCftLabel: string;
  plywoodBacking: string;
  joineryAdhesive: string;
  hardware: string;
  cushioning?: string;
  polishCoating: string;
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  basePrice: number;
  woodType: string;
  defaultGrade: WoodGradeId;
  cftUsed: number;
  dimensions: string;
  polishOptions: PolishFinish[];
  defaultPolish: PolishFinish;
  materialsUsed: ProductMaterials;
  karigarName: string;
  karigarRole: string;
  deliveryNote: string;
  imageUrl: string;
  fallbackImageUrl: string;
  featured: boolean;
  description: string;
  highlights: string[];
  warranty: string;
  leadTime: string;
  availability: string;
}

export const ORDERED_CATEGORIES: readonly Category[] = [
  'Beds',
  'Sofa Sets',
  'Pooja Mandirs',
  'Dining Tables',
  'Study Tables',
  'Wardrobes',
  'Bookshelves',
  'Modular Kitchen & Storage',
  'Bedroom Essentials',
  'Living & Home Utility',
  'Doors, Windows & Curtain Fittings',
];

export const CATEGORIES: readonly ('All' | Category)[] = ['All', ...ORDERED_CATEGORIES];

const CATEGORY_THUMBNAILS: Record<Category, string> = {
  Beds: '/src/assets/images/thumbs/thumb_beds.jpg',
  'Sofa Sets': '/src/assets/images/thumbs/thumb_sofas.jpg',
  'Pooja Mandirs': '/src/assets/images/thumbs/thumb_mandirs.jpg',
  'Dining Tables': '/src/assets/images/thumbs/thumb_dining.jpg',
  'Study Tables': '/src/assets/images/thumbs/thumb_study.jpg',
  Wardrobes: '/src/assets/images/thumbs/thumb_wardrobes.jpg',
  Bookshelves: '/src/assets/images/thumbs/thumb_bookshelves.jpg',
  'Modular Kitchen & Storage': '/src/assets/images/thumbs/thumb_kitchen.jpg',
  'Bedroom Essentials': '/src/assets/images/thumbs/thumb_bedroom.jpg',
  'Living & Home Utility': '/src/assets/images/thumbs/thumb_living.jpg',
  'Doors, Windows & Curtain Fittings': '/src/assets/images/thumbs/thumb_doors.jpg',
};

export function getCategorySectionId(category: Category): string {
  return `category-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
}

export const ALL_POLISH_OPTIONS: PolishFinish[] = [
  'Honey Oak',
  'Royal Walnut',
  'Natural Teak',
  'Rosewood',
];

export const POLISH_FINISHES: readonly {
  name: PolishFinish;
  swatch: string;
  note: string;
}[] = [
  {
    name: 'Honey Oak',
    swatch: '#C28243',
    note: 'Warm golden honey tone showcasing lively grain waves',
  },
  {
    name: 'Royal Walnut',
    swatch: '#4B2F23',
    note: 'Deep stately walnut sheen for formal living & bedrooms',
  },
  {
    name: 'Natural Teak',
    swatch: '#9B6F47',
    note: 'Breathable satin matte finish preserving raw timber warmth',
  },
  {
    name: 'Rosewood',
    swatch: '#632F25',
    note: 'Rich reddish-brown traditional Sheesham heirloom polish',
  },
];

type ProductSeed = readonly [
  name: string,
  imageUrl: string,
  basePrice: number,
  cftUsed: number,
  dimensions: string,
  woodType: string,
  defaultGrade: WoodGradeId,
  defaultPolish: PolishFinish,
  hardware: string,
  description: string,
  cushioning?: string,
];

interface CategoryBlueprint {
  category: Category;
  slug: string;
  subtitle: string;
  karigarName: string;
  karigarRole: string;
  leadTime: string;
  plywoodBacking: string;
  deliveryNote: string;
  seeds: readonly ProductSeed[];
}

const CAT_IMG = (file: string) => `/src/assets/images/catalog/${file}`;

/**
 * 11 Categories × 5 Distinct Designs = 55 Unique Solid-Wood Furniture Products.
 * STRICT UNIQUENESS RULE: Every single product has its own dedicated, non-repeated
 * verified local interior photograph matching its exact design and room category.
 */
const CATEGORY_BLUEPRINTS: readonly CategoryBlueprint[] = [
  {
    category: 'Sofa Sets',
    slug: 'sofa',
    subtitle: '3+1+1 Carved Sets, L-Shape Loungers, Diwans & Indoor Jhulas',
    karigarName: 'Ustad Rameshwar Mistri',
    karigarRole: 'Master Living-Room Joiner & Hand-Carver (28 yrs exp · Tetulmari)',
    leadTime: '14–18 days from Tetulmari workshop',
    plywoodBacking: '18mm ISI-Marked BWP Marine Gurjan Plywood (under-seat storage decks — zero MDF)',
    deliveryNote:
      'Wrapped with dustproof stretch film + cushions vacuum-sealed; placed directly in your living room.',
    seeds: [
      [
        '5-Seater (3+1+1) Royal Carved Sheesham Sofa',
        ASSETS.heroLiving,
        58500,
        12.8,
        '3-Seater 76" L + Two 1-Seaters 32" W',
        'Rajasthani Sheesham',
        'grade-a',
        'Royal Walnut',
        'Hand-carved floral crest rails & interlocking tenon arm joints',
        'Signature Dhanbad drawing-room set combining heirloom carving with washable linen upholstery.',
        '40-Density Sleepwell HR cushions in breathable unbleached oatmeal linen',
      ],
      [
        'L-Shape Corner Solid Teak Sofa with Lounger',
        CAT_IMG('sofa_02_lshape.jpg'),
        61800,
        13.4,
        '96" L × 68" Chaise × 33" D × 34" H',
        'Indian Teak (Sagwan)',
        'grade-a',
        'Honey Oak',
        'Interlocking SS sectional connectors & solid slatted seat deck',
        'Maximizes family seating in corner living rooms with a full-length slatted solid-wood frame.',
        '40-Density Feather-Foam deep lounge cushions in warm sand weave',
      ],
      [
        '3-Seater Mid-Century Burma Teak Sofa',
        CAT_IMG('sofa_03_midcentury.jpg'),
        36500,
        7.4,
        '74" L × 31" D × 33" H',
        'Burma Teak',
        'grade-a-plus',
        'Natural Teak',
        'Angled tapered solid legs & contoured wooden backrest rail',
        'Sculpted low-profile arms and oil-rubbed Burma Teak frame tailored for modern flats.',
        '40-Density HR cushions in warm saddle leatherette with terracotta throw pillows',
      ],
      [
        'Carved Rajasthani Wooden Diwan with Bolsters',
        CAT_IMG('sofa_04_diwan.jpg'),
        34200,
        9.2,
        '76" L × 36" D × 33" H',
        'Rajasthani Sheesham',
        'grade-a',
        'Rosewood',
        'Hand-carved jaali side panels, turned legs & brass corner cleats',
        'Beloved Indian living-room diwan daybed crafted with a carved crown crest and bolster cushions.',
        '40-Density mattress pad + 2 round bolsters & 4 handloom accent pillows',
      ],
      [
        'Traditional Indoor Teak Jhula Swing Sofa',
        CAT_IMG('sofa_05_jhula.jpg'),
        46500,
        9.8,
        'Swing Seat 62" W × 26" D · Heavy Brass Chains',
        'CP Sagwan / Burma Teak',
        'grade-a-plus',
        'Honey Oak',
        'Heavy-duty cast solid brass chains (350 kg rated) & silent ceiling bearing hooks',
        'Indoor living-room or veranda wooden swing suspended on decorative antique brass chains.',
        '40-Density seat mattress + 4 linen scatter cushions included',
      ],
    ],
  },
  {
    category: 'Beds',
    slug: 'bed',
    subtitle: 'Carved King Beds, Four-Poster Canopies, Hydraulic & Platform Beds',
    karigarName: 'Suresh Vishwakarma',
    karigarRole: 'Senior Bedroom & Heavy Joinery Karigar (24 yrs exp · Dhanbad)',
    leadTime: '12–16 days from Tetulmari workshop',
    plywoodBacking: '18mm & 12mm ISI-Marked BWP Marine Gurjan Plywood (storage box base — zero MDF)',
    deliveryNote:
      '3-layer packed dispatch + free on-site master carpenter bed assembly in Dhanbad & Bokaro.',
    seeds: [
      [
        'Royal Maharaja Carved King Bed',
        ASSETS.kingBed,
        62000,
        16.5,
        '78" L × 72" W × 48" H (King)',
        'Burma Teak / Sheesham',
        'grade-a-plus',
        'Royal Walnut',
        'Heavy-duty solid brass cleats & 304-grade SS storage lift hinges',
        'Hand-chiseled crown headboard with deep four-compartment under-bed storage box.',
      ],
      [
        'Four-Poster Canopy Sagwan King Bed',
        CAT_IMG('bed_02_canopy.jpg'),
        66500,
        17.8,
        '80" L × 74" W × 84" H (King Canopy)',
        'CP Sagwan / Burma Teak',
        'grade-a-plus',
        'Royal Walnut',
        'Concealed heavy-gauge brass barrel bolts & interlocking mortised tie beams',
        'Four solid turned hardwood posts with carved headboard suited for breathable cotton drapes.',
      ],
      [
        'Hydraulic Storage Honey Teak Queen Bed',
        CAT_IMG('bed_03_hydraulic.jpg'),
        48500,
        13.8,
        '78" L × 60" W × 42" H (Queen)',
        'Indian Teak (Sagwan)',
        'grade-a',
        'Honey Oak',
        '304-grade Stainless Steel 125 kg dual hydraulic lift + recessed headboard shelves',
        'Effortless single-hand hydraulic under-bed storage paired with handy built-in headboard niches.',
      ],
      [
        'Low-Floor Japanese Platform Sheesham Bed',
        CAT_IMG('bed_04_platform.jpg'),
        36500,
        11.4,
        '82" L × 66" W × 28" H (Queen)',
        'Rajasthani Sheesham',
        'grade-a',
        'Natural Teak',
        'Reinforced solid-wood central spine beam with brass corner gussets',
        'Minimalist wide mitered floating ledge supported by breathable solid timber slats.',
      ],
      [
        'Cane-Headboard Solid Teak Queen Bed',
        CAT_IMG('bed_05_cane.jpg'),
        47200,
        12.6,
        '78" L × 60" W × 43" H (Queen)',
        'Burma Teak / Indian Teak',
        'grade-a-plus',
        'Honey Oak',
        'Hand-woven natural rattan cane lattice locked inside mortised teak rails',
        'Airy colonial-veranda aesthetic tailored for warm Jharkhand summers and restful bedrooms.',
      ],
    ],
  },
  {
    category: 'Pooja Mandirs',
    slug: 'mandir',
    subtitle: 'Floor Gopuram, Wall-Mounted LED, Lotus Jaali & Dome Devghars',
    karigarName: 'Birendra Sharma',
    karigarRole: 'Master Mandir & Fine Jaali Carver (21 yrs exp · Tetulmari)',
    leadTime: '7–12 days from Tetulmari workshop',
    plywoodBacking: '12mm ISI-Marked BWP Marine Gurjan Plywood (sanctum back & samagri drawers)',
    deliveryNote:
      'Foam-wrapped delivery with brass bells & wall cleats included; free wall mounting in Dhanbad.',
    seeds: [
      [
        'Grand Gopuram Carved Teak Floor Mandir',
        ASSETS.poojaMandir,
        34500,
        6.4,
        '36" W × 20" D × 64" H',
        'Burma Teak / CP Sagwan',
        'grade-a-plus',
        'Royal Walnut',
        'Solid antique brass bells, Ebco pull-out diya tray & carved brass handles',
        'Tiered temple gopuram crown with intricately hand-carved pillars and spacious samagri drawers.',
      ],
      [
        'Wall-Mounted Compact Sheesham Pooja Ghar',
        CAT_IMG('mandir_02_wall.jpg'),
        11800,
        2.6,
        '22" W × 12" D × 28" H',
        'Rajasthani Sheesham',
        'grade-a',
        'Honey Oak',
        'Concealed warm 3000K LED top strip, brass wall cleats & carved prasad drawer',
        'Space-saving apartment wall temple with concealed wiring and serene warm sanctum glow.',
      ],
      [
        'Lotus Jaali-Door Temple with Brass Bells',
        CAT_IMG('mandir_03_jaali.jpg'),
        24800,
        4.5,
        '30" W × 18" D × 46" H',
        'Rajasthani Sheesham',
        'grade-a',
        'Honey Oak',
        'Pierced lotus jaali shutters, hanging brass ghanti bells & twin samagri drawers',
        'Hand-cut lotus jaali doors keep airflow steady while framing deities gracefully inside.',
      ],
      [
        'Dome-Top Sagwan Devghar with Brass Kalash',
        CAT_IMG('mandir_04_dome.jpg'),
        27900,
        5.1,
        '32" W × 18" D × 56" H',
        'CP Sagwan',
        'grade-a-plus',
        'Natural Teak',
        'Hand-turned fluted wooden dome, solid brass kalash finial & Ebco drawer slide',
        'Traditional North Indian dome-crowned floor devghar with turned pillars and deep altar.',
      ],
      [
        'Pooja Room Carved Jaali Partition & Mandir Set',
        CAT_IMG('mandir_05_partition.jpg'),
        36000,
        7.2,
        'Mandir 36" W + Jaali Screen 36" W × 78" H',
        'CP Sagwan / Sheesham',
        'grade-a-plus',
        'Royal Walnut',
        'Floor-to-ceiling jaali privacy screen, warm LED canopy & double storage base',
        'Creates a dedicated serene prayer alcove inside open-plan living-dining halls.',
      ],
    ],
  },
  {
    category: 'Dining Tables',
    slug: 'dining',
    subtitle: '4, 6 & 8-Seater Solid Teak, Bench-Style & Round Pedestal Dining Sets',
    karigarName: 'Manoj Mistri',
    karigarRole: 'Master Plank Seasoning & Dining Specialist (23 yrs exp · Dhanbad)',
    leadTime: '12–18 days from Tetulmari workshop',
    plywoodBacking: '100% Solid Hardwood top & legs (12mm BWP Marine Ply under cushioned seats only)',
    deliveryNote:
      'Padded corner-guarded transport + free leveling & chair alignment on delivery day.',
    seeds: [
      [
        '6-Seater Royal Sheesham Dining Set',
        ASSETS.teakDining,
        54500,
        10.5,
        'Table 70" L × 36" W × 30" H · 6 Chairs',
        'Rajasthani Sheesham',
        'grade-a',
        'Honey Oak',
        'Mortise-and-tenon corner blocks with heavy SS leg hanger bolts',
        'Thick solid Sheesham planks paired with six high-back slatted family dining chairs.',
        '40-Density Sleepwell HR seat pads in spill-resistant oatmeal linen',
      ],
      [
        '4-Seater Compact Solid Teak Dining Set',
        CAT_IMG('dining_02_4seater.jpg'),
        38500,
        7.2,
        'Table 42" L × 42" W × 30" H · 4 Chairs',
        'Indian Teak (Sagwan)',
        'grade-a',
        'Natural Teak',
        'Flush-tucking apron joinery with rust-proof brass washers',
        'Apartment-sized square solid teak table whose four upholstered chairs tuck neatly underneath.',
        '40-Density HR foam seats & backrests wrapped in warm cream cotton-linen',
      ],
      [
        '8-Seater Grand Banquet Sagwan Dining Set',
        CAT_IMG('dining_03_8seater.jpg'),
        65500,
        13.8,
        'Table 88" L × 40" W × 30" H · 8 Chairs',
        'CP Sagwan / Burma Teak',
        'grade-a-plus',
        'Royal Walnut',
        'Hand-carved scrolled chair backs & heavy solid timber apron beams',
        'Crafted for joint-family feasts and festive dinners with generous elbow room for eight.',
        '40-Density Feather-Foam seats in warm cream weave',
      ],
      [
        '6-Seater Modern Bench-Style Sheesham Set',
        CAT_IMG('dining_04_bench.jpg'),
        49800,
        9.8,
        'Table 68" L × 36" W · 4 Chairs + Solid Bench',
        'Rajasthani Sheesham',
        'grade-a',
        'Royal Walnut',
        'Reinforced bench trestle tenons & solid brass corner plates',
        'Space-smart solid hardwood bench tucks neatly under one side while seating three easily.',
        'Removable 40-Density seat pads with washable covers',
      ],
      [
        'Round Pedestal 4-Seater Teak Dining Set',
        CAT_IMG('dining_05_round.jpg'),
        36800,
        6.9,
        'Table 46" Dia × 30" H · 4 Slatted Chairs',
        'Indian Teak (Sagwan)',
        'grade-a',
        'Honey Oak',
        'Lathe-turned central pillar pedestal with 4-point cross-foot stability',
        'Child-safe round solid teak top encouraging close family conversation in square dining nooks.',
      ],
    ],
  },
  {
    category: 'Study Tables',
    slug: 'study',
    subtitle: 'Executive Desks, Student Hutches, L-Shape WFH & Roll-Top Desks',
    karigarName: 'Prakash Vishwakarma',
    karigarRole: 'Precision Drawer & Office Joinery Karigar (18 yrs exp · Tetulmari)',
    leadTime: '8–12 days from Tetulmari workshop',
    plywoodBacking: '12mm ISI-Marked BWP Marine Gurjan Plywood (drawer bottoms & back panels)',
    deliveryNote:
      'Delivered pre-aligned or assembled on-site with smooth Hettich/Ebco drawer calibration.',
    seeds: [
      [
        'Executive Solid Sheesham Desk with 3 Drawers',
        ASSETS.studyDesk,
        22900,
        5.2,
        '54" L × 26" W × 30" H',
        'Rajasthani Sheesham',
        'grade-a',
        'Honey Oak',
        '3 Hettich Soft-Close Telescopic Channels & antique brass drop pulls',
        'Spacious work-from-home desk with hand-cut dovetail drawer fronts and clean cable routing.',
      ],
      [
        'Student Study Table with Bookshelf Hutch',
        CAT_IMG('study_02_hutch.jpg'),
        18500,
        4.8,
        '42" L × 22" W × 62" H',
        'Rajasthani Sheesham',
        'grade-a',
        'Natural Teak',
        'Ebco telescopic center drawer slide & solid upper 3-bay textbook hutch',
        'Keeps textbooks, study lamp, and notebooks organized within reach for exam preparation.',
      ],
      [
        'L-Shaped Corner Home-Office Teak Desk',
        CAT_IMG('study_03_lshape.jpg'),
        29400,
        6.9,
        '60" L × 48" Return × 24" D × 30" H',
        'Burma Teak / Indian Teak',
        'grade-a-plus',
        'Honey Oak',
        'Hettich soft-close 3-drawer file pedestal & solid corner joinery brackets',
        'Dual-zone L-surface separates monitor workstation from writing and paperwork space.',
      ],
      [
        'Compact Writing Desk with Keyboard Tray',
        CAT_IMG('study_04_compact.jpg'),
        13800,
        3.4,
        '40" L × 20" W × 30" H',
        'Seasoned Mango / Sheesham',
        'grade-b',
        'Honey Oak',
        'Ebco ball-bearing pull-out keyboard tray & mortised panel side legs',
        'Slim 20-inch depth slides neatly beside a bedroom window or compact study corner.',
      ],
      [
        'Vintage Roll-Top Secretary Desk',
        CAT_IMG('study_05_rolltop.jpg'),
        28900,
        6.6,
        '46" L × 24" W × 44" H',
        'CP Sagwan',
        'grade-a-plus',
        'Rosewood',
        'Hand-fitted wooden tambour roll-top slats, brass lock & interior pigeonholes',
        'Roll down the curved wooden tambour shutter at day’s end to lock away confidential papers.',
      ],
    ],
  },
  {
    category: 'Wardrobes',
    slug: 'wardrobe',
    subtitle: '2, 3 & 4-Door Solid Almirahs, Sliding Closets & Carved Armoires',
    karigarName: 'Deepak Vishwakarma',
    karigarRole: 'Lead Wardrobe & Hettich Hardware Specialist (20 yrs exp · Dhanbad)',
    leadTime: '14–20 days from Tetulmari workshop',
    plywoodBacking: '18mm shelves + 12mm ISI-Marked BWP Marine Gurjan Plywood back panel (zero MDF)',
    deliveryNote:
      'Knocked-down modular staircase access available; assembled & door-leveled free on site.',
    seeds: [
      [
        '3-Door Grand Sheesham Wardrobe with Mirror',
        ASSETS.teakWardrobe,
        54500,
        16.8,
        '60" W × 22" D × 78" H',
        'Rajasthani Sheesham',
        'grade-a',
        'Royal Walnut',
        'Full-length Saint-Gobain mirror, Hettich soft-close hinges & brushed brass pulls',
        'Saree hanging bay, adjustable shelves, lockable jewellery drawer & full dressing mirror.',
      ],
      [
        '2-Door Classic Teak Almirah with Bottom Drawers',
        CAT_IMG('wardrobe_02_2door.jpg'),
        38900,
        12.2,
        '42" W × 21" D × 76" H',
        'Indian Teak (Sagwan)',
        'grade-a',
        'Honey Oak',
        '2 deep Ebco soft-close bottom drawers, SS hanging rod & antique brass knobs',
        'Everyday Indian solid-wood almirah engineered with zero-sag BWP Marine Ply shelves.',
      ],
      [
        'Sliding-Door Royal Walnut Bedroom Wardrobe',
        CAT_IMG('wardrobe_03_sliding.jpg'),
        56800,
        15.6,
        '64" W × 23" D × 80" H',
        'Rajasthani Sheesham',
        'grade-a',
        'Royal Walnut',
        'Hettich heavy-duty TopLine silent sliding door gear (80 kg per shutter)',
        'Zero outward door swing makes it ideal for bedrooms with tight side-bed clearance.',
      ],
      [
        '4-Door Master Bedroom Sagwan Closet with Loft',
        CAT_IMG('wardrobe_04_4door.jpg'),
        62500,
        19.4,
        '82" W × 22" D × 92" H (With Overhead Loft)',
        'CP Sagwan / Burma Teak',
        'grade-a-plus',
        'Natural Teak',
        'Overhead luggage loft cabinets, Hettich hinges & 3 inner linen drawers',
        'His-and-hers master closet capturing full ceiling height for suitcases and winter quilts.',
      ],
      [
        'Carved-Panel Heritage Burma Teak Armoire',
        CAT_IMG('wardrobe_05_carved.jpg'),
        58900,
        16.2,
        '48" W × 22" D × 78" H',
        'Burma Teak',
        'grade-a-plus',
        'Honey Oak',
        'Deep hand-carved floral shutter panels, solid brass handles & mortise lock',
        'Heirloom bridal trousseau armoire showcasing traditional Tetulmari chisel craftsmanship.',
      ],
    ],
  },
  {
    category: 'Bookshelves',
    slug: 'bookshelf',
    subtitle: 'Glass-Door Library Bookcases, Ladder Racks & Cube Organizers',
    karigarName: 'Prakash Vishwakarma',
    karigarRole: 'Library Cabinetry & Dovetail Specialist (18 yrs exp · Tetulmari)',
    leadTime: '7–12 days from Tetulmari workshop',
    plywoodBacking: '12mm ISI-Marked BWP Marine Gurjan Plywood (backings & enclosed bottom cabinets)',
    deliveryNote:
      'Delivered ready-to-place with optional wall-anchor anti-tip bracket installation.',
    seeds: [
      [
        'Study Bookshelf with Closed Glass Bottom Cabinet',
        ASSETS.woodenBookshelf,
        22200,
        5.5,
        '36" W × 15" D × 74" H',
        'Rajasthani Sheesham',
        'grade-a',
        'Honey Oak',
        '4 thick open hardwood tiers + lower toughened glass double doors with brass knobs',
        'Displays daily books and clay planters above while keeping reference volumes dust-free below.',
      ],
      [
        '5-Tier Ladder Style Sheesham Bookshelf',
        CAT_IMG('bookshelf_02_ladder.jpg'),
        15800,
        4.1,
        '32" W × 15" D × 68" H',
        'Rajasthani Sheesham',
        'grade-a',
        'Natural Teak',
        'Tapered A-frame mortised uprights & concealed brass wall-tip safety anchor',
        'Graduated open shelves showcase hardcovers, small frames, and indoor plants effortlessly.',
      ],
      [
        'Glass-Door Enclosed Teak Library Bookcase',
        CAT_IMG('bookshelf_03_glass.jpg'),
        26800,
        6.4,
        '38" W × 15" D × 76" H',
        'Indian Teak (Sagwan)',
        'grade-a',
        'Royal Walnut',
        'Full-height 5mm toughened clear glass doors, solid brass knobs & key lock',
        'Protects prized book collections, legal volumes, and awards from dust year-round.',
      ],
      [
        'Cube-Grid 9-Compartment Solid Wood Bookcase',
        CAT_IMG('bookshelf_04_cube.jpg'),
        21400,
        5.6,
        '44" W × 14" D × 46" H',
        'Rajasthani Sheesham',
        'grade-a',
        'Royal Walnut',
        'Halved cross-lap timber joinery for crisp 3×3 structural load rigidity',
        'Balanced square cubbies hold oversized coffee-table books and woven storage baskets.',
      ],
      [
        'Tall 6-Shelf Open Solid Teak Book Rack',
        CAT_IMG('bookshelf_05_tall.jpg'),
        18900,
        5.0,
        '40" W × 14" D × 74" H',
        'Indian Teak (Sagwan)',
        'grade-a',
        'Honey Oak',
        '1-inch thick solid hardwood planks rated to 45 kg per shelf tier',
        'Clean full-height home library rack engineered for heavy academic textbooks and archives.',
      ],
    ],
  },
  {
    category: 'Modular Kitchen & Storage',
    slug: 'kitchen',
    subtitle: 'BWP Marine Ply Kitchens, Crockery Cabinets, Islands & Spice Racks',
    karigarName: 'Deepak Vishwakarma',
    karigarRole: 'Modular Kitchen & On-Site Fitting Head (20 yrs exp · Dhanbad)',
    leadTime: '14–22 days (Workshop-built or On-Site Carpentry)',
    plywoodBacking: '18mm ISI-Marked BWP (Boiling Water Proof) Marine Gurjan Plywood carcasses',
    deliveryNote:
      'Available as pre-built Tetulmari modules or on-site kitchen carpentry with free fitting.',
    seeds: [
      [
        'Modular Solid Teak & BWP Marine Ply Kitchen Unit',
        ASSETS.modularKitchen,
        64500,
        11.2,
        '10 ft Base + Overhead Glass Crockery Run',
        'Indian Teak + 18mm BWP Marine Ply',
        'grade-a',
        'Honey Oak',
        'Hettich soft-close tandem drawers, brass handles & warm under-cabinet LED prep',
        'Moisture-proof solid teak facade on waterproof BWP Marine Gurjan carcass built for Indian cooking.',
      ],
      [
        'Solid Teak Glass-Front Crockery & Dinnerware Cabinet',
        CAT_IMG('kitchen_02_crockery.jpg'),
        36800,
        7.8,
        '42" W × 18" D × 76" H',
        'Indian Teak (Sagwan)',
        'grade-a',
        'Honey Oak',
        '5mm toughened clear glass shutters, Hettich soft-close hinges & brass knobs',
        'Showcases fine bone china, brassware, and glassware dust-free beside your dining area.',
      ],
      [
        'Solid Wood Butcher-Block Teak Kitchen Island Counter',
        CAT_IMG('kitchen_03_island.jpg'),
        48900,
        10.4,
        '60" L × 30" W × 36" H + 2 Matching Stools',
        'Burma Teak / Sheesham',
        'grade-a-plus',
        'Natural Teak',
        '2-inch thick butcher-block teak slab top, under-counter bays & matching bar stools',
        'Central chopping, prep, and breakfast island sealed in food-safe matte polyurethane.',
      ],
      [
        'Wall-Mounted Solid Wood Masala Spice & Jar Cabinet',
        CAT_IMG('kitchen_04_spice.jpg'),
        11400,
        2.5,
        '32" W × 10" D × 28" H',
        'Rajasthani Sheesham',
        'grade-a',
        'Honey Oak',
        'Twin glass-front side bays, open center masala shelves & concealed wall cleats',
        'Keeps daily spice jars, tea tins, and pickle barnis neatly organized right above the counter.',
      ],
      [
        'Rolling Solid Sheesham Kitchen Serving Trolley',
        CAT_IMG('kitchen_05_trolley.jpg'),
        14800,
        3.4,
        '32" L × 18" W × 33" H',
        'Rajasthani Sheesham',
        'grade-a',
        'Royal Walnut',
        'Locking heavy-duty swivel castors, solid brass towel bar & 3 deep serving tiers',
        'Glides smoothly from kitchen to dining room carrying hot platters, kettles, and crockery.',
      ],
    ],
  },
  {
    category: 'Bedroom Essentials',
    slug: 'bedroom-ess',
    subtitle: 'Dressing Tables, Bedside Nightstands, Chests of Drawers & Mirrors',
    karigarName: 'Suresh Vishwakarma',
    karigarRole: 'Senior Bedroom & Mirror-Frame Karigar (24 yrs exp · Dhanbad)',
    leadTime: '7–12 days from Tetulmari workshop',
    plywoodBacking: '12mm ISI-Marked BWP Marine Gurjan Plywood (drawer bottoms & mirror backing)',
    deliveryNote:
      'Delivered assembled with protective corner foam and leveled inside your bedroom.',
    seeds: [
      [
        'Carved Teak Dressing Table with Mirror & Stool',
        ASSETS.bedroomDresser,
        24500,
        5.4,
        '36" W × 18" D × 70" H + Cushioned Stool',
        'Indian Teak (Sagwan)',
        'grade-a',
        'Honey Oak',
        'Saint-Gobain arched silvered mirror, 2 Ebco cosmetic drawers & antique brass pulls',
        'Complete bedroom sringar vanity paired with a matching solid-wood cushioned stool.',
        '40-Density woven oatmeal linen stool top cushion included',
      ],
      [
        'Solid Sheesham Bedside Nightstand (Pair of 2)',
        CAT_IMG('bedroom_02_nightstand.jpg'),
        15800,
        3.8,
        'Each 19" W × 16" D × 23" H',
        'Rajasthani Sheesham',
        'grade-a',
        'Honey Oak',
        'Hettich soft-close top drawer, lower shutter cabinet & solid brass knob',
        'Matched left-and-right solid Sheesham nightstands sized cleanly for king and queen beds.',
      ],
      [
        '5-Drawer Tall Solid Sheesham Chest of Drawers',
        CAT_IMG('bedroom_03_chest.jpg'),
        28400,
        6.8,
        '34" W × 18" D × 48" H',
        'Rajasthani Sheesham',
        'grade-a',
        'Royal Walnut',
        '6 full-extension Hettich telescopic channels & cast antique brass bail pulls',
        'Deep linen and winter-wear organizer built with zero-sag BWP Marine Ply drawer bases.',
      ],
      [
        'Upholstered End-of-Bed Storage Bench',
        CAT_IMG('bedroom_04_bench.jpg'),
        18900,
        4.1,
        '52" L × 18" D × 19" H',
        'Indian Teak (Sagwan)',
        'grade-a',
        'Royal Walnut',
        'Soft-close stay hinges revealing spacious under-seat blanket compartment',
        'Comfortable tufted dressing perch at the foot of the bed with hidden quilt storage.',
        '40-Density Sleepwell HR tufted top seat in warm oatmeal linen',
      ],
      [
        'Full-Length Solid Teak Cheval Standing Mirror',
        CAT_IMG('bedroom_05_mirror.jpg'),
        13600,
        2.9,
        '24" W × 18" D × 66" H',
        'Indian Teak (Sagwan)',
        'grade-a',
        'Natural Teak',
        'Tilt-locking solid brass swivel screws & 5mm distortion-free silvered glass',
        'Free-standing bedroom dressing mirror with smooth tilt adjustment and curved trestle feet.',
      ],
    ],
  },
  {
    category: 'Living & Home Utility',
    slug: 'living-util',
    subtitle: 'TV Consoles, Brass Coffee Tables, Shoe Benches, Rockers & Jaali Screens',
    karigarName: 'Manoj Mistri',
    karigarRole: 'Living Utility & Brass-Inlay Karigar (23 yrs exp · Tetulmari)',
    leadTime: '7–12 days from Tetulmari workshop',
    plywoodBacking: '12mm ISI-Marked BWP Marine Gurjan Plywood (console backs & drawer bases)',
    deliveryNote:
      'Delivered ready-to-place in 3-layer protective wrapping across Dhanbad & Jharkhand.',
    seeds: [
      [
        'Solid Sheesham Fluted 65-Inch TV Console Unit',
        ASSETS.livingConsole,
        28900,
        6.8,
        '66" L × 18" D × 24" H',
        'Rajasthani Sheesham',
        'grade-a',
        'Royal Walnut',
        '4 fluted ventilated doors, Hettich soft-close hinges & brushed brass handles',
        'Accommodates up to 65-inch televisions with clean rear cable cutouts and generous media storage.',
      ],
      [
        'Brass-Inlaid Sheesham Center Coffee Table',
        CAT_IMG('living_02_coffee.jpg'),
        16500,
        3.9,
        '46" L × 24" W × 18" H',
        'Rajasthani Sheesham',
        'grade-a',
        'Honey Oak',
        'Flush hand-fitted antique brass corner medallions & mortised tapered legs',
        'Low-slung living room center table crafted from thick kiln-seasoned Sheesham planks.',
      ],
      [
        'Entryway Louvered Shoe Rack with Cushioned Bench',
        CAT_IMG('living_03_shoebench.jpg'),
        17400,
        4.2,
        '46" W × 15" D × 36" H (14 Pairs)',
        'Indian Teak (Sagwan)',
        'grade-a',
        'Honey Oak',
        'Breathable louvered cabinet shutters, brass pulls & side shoe-changing bench',
        'Sit comfortably while putting on footwear while keeping 14 pairs ventilated and tidy.',
        '40-Density oatmeal linen bench seat cushion included',
      ],
      [
        'Cane-Back Solid Burma Teak Rocking Chair',
        CAT_IMG('living_04_rocking.jpg'),
        19800,
        4.1,
        '25" W × 38" D × 41" H',
        'Burma Teak',
        'grade-a-plus',
        'Natural Teak',
        'Precision-balanced curved rockers & hand-woven natural rattan backrest',
        'Timeless veranda and reading-corner classic crafted for calm Jharkhand evenings.',
      ],
      [
        'Carved 4-Panel Folding Wooden Room Divider',
        CAT_IMG('living_05_divider.jpg'),
        24200,
        5.1,
        '80" W × 72" H (4 Hinged Panels)',
        'Rajasthani Sheesham',
        'grade-a',
        'Royal Walnut',
        '360° dual-action solid brass screen hinges & hand-cut geometric jaali lattice',
        'Separates living, dining, or pooja corners gracefully without permanent masonry work.',
      ],
    ],
  },
  {
    category: 'Doors, Windows & Curtain Fittings',
    slug: 'door-win',
    subtitle: 'Carved Burma Teak Main Doors, Bedroom Doors, Windows & Curtain Pelmets',
    karigarName: 'Santosh Mistri',
    karigarRole: 'Architectural Chaukhat & Burma Teak Door Master (26 yrs exp · Dhanbad)',
    leadTime: '10–18 days (Custom Chaukhat sizing available)',
    plywoodBacking: '100% Solid Seasoned Hardwood (Zero hollow core, zero flush-board filler)',
    deliveryNote:
      'Custom-planed to your exact masonry opening + on-site fitting available across Dhanbad.',
    seeds: [
      [
        'Grand Carved Burma Teak Main Entrance Door',
        ASSETS.teakDoor,
        48500,
        10.8,
        '84" H × 42" W × 1.75" Thick (With Chaukhat)',
        'Burma Teak',
        'grade-a-plus',
        'Honey Oak',
        'Mortised solid brass Aldrop latch, 5" heavy brass hinges & carved chaukhat surround',
        'Monumental 1.75-inch thick solid Burma Teak entrance door with deep heritage relief panels.',
      ],
      [
        'Double-Leaf Heritage Haveli Main Door',
        CAT_IMG('door_02_doubleleaf.jpg'),
        64000,
        14.6,
        '84" H × 60" W (Pair) × 1.75" Thick',
        'Burma Teak / CP Sagwan',
        'grade-a-plus',
        'Natural Teak',
        'Cast solid brass lion-ring knockers, heavy tower bolts & mortise lock prep',
        'Symmetrical twin-shutter bungalow entrance crafted in kiln-seasoned core heartwood.',
      ],
      [
        'Flush Raised-Panel Solid Sagwan Bedroom Door',
        CAT_IMG('door_03_bedroom.jpg'),
        24800,
        6.4,
        '81" H × 36" W × 1.5" Thick',
        'Indian Teak (Sagwan)',
        'grade-a',
        'Honey Oak',
        'Solid 1.5-inch raised-panel stile & rail joinery with SS mortise lock prep',
        'Clean architectural bedroom door engineered to resist warping across Jharkhand seasons.',
      ],
      [
        '4-Panel Casement Solid Teak Window & Frame',
        CAT_IMG('door_04_window.jpg'),
        26200,
        6.8,
        '48" H × 64" W (Chaukhat + 4 Glass Shutters)',
        'Indian Teak (Sagwan)',
        'grade-a',
        'Royal Walnut',
        'Solid brass casement stays, handles & 5mm toughened clear glass panels',
        'Complete seasoned teak window assembly built to seal tightly against monsoon rain.',
      ],
      [
        'Solid Teak Turned Curtain Rod & Carved Pelmet Box',
        CAT_IMG('door_05_curtain.jpg'),
        8400,
        2.1,
        '72"–96" L × 1.5" Rod + Carved Cornice Box',
        'Indian Teak (Sagwan)',
        'grade-a',
        'Honey Oak',
        'Hand-carved lotus finials, carved timber pelmet fascia & 24 solid wood curtain rings',
        'Architectural solid hardwood curtain rod and carved pelmet cornice replacing thin metal pipes.',
      ],
    ],
  },
];

export interface CategoryOverview {
  category: Category;
  sectionId: string;
  thumbnailUrl: string;
  imageUrl: string;
  fallbackImageUrl: string;
  subtitle: string;
  count: number;
  startingPrice: number;
}

export const CATEGORY_OVERVIEWS: CategoryOverview[] = ORDERED_CATEGORIES.map((cat) => {
  const bp = CATEGORY_BLUEPRINTS.find((g) => g.category === cat)!;
  const minBase = Math.min(...bp.seeds.map((s) => s[2]));
  return {
    category: bp.category,
    sectionId: getCategorySectionId(bp.category),
    thumbnailUrl: CATEGORY_THUMBNAILS[bp.category],
    imageUrl: bp.seeds[0][1],
    fallbackImageUrl: bp.seeds[1]?.[1] ?? bp.seeds[0][1],
    subtitle: bp.subtitle,
    count: bp.seeds.length,
    startingPrice: getFinalPrice(minBase, 'grade-b'),
  };
});

export const PRODUCTS: Product[] = ORDERED_CATEGORIES.flatMap((cat) => {
  const group = CATEGORY_BLUEPRINTS.find((g) => g.category === cat)!;
  return group.seeds.map((seed, index) => {
    const [
      name,
      imageUrl,
      basePrice,
      cftUsed,
      dimensions,
      woodType,
      defaultGrade,
      defaultPolish,
      hardware,
      description,
      cushioning,
    ] = seed;

    const alternateSeed = group.seeds[(index + 1) % group.seeds.length];
    const fallbackImageUrl = alternateSeed[1];
    const gradeSpec = WOOD_GRADE_MAP[defaultGrade];
    const num = String(index + 1).padStart(2, '0');

    return {
      id: `dw-${group.slug}-${num}`,
      name,
      category: group.category,
      basePrice,
      woodType,
      defaultGrade,
      cftUsed,
      dimensions,
      polishOptions: [...ALL_POLISH_OPTIONS],
      defaultPolish,
      materialsUsed: {
        timberCft: cftUsed,
        timberCftLabel: `${cftUsed.toFixed(1)} CFT Solid ${woodType}`,
        plywoodBacking: group.plywoodBacking,
        joineryAdhesive:
          'Traditional Mortise-and-Tenon (चूल-खांचा) wood joinery bonded with Pidilite Fevicol Marine / Fevicol SH (D3 Waterproof Adhesive) & rust-proof brass/SS screws',
        hardware,
        cushioning,
        polishCoating:
          '4-Coat Asian Paints PU (Polyurethane) / Natural Melamine Matte Finish (Honey Oak, Royal Walnut, Natural Teak, Rosewood)',
      },
      karigarName: group.karigarName,
      karigarRole: group.karigarRole,
      deliveryNote: group.deliveryNote,
      imageUrl,
      fallbackImageUrl,
      featured: index === 0,
      description,
      highlights: [
        `${cftUsed.toFixed(1)} CFT kiln-seasoned solid hardwood — zero particleboard or MDF`,
        `Mortise-and-tenon (चूल-खांचा) joinery bonded with Fevicol Marine D3 waterproof adhesive`,
        `4-coat Asian Paints PU / Melamine finish · ${group.deliveryNote}`,
      ],
      warranty: gradeSpec.warrantyLabel,
      leadTime: group.leadTime,
      availability:
        index < 2
          ? 'Workshop Bestseller · Free Dhanbad Assembly'
          : 'Made to Order · Direct Tetulmari Pricing',
    };
  });
});

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  itemPurchased: string;
  quote: string;
  date: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Rajeshwar Prasad Sinha',
    location: 'Saraidhela, Dhanbad',
    itemPurchased: '8-Seater Grand Banquet Sagwan Dining Set (Grade A+)',
    quote:
      'We visited the Tetulmari workshop before ordering so we could inspect the raw Burma Teak planks and moisture reading ourselves. Fourteen months later through peak summer and monsoon, not a single joint has creaked.',
    date: 'Purchased Oct 2025',
  },
  {
    id: 't-2',
    name: 'Ananya & Vivek Banerjee',
    location: 'Hirapur, Dhanbad',
    itemPurchased: 'Royal Maharaja Carved King Bed & Gopuram Mandir',
    quote:
      'Showroom furniture hid particleboard inside beds while charging 35% more. Dhanbad Woodcraft showed us the exact 16.5 CFT timber and BWP Marine Ply base before polishing, then sent their own carpenter to assemble both pieces.',
    date: 'Purchased Jan 2026',
  },
  {
    id: 't-3',
    name: 'Dr. Sanjay Kumar Verma',
    location: 'Bank More, Dhanbad',
    itemPurchased: 'Executive Solid Sheesham Desk & Glass-Door Bookcase',
    quote:
      'The Hettich soft-close drawers glide silently and the 4-coat Asian Paints matte finish lets you feel real Sheesham grain. My heavy medical volumes fill every shelf without the slightest bend.',
    date: 'Purchased May 2026',
  },
];

export const CRAFTSMANSHIP_STEPS = [
  {
    number: '01',
    title: 'Heartwood Selection',
    detail:
      'We hand-pick mature core planks of Burma Teak, CP Sagwan, Rajasthani Sheesham, and seasoned Mango/Sal wood transparently by grade.',
  },
  {
    number: '02',
    title: 'Kiln & Air Seasoning',
    detail:
      'Every plank is seasoned below 10–12% moisture specifically calibrated for Dhanbad’s dry 45°C summers and humid monsoon months.',
  },
  {
    number: '03',
    title: 'Chool-Khancha Joinery',
    detail:
      'Our Tetulmari karigars cut traditional Mortise-and-Tenon (चूल-खांचा) joints locked with Pidilite Fevicol Marine D3 waterproof adhesive.',
  },
  {
    number: '04',
    title: '4-Coat PU & Assembly',
    detail:
      'Finished with 4-coat Asian Paints PU / Melamine matte polish, 3-layer packed, and assembled inside your home by our master carpenter.',
  },
];
