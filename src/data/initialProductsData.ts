export type ProductCategoryKey =
  | 'wide-leg-jeans'
  | 'bootcut-jeans'
  | 'straight-fit-jeans'
  | 'slim-fit-jeans'
  | 'baggy-jeans'
  | 'skinny-fit-jeans';

export interface ProductData {
  id: string;
  name: string;
  brand: string;
  category: ProductCategoryKey;
  subcategory: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  stock: number;
  images: string[];
  colors: string[];
  sizes: string[];
  fabric: string;
  fit: string;
  description: string;
  specs: Record<string, string>;
  featured: boolean;
  bestSeller: boolean;
  newArrival: boolean;
  trending: boolean;
  published: boolean;
  createdAt: string;
  deliveryDays: number;
  tags?: string[];
}

const img = (file: string) => `/images/jeans/${file}`;
const BASE_DATE = Date.UTC(2026, 10, 15);
const DEFAULT_SIZES = ['28', '30', '32', '34', '36', '38'];

interface SeedDef {
  id: string;
  name: string;
  brand: string;
  category: ProductCategoryKey;
  subcategory: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  stock: number;
  files: string[];
  colors: string[];
  sizes?: string[];
  fabric: string;
  fit: string;
  description: string;
  flags: string; // F=featured, B=bestSeller, N=newArrival, T=trending
  tags: string[];
}

const SEEDS: SeedDef[] = [
  // ==========================================
  // 1. WIDE LEG JEANS (5 men's products)
  // ==========================================
  {
    id: 'kgn-dark-blue-wide-leg-jeans',
    name: "Men's Dark Blue Wide Leg Jeans",
    brand: 'KGN Denim',
    category: 'wide-leg-jeans',
    subcategory: 'High-Volume Street Wide',
    price: 1699,
    originalPrice: 2499,
    rating: 4.8,
    reviewCount: 142,
    stock: 25,
    files: ['pexels-11095445.jpg'],
    colors: ['Dark Blue', 'Classic Blue'],
    fabric: '100% Cotton 13oz Pure Denim',
    fit: 'Wide Leg',
    description:
      "Full-length men's dark indigo wide-leg jeans with generous hip-to-ankle drape built to break cleanly over chunky sneakers.",
    flags: 'FBT',
    tags: ['wide leg', 'dark blue', 'mens', 'indigo', 'jeans'],
  },
  {
    id: 'kgn-classic-blue-wide-leg-jeans',
    name: "Men's Classic Blue Architectural Wide Leg Jeans",
    brand: 'KGN Denim',
    category: 'wide-leg-jeans',
    subcategory: 'Urban Wide Drape',
    price: 1599,
    originalPrice: 2299,
    rating: 4.7,
    reviewCount: 118,
    stock: 25,
    files: ['pexels-29191559.jpg'],
    colors: ['Classic Blue', 'Light Blue'],
    fabric: '100% Cotton Twill Denim',
    fit: 'Wide Leg',
    description:
      "Clean men's classic blue wide-leg denim with full leg volume from waistband to bottom hem for structured everyday street styling.",
    flags: 'FN',
    tags: ['wide leg', 'classic blue', 'mens', 'jeans'],
  },
  {
    id: 'kgn-grey-wide-leg-raw-hem-jeans',
    name: "Men's Grey Raw-Hem Wide Leg Jeans",
    brand: 'KGN Studio',
    category: 'wide-leg-jeans',
    subcategory: 'Mineral Grey Wash',
    price: 1649,
    originalPrice: 2399,
    rating: 4.6,
    reviewCount: 94,
    stock: 25,
    files: ['pexels-17908421.jpg'],
    colors: ['Grey', 'Faded Black'],
    fabric: '100% Mineral-Washed Heavy Cotton',
    fit: 'Wide Leg',
    description:
      "Men's wide-leg stone-grey jeans with crisp vertical fall and raw-finish cuffs tailored for boots and heavy-sole footwear.",
    flags: 'FT',
    tags: ['wide leg', 'grey', 'mens', 'raw hem', 'jeans'],
  },
  {
    id: 'kgn-dark-blue-tailored-wide-leg-jeans',
    name: "Men's Dark Blue Tailored Wide Leg Jeans",
    brand: 'KGN Heritage',
    category: 'wide-leg-jeans',
    subcategory: 'Smart Wide Trouser Cut',
    price: 1799,
    originalPrice: 2599,
    rating: 4.8,
    reviewCount: 109,
    stock: 25,
    files: ['pexels-33663604.jpg'],
    colors: ['Dark Blue', 'Classic Blue'],
    fabric: '99% Cotton, 1% Elastane Structured Indigo',
    fit: 'Wide Leg',
    description:
      "Sharp men's deep-indigo wide-leg jeans combining trouser-like waist stability with wide full-length hems.",
    flags: 'BN',
    tags: ['wide leg', 'dark blue', 'tailored', 'mens', 'jeans'],
  },
  {
    id: 'kgn-faded-black-wide-leg-jeans',
    name: "Men's Faded Black Wide Leg Street Jeans",
    brand: 'KGN Street',
    category: 'wide-leg-jeans',
    subcategory: 'Vintage Charcoal Wide',
    price: 1549,
    originalPrice: 2249,
    rating: 4.7,
    reviewCount: 131,
    stock: 25,
    files: ['pexels-12293398.jpg'],
    colors: ['Faded Black', 'Grey'],
    fabric: '100% Enzyme-Washed Cotton Denim',
    fit: 'Wide Leg',
    description:
      "Full-length men's washed charcoal-black wide-leg jeans with effortless skate drape and double-needle seam stitching.",
    flags: 'NT',
    tags: ['wide leg', 'faded black', 'charcoal', 'mens', 'jeans'],
  },

  // ==========================================
  // 2. BOOTCUT JEANS (5 men's products)
  // ==========================================
  {
    id: 'kgn-dark-blue-bootcut-jeans',
    name: "Men's Dark Blue Heritage Bootcut Jeans",
    brand: 'KGN Heritage',
    category: 'bootcut-jeans',
    subcategory: 'Classic Flare Hem',
    price: 1599,
    originalPrice: 2399,
    rating: 4.8,
    reviewCount: 156,
    stock: 25,
    files: ['pexels-8991023.jpg'],
    colors: ['Dark Blue', 'Classic Blue'],
    fabric: '98% Cotton, 2% Elastane 12.5oz Denim',
    fit: 'Bootcut',
    description:
      "Authentic men's dark indigo bootcut jeans fitted smoothly at the seat and thigh with a clean lower-knee flare over boots.",
    flags: 'FBT',
    tags: ['bootcut', 'dark blue', 'flare', 'mens', 'jeans'],
  },
  {
    id: 'kgn-classic-blue-bootcut-jeans',
    name: "Men's Classic Blue Flared Bootcut Jeans",
    brand: 'KGN Denim',
    category: 'bootcut-jeans',
    subcategory: 'Mid-Rise Bootcut',
    price: 1499,
    originalPrice: 2199,
    rating: 4.6,
    reviewCount: 102,
    stock: 25,
    files: ['pexels-5758545.jpg'],
    colors: ['Classic Blue', 'Sky Blue'],
    fabric: '98% Cotton, 2% Lycra Stretch Denim',
    fit: 'Bootcut',
    description:
      "Everyday men's classic blue bootcut silhouette cut with balanced knee proportion and room at the bottom hem for footwear.",
    flags: 'FN',
    tags: ['bootcut', 'classic blue', 'mens', 'jeans'],
  },
  {
    id: 'kgn-washed-blue-bootcut-jeans',
    name: "Men's Washed Blue Trail Bootcut Jeans",
    brand: 'KGN Street',
    category: 'bootcut-jeans',
    subcategory: 'Stone-Wash Bootcut',
    price: 1549,
    originalPrice: 2299,
    rating: 4.7,
    reviewCount: 88,
    stock: 25,
    files: ['pexels-5163797.jpg'],
    colors: ['Washed Blue', 'Light Blue'],
    fabric: '100% Cotton Vintage Wash Denim',
    fit: 'Bootcut',
    description:
      "Washed blue men's bootcut denim featuring natural whiskering, reinforced front pockets, and an easy ankle opening.",
    flags: 'BT',
    tags: ['bootcut', 'washed blue', 'mens', 'jeans'],
  },
  {
    id: 'kgn-black-bootcut-jeans',
    name: "Men's Black Tailored Bootcut Jeans",
    brand: 'KGN Studio',
    category: 'bootcut-jeans',
    subcategory: 'Evening Black Bootcut',
    price: 1649,
    originalPrice: 2449,
    rating: 4.7,
    reviewCount: 114,
    stock: 25,
    files: ['pexels-2479945.jpg'],
    colors: ['Black', 'Faded Black'],
    fabric: '98% Cotton, 2% Elastane Reactive-Dyed Denim',
    fit: 'Bootcut',
    description:
      "Crisp jet-black men's bootcut jeans designed to drape neatly over Chelsea boots and formal leather footwear.",
    flags: 'FN',
    tags: ['bootcut', 'black', 'mens', 'jeans'],
  },
  {
    id: 'kgn-light-blue-bootcut-jeans',
    name: "Men's Light Blue Studio Bootcut Jeans",
    brand: 'KGN Denim',
    category: 'bootcut-jeans',
    subcategory: 'Clean Rinse Bootcut',
    price: 1449,
    originalPrice: 2099,
    rating: 4.6,
    reviewCount: 79,
    stock: 25,
    files: ['pexels-6764007.jpg'],
    colors: ['Light Blue', 'Sky Blue'],
    fabric: '100% Soft-Wash Cotton Denim',
    fit: 'Bootcut',
    description:
      "Light blue enzyme-rinsed men's jeans with full leg length and balanced cuff width engineered for heavy boots.",
    flags: 'NT',
    tags: ['bootcut', 'light blue', 'mens', 'jeans'],
  },

  // ==========================================
  // 3. STRAIGHT FIT JEANS (5 men's products)
  // ==========================================
  {
    id: 'kgn-sky-blue-straight-fit-jeans',
    name: "Men's Sky Blue Everyday Straight Fit Jeans",
    brand: 'KGN Denim',
    category: 'straight-fit-jeans',
    subcategory: 'Original 5-Pocket Straight',
    price: 1399,
    originalPrice: 1999,
    rating: 4.8,
    reviewCount: 187,
    stock: 25,
    files: ['pexels-16069736.jpg'],
    colors: ['Sky Blue', 'Light Blue'],
    fabric: '100% Cotton 12oz Combed Denim',
    fit: 'Straight Fit',
    description:
      "Classic men's sky-blue straight fit jeans with true waist-to-ankle leg alignment and sturdy metallic button hardware.",
    flags: 'FBT',
    tags: ['straight fit', 'sky blue', 'mens', 'jeans'],
  },
  {
    id: 'kgn-washed-blue-straight-fit-jeans',
    name: "Men's Washed Blue Classic Straight Fit Jeans",
    brand: 'KGN Heritage',
    category: 'straight-fit-jeans',
    subcategory: 'Comfort Straight Cut',
    price: 1449,
    originalPrice: 2099,
    rating: 4.7,
    reviewCount: 126,
    stock: 25,
    files: ['pexels-5163797.jpg'],
    colors: ['Washed Blue', 'Classic Blue'],
    fabric: '99% Cotton, 1% Elastane Twill Denim',
    fit: 'Straight Fit',
    description:
      "Consistent straight-leg men's washed blue denim built for breathable daily comfort from Okhla streets to weekend travel.",
    flags: 'BN',
    tags: ['straight fit', 'washed blue', 'mens', 'jeans'],
  },
  {
    id: 'kgn-light-blue-straight-fit-jeans',
    name: "Men's Light Blue Studio Straight Fit Jeans",
    brand: 'KGN Denim',
    category: 'straight-fit-jeans',
    subcategory: 'Turn-Up Cuff Straight',
    price: 1599,
    originalPrice: 2299,
    rating: 4.7,
    reviewCount: 95,
    stock: 25,
    files: ['pexels-6764007.jpg'],
    colors: ['Light Blue', 'Sky Blue'],
    fabric: '100% Ringspun Cotton Denim',
    fit: 'Straight Fit',
    description:
      "Light blue straight-fit men's jeans featuring crisp side seams, clean front fly construction, and full cuff length.",
    flags: 'FT',
    tags: ['straight fit', 'light blue', 'mens', 'jeans'],
  },
  {
    id: 'kgn-faded-black-straight-fit-jeans',
    name: "Men's Faded Black Charcoal Straight Fit Jeans",
    brand: 'KGN Studio',
    category: 'straight-fit-jeans',
    subcategory: 'Charcoal Work Straight',
    price: 1499,
    originalPrice: 2199,
    rating: 4.6,
    reviewCount: 112,
    stock: 25,
    files: ['pexels-4458940.jpg'],
    colors: ['Faded Black', 'Black'],
    fabric: '99% Cotton, 1% Elastane Slate Twill',
    fit: 'Straight Fit',
    description:
      "Stealthy faded black men's straight-cut jeans offering relaxed knee space and clean monochrome compatibility.",
    flags: 'BN',
    tags: ['straight fit', 'faded black', 'black', 'mens', 'jeans'],
  },
  {
    id: 'kgn-washed-blue-heritage-straight-jeans',
    name: "Men's Washed Blue Heritage Straight Jeans",
    brand: 'KGN Heritage',
    category: 'straight-fit-jeans',
    subcategory: 'Vintage Washed Straight',
    price: 1499,
    originalPrice: 2149,
    rating: 4.6,
    reviewCount: 83,
    stock: 25,
    files: ['flickr-26344136363.jpg'],
    colors: ['Washed Blue', 'Classic Blue'],
    fabric: '100% Classic Weight Denim',
    fit: 'Straight Fit',
    description:
      "Timeless mid-rise men's washed blue straight fit jeans with reinforced pockets and authentic grain character.",
    flags: 'NT',
    tags: ['straight fit', 'washed blue', 'heritage', 'mens', 'jeans'],
  },

  // ==========================================
  // 4. SLIM FIT JEANS (5 men's products)
  // ==========================================
  {
    id: 'kgn-classic-blue-slim-fit-jeans',
    name: "Men's Classic Blue Urban Slim Fit Jeans",
    brand: 'KGN Denim',
    category: 'slim-fit-jeans',
    subcategory: 'Smart Tapered Slim',
    price: 1499,
    originalPrice: 2199,
    rating: 4.9,
    reviewCount: 214,
    stock: 25,
    files: ['pexels-33651016.jpg'],
    colors: ['Classic Blue', 'Dark Blue'],
    fabric: '98% Cotton, 2% Elastane Stretch Denim',
    fit: 'Slim Fit',
    description:
      "Signature men's classic blue slim fit jeans tailored from waist to sneaker collar with crisp recovery stretch.",
    flags: 'FBT',
    tags: ['slim fit', 'classic blue', 'tapered', 'mens', 'jeans'],
  },
  {
    id: 'kgn-classic-blue-taper-slim-jeans',
    name: "Men's Classic Blue Stretch Slim Fit Jeans",
    brand: 'KGN Studio',
    category: 'slim-fit-jeans',
    subcategory: 'Clean Contour Slim',
    price: 1449,
    originalPrice: 2099,
    rating: 4.7,
    reviewCount: 138,
    stock: 25,
    files: ['pexels-4749709.jpg'],
    colors: ['Classic Blue', 'Washed Blue'],
    fabric: '98% Cotton, 2% Spandex Flex Weave',
    fit: 'Slim Fit',
    description:
      "Full-length men's slim fit denim crafted with clean thigh shaping and zero bagginess at the ankle.",
    flags: 'BN',
    tags: ['slim fit', 'classic blue', 'stretch', 'mens', 'jeans'],
  },
  {
    id: 'kgn-faded-black-slim-fit-jeans',
    name: "Men's Faded Black Executive Slim Fit Jeans",
    brand: 'KGN Studio',
    category: 'slim-fit-jeans',
    subcategory: 'Tailored Black Slim',
    price: 1599,
    originalPrice: 2399,
    rating: 4.8,
    reviewCount: 149,
    stock: 25,
    files: ['pexels-19112108.jpg'],
    colors: ['Faded Black', 'Black'],
    fabric: '97% Cotton, 3% Elastane Soft-Touch Twill',
    fit: 'Slim Fit',
    description:
      "Smart-casual men's slim charcoal-black jeans pairing cleanly with shirts and polo tees from morning to night.",
    flags: 'FT',
    tags: ['slim fit', 'faded black', 'black', 'mens', 'jeans'],
  },
  {
    id: 'kgn-sky-blue-slim-fit-jeans',
    name: "Men's Sky Blue Everyday Slim Fit Jeans",
    brand: 'KGN Denim',
    category: 'slim-fit-jeans',
    subcategory: 'Light Summer Slim',
    price: 1399,
    originalPrice: 1999,
    rating: 4.7,
    reviewCount: 121,
    stock: 25,
    files: ['pexels-21705869.jpg'],
    colors: ['Sky Blue', 'Light Blue'],
    fabric: '98% Cotton, 2% Elastane Breathable Denim',
    fit: 'Slim Fit',
    description:
      "Crisp sky-blue men's slim fit jeans built with light breathable denim and a clean white-sneaker-ready hem.",
    flags: 'FN',
    tags: ['slim fit', 'sky blue', 'light blue', 'mens', 'jeans'],
  },
  {
    id: 'kgn-classic-blue-clean-slim-jeans',
    name: "Men's Classic Blue Clean-Cut Slim Fit Jeans",
    brand: 'KGN Heritage',
    category: 'slim-fit-jeans',
    subcategory: 'Minimalist Slim',
    price: 1549,
    originalPrice: 2249,
    rating: 4.8,
    reviewCount: 162,
    stock: 25,
    files: ['pexels-30710244.jpg'],
    colors: ['Classic Blue', 'Dark Blue'],
    fabric: '98% Cotton, 2% Elastane Fine Indigo',
    fit: 'Slim Fit',
    description:
      "Minimalist classic-blue men's slim jeans with clean architectural tailoring, reinforced fly, and lasting indigo dye.",
    flags: 'BT',
    tags: ['slim fit', 'classic blue', 'mens', 'jeans'],
  },

  // ==========================================
  // 5. BAGGY JEANS (5 men's products)
  // ==========================================
  {
    id: 'kgn-classic-blue-baggy-street-jeans',
    name: "Men's Classic Blue Oversized Baggy Jeans",
    brand: 'KGN Street',
    category: 'baggy-jeans',
    subcategory: 'Relaxed Street Volume',
    price: 1649,
    originalPrice: 2499,
    rating: 4.8,
    reviewCount: 175,
    stock: 25,
    files: ['pexels-30510958.jpg'],
    colors: ['Classic Blue', 'Washed Blue'],
    fabric: '100% Cotton 13.5oz Heavy Street Denim',
    fit: 'Baggy Fit',
    description:
      "Bold men's classic blue baggy jeans crafted with heavy volume from hip to sneaker hem for unmistakable streetwear presence.",
    flags: 'FBT',
    tags: ['baggy', 'classic blue', 'streetwear', 'mens', 'jeans'],
  },
  {
    id: 'kgn-grey-baggy-skater-jeans',
    name: "Men's Grey Vintage Wash Baggy Jeans",
    brand: 'KGN Street',
    category: 'baggy-jeans',
    subcategory: 'Skater Loose Fit',
    price: 1599,
    originalPrice: 2349,
    rating: 4.7,
    reviewCount: 132,
    stock: 25,
    files: ['pexels-12293398.jpg'],
    colors: ['Grey', 'Faded Black'],
    fabric: '100% Heavy Cotton Slate Denim',
    fit: 'Baggy Fit',
    description:
      "Full-length men's grey baggy skater jeans with spacious thigh ease and durable bar-tack pocket reinforcements.",
    flags: 'FT',
    tags: ['baggy', 'grey', 'skater', 'mens', 'jeans'],
  },
  {
    id: 'kgn-dark-blue-relaxed-baggy-jeans',
    name: "Men's Dark Blue Loose Volume Baggy Jeans",
    brand: 'KGN Denim',
    category: 'baggy-jeans',
    subcategory: 'Deep Indigo Baggy',
    price: 1699,
    originalPrice: 2499,
    rating: 4.8,
    reviewCount: 147,
    stock: 25,
    files: ['pexels-11095445.jpg'],
    colors: ['Dark Blue', 'Classic Blue'],
    fabric: '100% Non-Stretch Authentic Indigo',
    fit: 'Baggy Fit',
    description:
      "Men's dark indigo baggy jeans offering clean waist grip and generous room through the knees and cuffs.",
    flags: 'BN',
    tags: ['baggy', 'dark blue', 'indigo', 'mens', 'jeans'],
  },
  {
    id: 'kgn-faded-black-baggy-street-jeans',
    name: "Men's Faded Black Heavy Baggy Jeans",
    brand: 'KGN Street',
    category: 'baggy-jeans',
    subcategory: 'Road-Tested Baggy',
    price: 1549,
    originalPrice: 2299,
    rating: 4.6,
    reviewCount: 108,
    stock: 25,
    files: ['pexels-11239252.jpg'],
    colors: ['Faded Black', 'Black'],
    fabric: '100% Cotton Charcoal Wash Denim',
    fit: 'Baggy Fit',
    description:
      "Sun-washed faded black men's baggy jeans cut full-length to stack neatly over high-top sneakers.",
    flags: 'FN',
    tags: ['baggy', 'faded black', 'streetwear', 'mens', 'jeans'],
  },
  {
    id: 'kgn-light-blue-baggy-loose-jeans',
    name: "Men's Light Blue Draped Baggy Jeans",
    brand: 'KGN Street',
    category: 'baggy-jeans',
    subcategory: 'Soft-Wash Wide Baggy',
    price: 1599,
    originalPrice: 2299,
    rating: 4.7,
    reviewCount: 99,
    stock: 25,
    files: ['pexels-29191559.jpg'],
    colors: ['Light Blue', 'Sky Blue'],
    fabric: '100% Cotton Softened Twill',
    fit: 'Baggy Fit',
    description:
      "Softened light-blue men's baggy jeans with deep utility pockets and effortless ankle stack.",
    flags: 'NT',
    tags: ['baggy', 'light blue', 'mens', 'jeans'],
  },

  // ==========================================
  // 6. SKINNY FIT JEANS (5 men's products)
  // ==========================================
  {
    id: 'kgn-black-tailored-skinny-fit-jeans',
    name: "Men's Black Tailored Skinny Fit Jeans",
    brand: 'KGN Studio',
    category: 'skinny-fit-jeans',
    subcategory: 'Stretch Tailored Skinny',
    price: 1499,
    originalPrice: 2199,
    rating: 4.9,
    reviewCount: 196,
    stock: 25,
    files: ['pexels-7755262.jpg', 'pexels-7755268.jpg'],
    colors: ['Black', 'Faded Black'],
    fabric: '96% Cotton, 4% High-Recovery Elastane',
    fit: 'Skinny Fit',
    description:
      "Precision-cut men's black skinny fit jeans with all-day stretch flexibility from belt line to narrow ankle hem.",
    flags: 'FBT',
    tags: ['skinny fit', 'black', 'stretch', 'mens', 'jeans'],
  },
  {
    id: 'kgn-faded-black-studio-skinny-jeans',
    name: "Men's Faded Black Studio Skinny Fit Jeans",
    brand: 'KGN Studio',
    category: 'skinny-fit-jeans',
    subcategory: 'Matte Charcoal Skinny',
    price: 1449,
    originalPrice: 2099,
    rating: 4.7,
    reviewCount: 134,
    stock: 25,
    files: ['pexels-3760610.jpg'],
    colors: ['Faded Black', 'Grey'],
    fabric: '97% Cotton, 3% Lycra Stay-Form Denim',
    fit: 'Skinny Fit',
    description:
      "Clean men's faded black skinny jeans engineered for zero knee-bagging and a streamlined street silhouette.",
    flags: 'BN',
    tags: ['skinny fit', 'faded black', 'charcoal', 'mens', 'jeans'],
  },
  {
    id: 'kgn-washed-blue-stretch-skinny-jeans',
    name: "Men's Washed Blue Flex Skinny Fit Jeans",
    brand: 'KGN Denim',
    category: 'skinny-fit-jeans',
    subcategory: '360° Flex Skinny',
    price: 1399,
    originalPrice: 1999,
    rating: 4.7,
    reviewCount: 128,
    stock: 25,
    files: ['pexels-3551487.jpg'],
    colors: ['Washed Blue', 'Sky Blue'],
    fabric: '97% Cotton, 3% Elastane Wash Denim',
    fit: 'Skinny Fit',
    description:
      "Active men's washed blue skinny jeans with flexible movement from hip to trainer cuff and vintage enzyme shading.",
    flags: 'FT',
    tags: ['skinny fit', 'washed blue', 'mens', 'jeans'],
  },
  {
    id: 'kgn-black-stairway-skinny-fit-jeans',
    name: "Men's Black Jet-Dyed Skinny Fit Jeans",
    brand: 'KGN Studio',
    category: 'skinny-fit-jeans',
    subcategory: 'Stay-Black Skinny',
    price: 1549,
    originalPrice: 2299,
    rating: 4.8,
    reviewCount: 152,
    stock: 25,
    files: ['pexels-17859017.jpg'],
    colors: ['Black', 'Faded Black'],
    fabric: '96% Cotton, 4% Power-Stretch Denim',
    fit: 'Skinny Fit',
    description:
      "Deep jet-black men's skinny jeans built to pair cleanly with boots, denim jackets, and monochrome streetwear.",
    flags: 'BN',
    tags: ['skinny fit', 'black', 'stay black', 'mens', 'jeans'],
  },
  {
    id: 'kgn-grey-graffiti-skinny-fit-jeans',
    name: "Men's Grey Power-Stretch Skinny Fit Jeans",
    brand: 'KGN Denim',
    category: 'skinny-fit-jeans',
    subcategory: 'Street Stretch Grey',
    price: 1449,
    originalPrice: 2099,
    rating: 4.7,
    reviewCount: 141,
    stock: 25,
    files: ['pexels-7514156.jpg'],
    colors: ['Grey', 'Faded Black'],
    fabric: '97% Cotton, 3% Elastane Comfort Twill',
    fit: 'Skinny Fit',
    description:
      "Full-length men's ash-grey skinny fit jeans with clean thigh contouring and ankle taper over white sneakers.",
    flags: 'NT',
    tags: ['skinny fit', 'grey', 'stretch', 'mens', 'jeans'],
  },
];

export const INITIAL_PRODUCTS: ProductData[] = SEEDS.map((seed, index) => ({
  id: seed.id,
  name: seed.name,
  brand: seed.brand,
  category: seed.category,
  subcategory: seed.subcategory,
  price: seed.price,
  originalPrice: seed.originalPrice,
  rating: seed.rating,
  reviewCount: seed.reviewCount,
  stock: seed.stock,
  images: seed.files.map(img),
  colors: seed.colors,
  sizes: seed.sizes ?? DEFAULT_SIZES,
  fabric: seed.fabric,
  fit: seed.fit,
  description: seed.description,
  specs: {
    Fit: seed.fit,
    Fabric: seed.fabric,
    Colours: seed.colors.join(', '),
    Sizes: (seed.sizes ?? DEFAULT_SIZES).join(', '),
    Gender: "Men's Denim",
    Pockets: 'Classic 5-Pocket Styling',
    'Wash Care': 'Machine Wash Cold, Inside Out',
    Origin: 'KGN GARMENTS • New Delhi, India',
  },
  featured: seed.flags.includes('F'),
  bestSeller: seed.flags.includes('B'),
  newArrival: seed.flags.includes('N'),
  trending: seed.flags.includes('T'),
  published: true,
  tags: [...seed.tags, ...seed.colors.map((c) => c.toLowerCase()), seed.fit.toLowerCase()],
  createdAt: new Date(BASE_DATE - index * 86400000).toISOString(),
  deliveryDays: (index % 3) + 2,
}));
