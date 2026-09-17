export interface GuideSection {
  heading: string
  content: string
}

export interface TravelGuide {
  id: string
  title: string
  slug: string
  category: GuideCategory
  summary: string
  coverEmoji: string
  readTime: string
  sections: GuideSection[]
  tags: string[]
  highlights: string[]
  isFeatured?: boolean
}

export type GuideCategory = 'Regional' | 'Seasonal' | 'Cultural' | 'Practical' | 'Wildlife'

export const GUIDE_CATEGORIES: GuideCategory[] = ['Regional', 'Seasonal', 'Cultural', 'Practical', 'Wildlife']

export const GUIDES_DATA: TravelGuide[] = [
  {
    id: 'g1',
    title: "First-Time Visitor's Guide to Jharkhand",
    slug: 'first-time-visitor',
    category: 'Practical',
    summary: 'Everything you need to know before your first trip to Jharkhand — from transport and connectivity to what to pack, where to stay, and how to make the most of your visit.',
    coverEmoji: '🧭',
    readTime: '8 min read',
    isFeatured: true,
    tags: ['beginner', 'planning', 'transport', 'accommodation'],
    highlights: [
      'How to reach Jharkhand by air, rail, and road',
      'Best districts to base yourself in',
      'Essential packing list for every season',
      'Safety tips and local etiquette',
    ],
    sections: [
      {
        heading: 'Getting There',
        content: 'Jharkhand is well-connected by rail and road. Birsa Munda Airport in Ranchi serves direct flights from Delhi, Mumbai, Kolkata, Bangalore, and Hyderabad. Ranchi Junction and Dhanbad Junction are major railway hubs with connections across India. For road travelers, NH-33 and NH-2 are the primary highways entering the state.',
      },
      {
        heading: 'Best Time to Visit',
        content: 'October to March offers the most comfortable weather with clear skies and cool temperatures (15–25°C). The monsoon season (July–September) transforms the landscape with lush greenery and roaring waterfalls, but some trails may be inaccessible. Summers (April–June) are hot, averaging 35–42°C, so plan indoor cultural experiences during peak afternoon hours.',
      },
      {
        heading: 'Where to Stay',
        content: 'Ranchi serves as the best base for first-time visitors, with easy access to waterfalls, tribal villages, and the Netarhat plateau. For eco-tourism, look for YATREN-verified eco-stays in Netarhat, Mccluskieganj, and around Betla National Park. Budget travelers will find clean homestays starting at ₹800/night, while premium eco-lodges range from ₹2,500–5,000/night.',
      },
      {
        heading: 'What to Pack',
        content: 'Comfortable walking shoes are essential — many attractions involve light trekking. Carry a light rain jacket year-round, sun protection (hat, sunscreen, sunglasses), insect repellent, and a reusable water bottle. For tribal village visits, modest clothing is appreciated. A small flashlight is useful for forest walks and rural areas with limited lighting.',
      },
      {
        heading: 'Local Etiquette',
        content: 'Always ask before photographing people, especially in tribal communities. Remove shoes before entering homes or sacred spaces. Greeting with "Namaskar" or "Johar" (the tribal greeting) is appreciated. Avoid single-use plastics — many eco-tourism zones are plastic-free. Bargaining is common in local markets but not in fixed-price shops.',
      },
      {
        heading: 'Money & Connectivity',
        content: 'UPI payments (PhonePe, Google Pay) are widely accepted in urban areas and many eco-stays, but carry cash for rural markets and village visits. ATMs are available in all district headquarters. Mobile connectivity is generally good in towns (Jio and Airtel have the best coverage) but can be patchy in deep forest areas.',
      },
    ],
  },
  {
    id: 'g2',
    title: 'Monsoon Travel: Chasing Waterfalls',
    slug: 'monsoon-waterfalls',
    category: 'Seasonal',
    summary: 'A guide to experiencing Jharkhand\'s spectacular waterfalls at their peak during the monsoon season — from thundering Hundru Falls to the hidden gems of Latehar.',
    coverEmoji: '🌊',
    readTime: '6 min read',
    tags: ['monsoon', 'waterfalls', 'adventure', 'photography'],
    highlights: [
      'Top 8 waterfalls ranked by monsoon spectacle',
      'Road conditions and accessibility tips',
      'Photography advice for misty conditions',
      'Safety precautions near swollen rivers',
    ],
    sections: [
      {
        heading: 'Why Monsoon?',
        content: 'Jharkhand\'s waterfalls transform dramatically during the monsoon (July–September). What are modest cascades in the dry season become thundering spectacles — Hundru Falls\' flow increases tenfold, and dozens of seasonal waterfalls appear across the Chota Nagpur Plateau that simply don\'t exist the rest of the year.',
      },
      {
        heading: 'The Must-See Waterfalls',
        content: 'Hundru Falls (Ranchi) — 98m drop, the star of monsoon Jharkhand. Dassam Falls (Ranchi) — wide curtain-style cascade, stunning in mist. Jonha Falls (Ranchi) — also called Gautamdhara, with a Buddhist temple at the base. Hirni Falls (Ranchi) — surrounded by dense sal forest. Lodh Falls (Latehar) — at 143m, the tallest in Jharkhand. Panchghagh Falls (West Singhbhum) — five-tiered cascade in remote forest. Usri Falls (Giridih) — terraced waterfall with swimming pools. Sita Falls (Netarhat) — accessible only during monsoon.',
      },
      {
        heading: 'Road Conditions',
        content: 'Most major waterfalls are accessible by car, but roads to remote falls like Panchghagh and Sita may be rough during heavy rain. An SUV or high-clearance vehicle is recommended for off-main-road waterfalls. Always check local conditions before setting out — flash floods can temporarily close access roads.',
      },
      {
        heading: 'Safety Tips',
        content: 'Never swim near the edge of a waterfall. Rocks are extremely slippery when wet — wear shoes with good grip. Keep children under constant supervision. Avoid visiting during active thunderstorms. The best viewing time is early morning when mist creates dramatic photo conditions and crowds are minimal.',
      },
    ],
  },
  {
    id: 'g3',
    title: 'Tribal Festivals Calendar',
    slug: 'tribal-festivals',
    category: 'Cultural',
    summary: 'A month-by-month guide to Jharkhand\'s vibrant tribal festivals — from the spring celebration of Sarhul to the harvest festival of Karma and the winter gathering of Tusu.',
    coverEmoji: '🪘',
    readTime: '7 min read',
    tags: ['festivals', 'tribal', 'culture', 'calendar'],
    highlights: [
      'Month-by-month festival calendar',
      'Which festivals welcome visitors',
      'How to participate respectfully',
      'Best districts for each festival',
    ],
    sections: [
      {
        heading: 'January – March: Spring Awakening',
        content: 'Sarhul (March/April) is the most significant spring festival across Munda, Oraon, and Ho communities. It celebrates the marriage of the Sun and Earth and the blossoming of the sal tree. Celebrated across Ranchi, Khunti, Gumla, and Lohardaga. The village priest (Pahan) leads rituals under the sacred sal grove. Visitors are generally welcome to observe from a respectful distance.',
      },
      {
        heading: 'April – June: Summer Celebrations',
        content: 'Baha/Baa (April) is a Santhali spring festival in Dumka, Godda, and Sahebganj districts featuring music, dance, and community feasting. Raj Parbha (June) marks the beginning of the agricultural season with rituals honoring the earth before the first plowing.',
      },
      {
        heading: 'July – September: Monsoon & Harvest',
        content: 'Karma (August/September) is the most visitor-friendly festival — a harvest celebration where the karam tree branch is planted and communities dance in a circle through the night. Widely celebrated across all districts, especially in Hazaribagh, Ramgarh, and Chatra. Jitiya (September) is a women\'s fasting festival for the well-being of children, celebrated across both tribal and non-tribal communities.',
      },
      {
        heading: 'October – December: Harvest & Winter',
        content: 'Sohrai (October/November) is a cattle-honoring festival where homes are decorated with distinctive mud paintings (Sohrai art). Best experienced in Hazaribagh. Tusu (December/January) marks the winter harvest with elaborate decorations, folk songs, and community gatherings across Dhanbad, Bokaro, and Purulia border areas. Makar Sankranti (January) is celebrated with tusu idol immersion and kite flying.',
      },
      {
        heading: 'Visitor Etiquette',
        content: 'Always seek permission before entering a sacred grove or ritual space. Photography of rituals requires explicit consent from the Pahan or community leader. Dress modestly — avoid shorts and sleeveless clothing at religious events. If invited to eat, it is polite to accept. Small gifts of fruit or sweets are appreciated but never offer money directly during a ritual.',
      },
    ],
  },
  {
    id: 'g4',
    title: 'Wildlife Safari Guide — Betla & Dalma',
    slug: 'wildlife-safari',
    category: 'Wildlife',
    summary: 'Plan your wildlife safari across Jharkhand\'s two premier national parks — Betla for tigers and elephants, Dalma for the annual elephant migration.',
    coverEmoji: '🐘',
    readTime: '6 min read',
    tags: ['wildlife', 'safari', 'national-park', 'elephants', 'tigers'],
    highlights: [
      'Betla vs Dalma: which park suits your trip',
      'Safari booking process and costs',
      'Best months for wildlife sighting',
      'What animals you can expect to see',
    ],
    sections: [
      {
        heading: 'Betla National Park',
        content: 'Located in Palamau district, Betla is one of India\'s first tiger reserves and part of Project Tiger. Spread across 232 sq km, it shelters tigers, leopards, elephants, sloth bears, gaur, and over 170 bird species. The park offers jeep safaris (₹1,500–3,000 per vehicle) and elephant-back safaris. The ancient Palamau Fort within the park adds a historical dimension. Best season: November–March. The park is closed during monsoon (July–October).',
      },
      {
        heading: 'Dalma Wildlife Sanctuary',
        content: 'Near Jamshedpur in East Singhbhum, Dalma is famous for the annual elephant migration from November to February when herds move through the sanctuary. At 195 sq km, it\'s home to elephants, deer, wild boar, and diverse birdlife. The hilltop viewpoint at 915m offers panoramic views. Entry is ₹100 per person with guide fees of ₹300–500. The Dalma elephant festival in December draws visitors from across the region.',
      },
      {
        heading: 'Booking Your Safari',
        content: 'Betla safaris can be booked through the Forest Department office in Daltonganj or online (limited availability). YATREN eco-stays near Betla can arrange guided safaris. For Dalma, entry tickets are available at the gate. Hiring a local guide is highly recommended — they know the elephant migration routes and best sighting spots. Book at least 2 weeks in advance during peak season (December–February).',
      },
      {
        heading: 'What to Bring',
        content: 'Binoculars are essential. Wear earth-toned, muted clothing — no bright colors or white. Carry plenty of water and a packed lunch (no food vendors inside parks). A 200mm+ lens is recommended for wildlife photography. Mornings (6–9 AM) offer the best sighting conditions. Maintain silence in the vehicle — engine noise and chatter scare animals away.',
      },
    ],
  },
  {
    id: 'g5',
    title: 'Best Weekend Getaways from Ranchi',
    slug: 'weekend-getaways',
    category: 'Regional',
    summary: 'Five perfect weekend escape routes from Ranchi — from the misty heights of Netarhat to the serene lakes of Mccluskieganj and the waterfalls of Latehar.',
    coverEmoji: '🏕️',
    readTime: '5 min read',
    tags: ['weekend', 'ranchi', 'getaway', 'nature'],
    highlights: [
      '5 hand-picked weekend routes',
      'Drive time and distance from Ranchi',
      'Best eco-stays at each destination',
      'Seasonal recommendations',
    ],
    sections: [
      {
        heading: '1. Netarhat — The Queen of Chotanagpur (155 km)',
        content: 'A 3.5-hour drive through pine forests to Jharkhand\'s only hill station at 1,100m. Famous for its sunrise and sunset viewpoints, Magnolia Point, and the Netarhat residential school. Stay at community-run eco-lodges. Best: October–March for clear views, July–September for misty, romantic landscapes.',
      },
      {
        heading: '2. Mccluskieganj — The Little England (60 km)',
        content: 'Just 1.5 hours from Ranchi, this Anglo-Indian settlement offers colonial-era bungalows, church ruins, and a relaxed riverside atmosphere. Stay at heritage homestays along the Dugni river. Great for a slow weekend of reading, walking, and history. Best: Year-round, especially November–February.',
      },
      {
        heading: '3. Lodh Falls & Latehar (145 km)',
        content: 'A 3-hour drive to Jharkhand\'s tallest waterfall at 143m. The route passes through the Betla buffer zone with chances of wildlife sighting. Combine with a visit to the Palamau Fort. Stay at forest rest houses or eco-stays in Latehar town. Best: August–January when the falls are at full power.',
      },
      {
        heading: '4. Hazaribagh Lake & National Park (100 km)',
        content: 'A 2.5-hour drive to the colonial-era lake town. Visit Hazaribagh Lake for morning walks, the Canary Hill viewpoint, and the Rajrappa temple complex with its dramatic waterfall. Combine with Sohrai art village visits. Best: October–March.',
      },
      {
        heading: '5. Saranda Forest & Kiriburu (225 km)',
        content: 'A longer 5-hour drive into the densest sal forest in Asia. Saranda\'s 820 sq km of unbroken canopy is mesmerizing. Kiriburu hill station at the edge of the forest offers iron-red landscape views. This is deep Jharkhand — pack supplies and plan for limited connectivity. Best: November–March.',
      },
    ],
  },
  {
    id: 'g6',
    title: 'Responsible Travel Tips for Jharkhand',
    slug: 'responsible-travel',
    category: 'Practical',
    summary: 'How to travel responsibly in Jharkhand — supporting local communities, minimizing environmental impact, and respecting tribal cultures.',
    coverEmoji: '🌿',
    readTime: '5 min read',
    tags: ['responsible', 'eco', 'sustainable', 'tips'],
    highlights: [
      'Eco-friendly travel practices',
      'How to support local artisans fairly',
      'Cultural sensitivity guidelines',
      'Reducing your environmental footprint',
    ],
    sections: [
      {
        heading: 'Choose Community-Run Stays',
        content: 'Opt for YATREN-verified eco-stays and community homestays instead of chain hotels. Your money goes directly to local families and cooperatives. Ask if the stay uses solar power, rainwater harvesting, or local food sourcing — many do.',
      },
      {
        heading: 'Buy Direct from Artisans',
        content: 'Purchase handicrafts directly from artisan cooperatives or the YATREN Marketplace rather than middlemen shops. Ask about the material and process — artisans appreciate genuine interest. Fair prices for handmade goods may seem higher than mass-produced alternatives, but the value is incomparable.',
      },
      {
        heading: 'Respect Sacred Spaces',
        content: 'Many natural sites in Jharkhand — groves, rivers, hilltops — are considered sacred by tribal communities. Do not disturb stones, trees, or markings in these spaces. If a local guide tells you a spot is off-limits, respect the boundary without question.',
      },
      {
        heading: 'Minimize Waste',
        content: 'Carry a reusable water bottle and cloth bags. Many eco-tourism zones are plastic-free — do not bring single-use plastics. Carry out all your trash, including biodegradable waste (fruit peels attract non-native animals). Use refill stations available at many eco-stays.',
      },
      {
        heading: 'Hire Local Guides',
        content: 'Hiring community guides is one of the most impactful things you can do. Local guides provide better information, support livelihoods, and ensure your visit benefits the community. YATREN connects you with verified local guides for all major destinations and experiences.',
      },
    ],
  },
  {
    id: 'g7',
    title: 'Food & Cuisine Guide — What to Eat in Jharkhand',
    slug: 'food-cuisine',
    category: 'Cultural',
    summary: 'A culinary journey through Jharkhand\'s unique tribal and regional cuisine — from dhuska and litti to handia rice beer and seasonal forest foods.',
    coverEmoji: '🍛',
    readTime: '6 min read',
    tags: ['food', 'cuisine', 'tribal', 'restaurants'],
    highlights: [
      '15 must-try dishes and where to find them',
      'Tribal vs regional cuisine differences',
      'Street food guide for Ranchi and Jamshedpur',
      'Food experiences you can book on YATREN',
    ],
    sections: [
      {
        heading: 'Signature Dishes',
        content: 'Dhuska — deep-fried rice and lentil pancake, Jharkhand\'s most iconic street food. Litti-Chokha — stuffed wheat balls with roasted vegetable mash. Rugra — a monsoon-season wild mushroom delicacy foraged from sal forests. Pitha — rice flour dumplings steamed in sal leaves, sweet or savory. Thekua — crunchy wheat and jaggery cookies, a festival staple.',
      },
      {
        heading: 'Tribal Cuisine',
        content: 'Tribal cooking is deeply seasonal and hyper-local. Red ant chutney (chaprah) is a protein-rich condiment unique to Jharkhand\'s tribal belt. Handia is a traditional rice beer fermented with forest herbs — a cultural drink, not just a beverage. Bamboo shoot preparations appear during monsoon. Most tribal meals center around rice with foraged greens (saag), pulses, and seasonal vegetables.',
      },
      {
        heading: 'Street Food Spots',
        content: 'Ranchi: Head to Kadru Chowk for dhuska, Firayalal Chowk for evening snacks, and Lalpur for the best litti-chokha. Jamshedpur: Bistupur Main Road for a mix of tribal and Bengali street food. Dhanbad: Station Road for piping-hot samosas and jalebis. Deoghar: The temple bazaar serves exceptional sweets and chaat.',
      },
      {
        heading: 'YATREN Food Experiences',
        content: 'Book hands-on cooking classes with local home chefs through YATREN\'s Local Experiences. Options include tribal cooking workshops in Khunti, organic farm-to-table lunches near Netarhat, and pottery-based cooking (handi) sessions in Dumka. These are among the most highly rated experiences on the platform.',
      },
    ],
  },
]
