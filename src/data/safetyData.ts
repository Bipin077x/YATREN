export interface SafetyTip {
  text: string
}

export interface SafetyCategory {
  id: string
  icon: string
  title: string
  subtitle: string
  tips: SafetyTip[]
}

export interface EmergencyContact {
  label: string
  number: string
  icon: string
  description: string
}

export interface DistrictSafety {
  district: string
  rating: 'Safe' | 'Moderate' | 'Guide Required'
  note: string
}

export const EMERGENCY_CONTACTS: EmergencyContact[] = [
  { label: 'Police', number: '100', icon: '🚔', description: 'Jharkhand Police emergency line' },
  { label: 'Ambulance', number: '108', icon: '🚑', description: 'State emergency medical services' },
  { label: 'Fire', number: '101', icon: '🚒', description: 'Fire & rescue services' },
  { label: 'Women Helpline', number: '1091', icon: '🛡️', description: '24/7 women safety helpline' },
  { label: 'Tourist Helpline', number: '1363', icon: '📞', description: 'National tourist helpline (multilingual)' },
  { label: 'YATREN Support', number: '+91-XXX-XXX-XXXX', icon: '🌿', description: 'YATREN 24/7 traveler support' },
]

export const SAFETY_CATEGORIES: SafetyCategory[] = [
  {
    id: 'terrain',
    icon: '🏔️',
    title: 'Terrain & Outdoor Safety',
    subtitle: 'Waterfalls, trekking trails, and forest areas',
    tips: [
      { text: 'Never swim near the edge of a waterfall — strong undercurrents can pull you under even in shallow-looking pools.' },
      { text: 'Rocks near waterfalls are extremely slippery year-round. Wear shoes with deep-grip rubber soles, not sandals or flip-flops.' },
      { text: 'Stick to marked trails in forest areas. Unmarked paths can lead to steep drops, wildlife zones, or restricted tribal land.' },
      { text: 'Always inform someone of your trekking plan — where you are going and your expected return time.' },
      { text: 'Carry a whistle and a charged flashlight (or headlamp) even on day treks. Dense canopy can make forests dark by 4 PM.' },
      { text: 'During monsoon, avoid crossing swollen streams on foot. Water levels can rise dramatically within minutes.' },
    ],
  },
  {
    id: 'wildlife',
    icon: '🐍',
    title: 'Wildlife Encounters',
    subtitle: 'Elephants, snakes, and insects',
    tips: [
      { text: 'If you encounter an elephant on a road or trail, stop immediately. Do NOT honk, flash lights, or try to pass. Back away slowly and quietly.' },
      { text: 'Wild elephants are most active at dawn and dusk. Avoid forest roads during these hours if possible.' },
      { text: 'Shake out your shoes before wearing them in the morning — scorpions and spiders may have sheltered inside overnight.' },
      { text: 'Use insect repellent (DEET-based) liberally, especially during monsoon. Mosquito-borne diseases (dengue, malaria) are present in forested areas.' },
      { text: 'If bitten by a snake, do NOT try to suck out the venom or apply a tourniquet. Keep calm, immobilize the limb, and get to the nearest hospital immediately.' },
      { text: 'Never approach or feed wild animals, including monkeys near temple sites. They can be aggressive when food is involved.' },
    ],
  },
  {
    id: 'health',
    icon: '🏥',
    title: 'Health & Medical',
    subtitle: 'Hospitals, water safety, and precautions',
    tips: [
      { text: 'Drink only bottled or filtered water. Avoid ice in drinks from roadside stalls. Most eco-stays provide purified water.' },
      { text: 'Carry a basic first-aid kit: antiseptic, bandages, ORS sachets, paracetamol, anti-diarrheal medication, and any personal prescriptions.' },
      { text: 'Major hospitals are in Ranchi (RIMS, Medica), Jamshedpur (TMH, MGM), and Dhanbad (PMCH). Rural areas have Primary Health Centers with limited capabilities.' },
      { text: 'If you have allergies, carry an EpiPen or equivalent — rural pharmacies may not stock specialty medication.' },
      { text: 'Sunstroke is a real risk from March–June. Stay hydrated, wear a hat, and avoid outdoor activity between 11 AM–3 PM during summer.' },
      { text: 'Jharkhand is in a malaria-risk zone. If you develop fever within 2 weeks of visiting forested areas, inform your doctor about your travel history.' },
    ],
  },
  {
    id: 'transport',
    icon: '🚗',
    title: 'Transport Safety',
    subtitle: 'Roads, driving, and local transport',
    tips: [
      { text: 'Road quality varies significantly. National highways are generally good; district roads can be narrow, winding, and poorly lit.' },
      { text: 'Avoid night driving on rural roads — unlit vehicles, animals crossing, and potholes are common hazards.' },
      { text: 'Hire a local driver for unfamiliar routes. They know road conditions, seasonal closures, and safe stopping points.' },
      { text: 'If using shared autos or local buses, keep valuables in a front-facing bag. Petty theft can occur in crowded transport.' },
      { text: 'During monsoon, check road status before long drives — landslides and waterlogging can close routes without warning. NH-33 and NH-2 are the most reliable year-round.' },
      { text: 'Always wear seatbelts. Helmet laws are enforced for two-wheelers in urban areas.' },
    ],
  },
  {
    id: 'weather',
    icon: '🌧️',
    title: 'Weather & Natural Hazards',
    subtitle: 'Monsoon flooding, storms, and extreme heat',
    tips: [
      { text: 'The monsoon (July–September) brings heavy rainfall. Flash floods are possible near rivers and low-lying areas. Avoid camping near riverbeds.' },
      { text: 'Lightning strikes are a significant monsoon hazard — Jharkhand has one of India\'s highest lightning fatality rates. Seek shelter indoors during thunderstorms.' },
      { text: 'Summer temperatures (April–June) can exceed 45°C in parts of Dhanbad and Bokaro. Plan outdoor activities for early morning or late afternoon.' },
      { text: 'Winter nights (December–January) can drop to 5°C in hill areas like Netarhat and Parasnath. Carry warm layers if traveling during this period.' },
      { text: 'Check weather forecasts daily during monsoon. The IMD (India Meteorological Department) issues district-level warnings.' },
    ],
  },
  {
    id: 'personal',
    icon: '🛡️',
    title: 'Personal Safety',
    subtitle: 'Solo travel, cultural etiquette, and awareness',
    tips: [
      { text: 'Solo travel is generally safe in urban areas and popular tourist circuits. For remote tribal areas, hiring a local guide is strongly recommended.' },
      { text: 'Share your live location with a trusted contact when visiting remote destinations.' },
      { text: 'Respect "no photography" signs in tribal villages and sacred groves. Taking photos without consent can cause serious offense.' },
      { text: 'Avoid displaying expensive jewelry, electronics, or large amounts of cash in rural markets.' },
      { text: 'If offered handia (rice beer) in a tribal village, a polite decline is perfectly acceptable. If you choose to try it, drink in moderation — potency varies.' },
      { text: 'YATREN-verified eco-stays and experiences have been safety-vetted. Look for the ✅ verified badge when booking.' },
    ],
  },
]

export const DISTRICT_SAFETY: DistrictSafety[] = [
  { district: 'Ranchi', rating: 'Safe', note: 'State capital with good infrastructure and medical facilities' },
  { district: 'Jamshedpur', rating: 'Safe', note: 'Well-planned industrial city, excellent connectivity' },
  { district: 'Dhanbad', rating: 'Safe', note: 'Urban center with good transport links' },
  { district: 'Hazaribagh', rating: 'Safe', note: 'Popular tourist town with established tourism infrastructure' },
  { district: 'Deoghar', rating: 'Safe', note: 'Major pilgrimage center with heavy police presence' },
  { district: 'Bokaro', rating: 'Safe', note: 'Steel city with modern amenities' },
  { district: 'Netarhat (Latehar)', rating: 'Moderate', note: 'Hill station — roads can be challenging during monsoon' },
  { district: 'Khunti', rating: 'Moderate', note: 'Rich tribal culture — local guide recommended for village visits' },
  { district: 'Dumka', rating: 'Moderate', note: 'Santhal heartland — respectful tourism practices essential' },
  { district: 'West Singhbhum', rating: 'Guide Required', note: 'Dense forest area — hire local guides for Saranda and Chaibasa' },
  { district: 'Palamau (Betla)', rating: 'Guide Required', note: 'National park area — safaris only with registered guides' },
  { district: 'Gumla', rating: 'Guide Required', note: 'Remote tribal district — limited connectivity, local guidance essential' },
]
