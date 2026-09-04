export type ProductCategory =
  | 'all'
  | 'tribal-art'
  | 'handicrafts'
  | 'bamboo-cane'
  | 'textiles'
  | 'jewellery'
  | 'souvenirs'

/** A maker or community behind a product. Links product → person → place. */
export interface Artisan {
  id: string
  name: string
  craft: string
  /** Community or cooperative, used in the provenance line. */
  community: string
  location: string
  photo: string
}

export interface MarketplaceProduct {
  id: string
  name: string
  /** Short maker-focused description shown on the card. */
  maker: string
  category: Exclude<ProductCategory, 'all'>
  price: number
  rating: number
  /** Only true when the item is verified as made by hand by an artisan. */
  artisanMade: boolean
  image: string
  imageAlt: string
  artisan: Artisan
  /** GIS linkage — lets a purchase connect to a place / artisan visit. */
  mapPlaceId: string
  mapLabel: string
  lat: number
  lng: number
}

export const PRODUCT_CATEGORIES: {
  id: ProductCategory
  label: string
  emoji?: string
}[] = [
  { id: 'all', label: 'All' },
  { id: 'tribal-art', label: 'Tribal Art', emoji: '🎨' },
  { id: 'handicrafts', label: 'Handicrafts', emoji: '🏺' },
  { id: 'bamboo-cane', label: 'Bamboo & Cane', emoji: '🧺' },
  { id: 'textiles', label: 'Textiles', emoji: '🧵' },
  { id: 'jewellery', label: 'Jewellery', emoji: '💍' },
  { id: 'souvenirs', label: 'Souvenirs', emoji: '🎁' },
]

// Makers. Photos reuse the same trusted Unsplash portraits used elsewhere on
// the site; swap for real artisan photography before launch.
const ARTISANS: Record<string, Artisan> = {
  sunita: {
    id: 'sunita',
    name: 'Sunita Devi',
    craft: 'Sohrai & Tribal Painting',
    community: 'Hazaribagh Painters Collective',
    location: 'Hazaribagh',
    photo:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
  },
  ramesh: {
    id: 'ramesh',
    name: 'Ramesh Oraon',
    craft: 'Bamboo & Cane Weaving',
    community: 'Saraikela Cane Cluster',
    location: 'Saraikela',
    photo:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  meena: {
    id: 'meena',
    name: 'Meena Kumari',
    craft: 'Handloom & Tussar Silk',
    community: 'Dumka Weavers Society',
    location: 'Dumka',
    photo:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
  },
  budhan: {
    id: 'budhan',
    name: 'Budhan Mahto',
    craft: 'Dhokra Metal Craft',
    community: 'Khunti Dhokra Guild',
    location: 'Khunti',
    photo:
      'https://images.unsplash.com/photo-1489980557514-251d61e3eeb6?auto=format&fit=crop&w=200&q=80',
  },
  phulmani: {
    id: 'phulmani',
    name: 'Phulmani Devi',
    craft: 'Tribal Jewellery',
    community: 'Khunti Artisan Women’s Group',
    location: 'Khunti',
    photo:
      'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=200&q=80',
  },
}

/** Large editorial banner at the top of the section. */
export const FEATURED_MARKETPLACE = {
  eyebrow: 'Crafted in Jharkhand',
  title: 'Made by Hands. Inspired by Heritage.',
  description:
    'Shop directly from local makers and discover the stories behind every craft.',
  image:
    'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=1600&q=80',
  imageAlt: 'Artisan hands shaping a traditional craft in a workshop',
}

/** Storytelling card — the people and techniques behind the products. */
export const ARTISAN_STORY = {
  title: 'Every Craft Has a Story',
  description:
    'Discover the people, traditions, and techniques behind Jharkhand’s handmade products.',
  image:
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80',
  imageAlt: 'Portrait of a local artisan at work',
}

export const MARKETPLACE_PRODUCTS: MarketplaceProduct[] = [
  {
    id: 'tribal-painting',
    name: 'Traditional Tribal Painting',
    maker: 'Handcrafted by local artists',
    category: 'tribal-art',
    price: 1200,
    rating: 4.9,
    artisanMade: true,
    image:
      'https://images.unsplash.com/photo-1578321272176-b7bbc0679853?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Traditional tribal painting with earthen pigments',
    artisan: ARTISANS.sunita,
    mapPlaceId: 'hazaribagh',
    mapLabel: 'Hazaribagh',
    lat: 23.996,
    lng: 85.363,
  },
  {
    id: 'bamboo-basket',
    name: 'Handwoven Bamboo Basket',
    maker: 'Handmade by local artisans',
    category: 'bamboo-cane',
    price: 650,
    rating: 4.8,
    artisanMade: true,
    image:
      'https://images.unsplash.com/photo-1606041008023-472dfb5e530f?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Handwoven bamboo basket with tight cane weave',
    artisan: ARTISANS.ramesh,
    mapPlaceId: 'saraikela',
    mapLabel: 'Saraikela',
    lat: 22.699,
    lng: 85.931,
  },
  {
    id: 'handwoven-textile',
    name: 'Traditional Handwoven Textile',
    maker: 'Crafted by local makers',
    category: 'textiles',
    price: 1800,
    rating: 4.9,
    artisanMade: true,
    image:
      'https://images.unsplash.com/photo-1457089328109-e5d9bd140196?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Handwoven textile with traditional patterns',
    artisan: ARTISANS.meena,
    mapPlaceId: 'dumka',
    mapLabel: 'Dumka',
    lat: 24.268,
    lng: 87.249,
  },
  {
    id: 'tribal-jewellery',
    name: 'Handcrafted Tribal Jewellery',
    maker: 'Traditional-inspired design',
    category: 'jewellery',
    price: 900,
    rating: 4.7,
    artisanMade: true,
    image:
      'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Handcrafted tribal jewellery with metal beadwork',
    artisan: ARTISANS.phulmani,
    mapPlaceId: 'khunti',
    mapLabel: 'Khunti',
    lat: 23.075,
    lng: 85.279,
  },
  {
    id: 'dhokra-figurine',
    name: 'Dhokra Brass Figurine',
    maker: 'Lost-wax metal craft by local artisans',
    category: 'handicrafts',
    price: 1450,
    rating: 4.8,
    artisanMade: true,
    image:
      'https://images.unsplash.com/photo-1610701596061-2ecfd34b052f?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Dhokra brass figurine made with lost-wax casting',
    artisan: ARTISANS.budhan,
    mapPlaceId: 'khunti',
    mapLabel: 'Khunti',
    lat: 23.075,
    lng: 85.279,
  },
  {
    id: 'sohrai-panel',
    name: 'Sohrai Wall Art Panel',
    maker: 'Painted in the Sohrai tradition',
    category: 'tribal-art',
    price: 2100,
    rating: 4.9,
    artisanMade: true,
    image:
      'https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Sohrai wall art panel with natural pigment motifs',
    artisan: ARTISANS.sunita,
    mapPlaceId: 'hazaribagh',
    mapLabel: 'Hazaribagh',
    lat: 23.996,
    lng: 85.363,
  },
  {
    id: 'tussar-stole',
    name: 'Tussar Silk Stole',
    maker: 'Handloom tussar from local weavers',
    category: 'textiles',
    price: 1600,
    rating: 4.8,
    artisanMade: true,
    image:
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Folded tussar silk stole with natural sheen',
    artisan: ARTISANS.meena,
    mapPlaceId: 'dumka',
    mapLabel: 'Dumka',
    lat: 24.268,
    lng: 87.249,
  },
  {
    id: 'cane-tray',
    name: 'Woven Cane Serving Tray',
    maker: 'Woven by village artisans',
    category: 'bamboo-cane',
    price: 520,
    rating: 4.6,
    artisanMade: true,
    image:
      'https://images.unsplash.com/photo-1595425964079-6c1e1a2f0f6c?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Woven cane serving tray with a circular pattern',
    artisan: ARTISANS.ramesh,
    mapPlaceId: 'saraikela',
    mapLabel: 'Saraikela',
    lat: 22.699,
    lng: 85.931,
  },
  {
    id: 'motif-tote',
    name: 'Tribal Motif Canvas Tote',
    maker: 'Printed with traditional motifs',
    category: 'souvenirs',
    price: 450,
    rating: 4.5,
    // Machine-printed keepsake — intentionally NOT marked artisan-made.
    artisanMade: false,
    image:
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Canvas tote bag printed with traditional tribal motifs',
    artisan: ARTISANS.phulmani,
    mapPlaceId: 'ranchi',
    mapLabel: 'Ranchi',
    lat: 23.3441,
    lng: 85.3096,
  },
]
