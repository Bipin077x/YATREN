export interface Partner {
  id: string
  name: string
  type: PartnerType
  description: string
  mission: string
  logo: string
  website?: string
  location: string
  partnerSince: number
}

export type PartnerType = 'NGO' | 'Government' | 'Cooperative' | 'Eco-Tourism' | 'Cultural Body'

export const PARTNER_TYPES: PartnerType[] = ['NGO', 'Government', 'Cooperative', 'Eco-Tourism', 'Cultural Body']

export const PARTNERS_DATA: Partner[] = [
  {
    id: 'jsfdc',
    name: 'Jharkhand State Forest Development Corporation',
    type: 'Government',
    description: 'State agency responsible for sustainable forest management, eco-tourism infrastructure, and conservation programs across Jharkhand\'s protected forests and national parks.',
    mission: 'Provides eco-tourism permits, maintains forest rest houses, and collaborates with YATREN to route visitors through verified, low-impact eco-trails.',
    logo: '🌲',
    website: 'https://jsfdc.jharkhand.gov.in',
    location: 'Ranchi, Jharkhand',
    partnerSince: 2024,
  },
  {
    id: 'jtdc',
    name: 'Jharkhand Tourism Development Corporation',
    type: 'Government',
    description: 'The state\'s apex tourism body that promotes destinations, manages tourist circuits, and develops hospitality infrastructure across all 24 districts of Jharkhand.',
    mission: 'Official destination data partner, co-marketing Jharkhand\'s heritage and eco-tourism circuits through YATREN\'s digital platform.',
    logo: '🏛️',
    website: 'https://jtdc.co.in',
    location: 'Ranchi, Jharkhand',
    partnerSince: 2024,
  },
  {
    id: 'pradan',
    name: 'PRADAN — Professional Assistance for Development Action',
    type: 'NGO',
    description: 'One of India\'s largest rural livelihoods NGOs, working with tribal communities across Jharkhand on self-help groups, sustainable agriculture, and artisan skill development.',
    mission: 'Connects YATREN with verified women\'s self-help groups and artisan cooperatives for marketplace listings and local experience hosting.',
    logo: '🤝',
    location: 'Khunti & Gumla, Jharkhand',
    partnerSince: 2024,
  },
  {
    id: 'tribal-coop',
    name: 'Munda Tribal Artisan Cooperative',
    type: 'Cooperative',
    description: 'A registered artisan cooperative of over 120 Munda tribal artisans specializing in Dokra metal casting, bamboo craft, and traditional jewelry-making.',
    mission: 'Primary supplier of authenticated tribal handicrafts to the YATREN Marketplace, ensuring fair-trade pricing and direct artisan compensation.',
    logo: '🎨',
    location: 'Khunti, Jharkhand',
    partnerSince: 2025,
  },
  {
    id: 'netarhat-eco',
    name: 'Netarhat Eco-Tourism Society',
    type: 'Eco-Tourism',
    description: 'A community-run society managing eco-stays, nature trails, and birdwatching circuits around the Netarhat plateau — the "Queen of Chotanagpur".',
    mission: 'Operates verified eco-stays listed on YATREN, maintains responsible tourism guidelines, and trains local youth as certified nature guides.',
    logo: '🏡',
    location: 'Netarhat, Latehar',
    partnerSince: 2024,
  },
  {
    id: 'srijan',
    name: 'SRIJAN — Self-Reliant Initiatives through Joint Action',
    type: 'NGO',
    description: 'Works with rural communities to build producer organizations around lac, tasar silk, and forest produce — enabling tribal families to access fair markets.',
    mission: 'Partners with YATREN to list tasar silk and lac products from tribal producers, ensuring supply chain transparency and artisan-first pricing.',
    logo: '🧵',
    location: 'West Singhbhum, Jharkhand',
    partnerSince: 2025,
  },
  {
    id: 'santhali-cultural',
    name: 'Santhali Cultural Preservation Trust',
    type: 'Cultural Body',
    description: 'A registered trust dedicated to preserving Santhali language, folk music, dance, and oral traditions through documentation, performance, and education programs.',
    mission: 'Curates cultural experience content for YATREN, trains community hosts for Santhali folk dance and music sessions, and ensures cultural authenticity in listings.',
    logo: '🪘',
    location: 'Dumka, Jharkhand',
    partnerSince: 2024,
  },
  {
    id: 'betla-wildlife',
    name: 'Betla Wildlife Conservation Foundation',
    type: 'Eco-Tourism',
    description: 'Non-profit foundation working alongside the forest department at Betla National Park on wildlife monitoring, anti-poaching patrols, and responsible safari management.',
    mission: 'Manages YATREN\'s safari and nature walk bookings at Betla, training local guides and ensuring visitor activities align with wildlife conservation protocols.',
    logo: '🐘',
    location: 'Betla, Palamau',
    partnerSince: 2025,
  },
  {
    id: 'ho-womens-collective',
    name: 'Ho Women\'s Craft Collective',
    type: 'Cooperative',
    description: 'A collective of over 80 Ho tribal women producing handloom textiles, terracotta pottery, and traditional food products using indigenous techniques and locally sourced materials.',
    mission: 'Lists artisan products on the YATREN Marketplace and hosts craft workshop experiences for visitors — all income goes directly to collective members.',
    logo: '🏺',
    location: 'Chaibasa, West Singhbhum',
    partnerSince: 2025,
  },
  {
    id: 'jharcraft',
    name: 'JHARCRAFT — Jharkhand Silk Textile & Handicraft Development Corporation',
    type: 'Government',
    description: 'State corporation that supports tribal artisans through training, raw material supply, and market linkages for silk, lac, bamboo, and metal crafts.',
    mission: 'Provides artisan verification and certification for YATREN Marketplace sellers, ensuring products meet quality and authenticity standards.',
    logo: '🪡',
    website: 'https://jharcraft.in',
    location: 'Ranchi, Jharkhand',
    partnerSince: 2024,
  },
]

export const IMPACT_STATS = [
  { value: '10+', label: 'Partner Organizations' },
  { value: '8', label: 'Districts Covered' },
  { value: '500+', label: 'Artisans Supported' },
  { value: '30+', label: 'Eco-Stays Managed' },
  { value: '₹12L+', label: 'Community Income Generated' },
]
