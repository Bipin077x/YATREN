import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

const csvData = `name,description,category,address,city,district,state,latitude,longitude,price_per_night,rating,review_count,amenities,image_url,contact_phone,contact_email,status
"Netarhat Nature Lodge","A quiet forest lodge on the Netarhat plateau, known for sunrise and sunset viewpoints and pine-forest walks.","Nature Lodge","Near Sunrise Point Road","Netarhat","Latehar","Jharkhand",23.4676,84.2667,3200,4.3,87,"[""WiFi"",""Parking"",""Bonfire"",""Nature View"",""Hot Water""]","https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8","+91-9834521067","stay.netarhatlodge@example.com","active"
"Betla Forest Retreat","Rustic eco-cabins on the edge of Betla National Park, ideal for wildlife spotting and guided jungle safaris.","Eco Stay","Betla Road, Near Park Gate","Betla","Palamu","Jharkhand",23.8833,84.1917,2800,4.1,63,"[""Eco Friendly"",""Local Food"",""Nature View"",""Parking"",""Trekking""]","https://images.unsplash.com/photo-1544984243-ec57ea16fe25","+91-9812345098","betlaforestretreat@example.com","active"
"Patratu Lake Resort","Lakeside resort with valley views, popular for weekend getaways and boating access near Patratu Dam.","Resort","Patratu Valley Road","Patratu","Ramgarh","Jharkhand",23.6597,85.2789,5500,4.4,215,"[""WiFi"",""Restaurant"",""Parking"",""Room Service"",""Garden""]","https://images.unsplash.com/photo-1566073771259-6a8506099945","+91-9876123450","reservations.patratulake@example.com","active"
"Ranchi Green Stay","Centrally located budget hotel in Ranchi with easy access to Rock Garden and Kanke Dam.","Budget Hotel","Main Road, Kanke Area","Ranchi","Ranchi","Jharkhand",23.3735,85.3333,1400,3.9,142,"[""WiFi"",""Parking"",""Hot Water"",""Air Conditioning""]","https://images.unsplash.com/photo-1590490360182-c33d57733427","+91-9801122334","ranchigreenstay@example.com","active"
"Heritage Homestay Deoghar","Family-run homestay near the Baidyanath Temple offering home-cooked meals and local cultural insight.","Homestay","Temple Road, Near Baidyanath","Deoghar","Deoghar","Jharkhand",24.4823,86.6961,1800,4.5,98,"[""WiFi"",""Local Food"",""Family Rooms"",""Hot Water""]","https://images.unsplash.com/photo-1522708323590-d24dbb6b0267","+91-9845098234","heritagestay.deoghar@example.com","active"
"Dassam Falls Eco Camp","Nature camp with tents and cottages near Dassam Falls, offering campfire evenings and trekking trails.","Nature Camp","Dassam Falls Road","Taimara","Ranchi","Jharkhand",23.2333,85.5833,2200,4.0,54,"[""Eco Friendly"",""Bonfire"",""Trekking"",""Nature View"",""Camping""]","https://images.unsplash.com/photo-1504280390367-361c6d9f38f4","+91-9823456712","dassamecocamp@example.com","active"
"Jamshedpur Business Inn","Mid-range hotel near Jubilee Park catering to business and leisure travelers alike.","Mid-range Hotel","Bistupur Main Road","Jamshedpur","East Singhbhum","Jharkhand",22.8046,86.2029,3400,4.2,176,"[""WiFi"",""Restaurant"",""Conference Room"",""Air Conditioning"",""Room Service""]","https://images.unsplash.com/photo-1445019980597-93fa8acb246c","+91-9867543210","jsrbusinessinn@example.com","active"
"Hazaribagh Wildlife Lodge","Forest lodge close to Hazaribagh Wildlife Sanctuary, popular with birdwatchers and nature photographers.","Forest Lodge","Sanctuary Approach Road","Hazaribagh","Hazaribagh","Jharkhand",23.9925,85.3617,3000,4.3,71,"[""Nature View"",""Parking"",""Local Food"",""Trekking""]","https://images.unsplash.com/photo-1571896349842-33c89424de2d","+91-9834098712","hazaribaghlodge@example.com","active"
"Giridih Hills Homestay","Simple hillside homestay near Parasnath Hill, ideal for pilgrims and trekkers.","Homestay","Parasnath Base Road","Giridih","Giridih","Jharkhand",24.1833,86.3000,1300,4.0,45,"[""Local Food"",""Family Rooms"",""Parking""]","https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9","+91-9812098765","giridihhillshomestay@example.com","active"
"Dumka Riverside Cottages","Small riverside cottages offering peaceful views and easy access to Massanjore Dam.","Budget Stay","Massanjore Road","Dumka","Dumka","Jharkhand",24.2676,87.2497,1600,3.8,39,"[""Parking"",""Nature View"",""Hot Water""]","https://images.unsplash.com/photo-1520250497591-112f2f40a3f4","+91-9845123098","dumkariverside@example.com","active"
"Ramgarh Valley Resort","Premium hillside resort near Rajrappa with landscaped gardens and multi-cuisine dining.","Premium Resort","Rajrappa Road","Ramgarh","Ramgarh","Jharkhand",23.6307,85.5126,7500,4.6,203,"[""WiFi"",""Restaurant"",""Swimming Pool"",""Garden"",""Room Service"",""Air Conditioning""]","https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9","+91-9856701234","ramgarhvalleyresort@example.com","active"
"Sahibganj Ganga View Stay","Riverside guesthouse overlooking the Ganga, known for sunrise views and boat ride arrangements.","Budget Stay","Ganga Ghat Road","Sahibganj","Sahibganj","Jharkhand",25.2500,87.6333,1500,3.9,28,"[""Nature View"",""Parking"",""Hot Water""]","https://images.unsplash.com/photo-1501117716987-c8e1ecb210e5","+91-9823012345","sahibganjgangaview@example.com","active"
"Lohardaga Forest Camp","Basic nature camp on the outskirts of Lohardaga, popular with student and youth travel groups.","Nature Camp","Forest Range Road","Lohardaga","Lohardaga","Jharkhand",23.4333,84.6833,1200,3.7,22,"[""Camping"",""Bonfire"",""Local Food""]","https://images.unsplash.com/photo-1487730116645-74489c95b41b","+91-9834567890","lohardagacamp@example.com","active"
"Chaibasa Tribal Heritage Homestay","Community-run homestay showcasing local tribal culture, crafts, and traditional cuisine.","Heritage Stay","Village Road, Near Craft Center","Chaibasa","West Singhbhum","Jharkhand",22.5500,85.8000,1700,4.4,66,"[""Local Food"",""Family Rooms"",""Cultural Experience""]","https://images.unsplash.com/photo-1533760881669-80d0e0a8e2b9","+91-9812098234","chaibasaheritage@example.com","active"
"Khunti Forest Lodge","Peaceful forest lodge close to Panchghagh Falls, offering guided nature walks.","Forest Lodge","Panchghagh Road","Khunti","Khunti","Jharkhand",23.0714,85.2789,2600,4.1,49,"[""Nature View"",""Trekking"",""Parking"",""Local Food""]","https://images.unsplash.com/photo-1517320964276-a002fa203177","+91-9845098723","khuntiforestlodge@example.com","active"
"Gumla Eco Retreat","Small eco-conscious retreat with organic garden dining and solar-powered cottages.","Eco Stay","Eco Park Road","Gumla","Gumla","Jharkhand",23.0433,84.5419,2400,4.2,37,"[""Eco Friendly"",""Local Food"",""Garden"",""Solar Power""]","https://images.unsplash.com/photo-1518791841217-8f162f1e1131","+91-9856234098","gumlaecoretreat@example.com","active"
"Hundru Falls Nature Camp","Adventure-focused camp near Hundru Falls with rappelling and trekking activities.","Nature Camp","Hundru Falls Approach","Ranchi","Ranchi","Jharkhand",23.4302,85.6597,2000,4.0,58,"[""Trekking"",""Bonfire"",""Camping"",""Nature View""]","https://images.unsplash.com/photo-1506059612708-99d6c258160e","+91-9823456098","hundrunaturecamp@example.com","active"
"Netarhat Sunset Homestay","Cozy family homestay with rooftop seating designed for sunset viewing over the plateau.","Homestay","Ghaghri Road","Netarhat","Latehar","Jharkhand",23.4718,84.2593,1900,4.5,84,"[""Local Food"",""Family Rooms"",""Nature View"",""Hot Water""]","https://images.unsplash.com/photo-1541971297127-93074a02b019","+91-9834012987","netarhatsunsethomestay@example.com","active"
"Ranchi Rock Garden Inn","Mid-range hotel walking distance from Ranchi Rock Garden and Kanke Dam viewpoint.","Mid-range Hotel","Rock Garden Road","Ranchi","Ranchi","Jharkhand",23.4000,85.3300,2900,4.1,131,"[""WiFi"",""Restaurant"",""Air Conditioning"",""Parking""]","https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e","+91-9812345601","rockgardeninn@example.com","active"
"Palamu Fort Heritage Stay","Boutique heritage property near the historic Palamu Fort ruins, blending old architecture with modern comfort.","Heritage Stay","Fort Approach Road","Palamu","Palamu","Jharkhand",23.9833,84.0667,3600,4.3,52,"[""WiFi"",""Restaurant"",""Family Rooms"",""Cultural Experience""]","https://images.unsplash.com/photo-1445991842772-097fea258e7b","+91-9845670123","palamufortstay@example.com","active"
"Deoghar Pilgrim Comfort Stay","Budget accommodation designed for pilgrims visiting the Baidyanath Jyotirlinga, close to the temple complex.","Budget Hotel","Station Road","Deoghar","Deoghar","Jharkhand",24.4850,86.6950,1100,3.8,167,"[""Parking"",""Hot Water"",""Family Rooms""]","https://images.unsplash.com/photo-1445019980597-93fa8acb246c","+91-9823098456","deogharpilgrimstay@example.com","active"
"Jamshedpur Riverside Resort","Premium resort along the Subarnarekha river with spa facilities and multi-cuisine restaurant.","Premium Resort","Riverbank Road","Jamshedpur","East Singhbhum","Jharkhand",22.7925,86.1842,8200,4.6,189,"[""WiFi"",""Restaurant"",""Spa"",""Swimming Pool"",""Room Service""]","https://images.unsplash.com/photo-1571896349842-33c89424de2d","+91-9834501298","jsrriversideresort@example.com","active"
"Latehar Hills Budget Stay","No-frills budget lodging popular with backpackers exploring the Latehar hill circuit.","Budget Stay","Hill Road","Latehar","Latehar","Jharkhand",23.7419,84.2856,1000,3.7,31,"[""Parking"",""Hot Water""]","https://images.unsplash.com/photo-1521783988139-89397d761dce","+91-9812098345","lateharhillsstay@example.com","active"
"Ranchi Urban Homestay","Comfortable family homestay in a residential Ranchi neighborhood, popular with solo and family travelers.","Homestay","Lalpur Main Road","Ranchi","Ranchi","Jharkhand",23.3814,85.3122,1600,4.2,95,"[""WiFi"",""Local Food"",""Family Rooms"",""Hot Water""]","https://images.unsplash.com/photo-1522708323590-d24dbb6b0267","+91-9856012345","ranchiurbanhomestay@example.com","active"
"Rajrappa Temple View Lodge","Simple lodge overlooking the Rajrappa temple confluence, popular with pilgrims and day-trippers.","Budget Stay","Temple Confluence Road","Rajrappa","Ramgarh","Jharkhand",23.6350,85.5100,1350,3.9,41,"[""Parking"",""Nature View"",""Hot Water""]","https://images.unsplash.com/photo-1501117716987-c8e1ecb210e5","+91-9823450987","rajrappaview@example.com","active"
"Hazaribagh National Park Camp","Tented eco-camp on the fringe of Hazaribagh National Park with early-morning safari access.","Nature Camp","Park Fringe Road","Hazaribagh","Hazaribagh","Jharkhand",23.9700,85.3500,2500,4.1,47,"[""Camping"",""Trekking"",""Nature View"",""Local Food""]","https://images.unsplash.com/photo-1504280390367-361c6d9f38f4","+91-9845098612","hazaribaghparkcamp@example.com","active"
"Dumka Tribal Culture Homestay","Homestay run by a local family offering insight into Santhal tribal traditions and cuisine.","Heritage Stay","Village Cluster Road","Dumka","Dumka","Jharkhand",24.2600,87.2400,1750,4.4,58,"[""Local Food"",""Cultural Experience"",""Family Rooms""]","https://images.unsplash.com/photo-1533760881669-80d0e0a8e2b9","+91-9812345098","dumkatribalstay@example.com","active"
"Netarhat Pine Forest Resort","Mid-range resort surrounded by pine forest, popular for its cool climate and nature trails.","Mid-range Hotel","Pine Forest Road","Netarhat","Latehar","Jharkhand",23.4650,84.2700,3800,4.3,112,"[""WiFi"",""Restaurant"",""Nature View"",""Parking"",""Room Service""]","https://images.unsplash.com/photo-1566073771259-6a8506099945","+91-9834098234","netarhatpineresort@example.com","active"
"Ranchi Airport Transit Stay","Convenient budget hotel near Birsa Munda Airport, suited for short layovers and early flights.","Budget Hotel","Airport Road","Ranchi","Ranchi","Jharkhand",23.3143,85.3217,1450,3.8,88,"[""WiFi"",""Parking"",""Air Conditioning""]","https://images.unsplash.com/photo-1590490360182-c33d57733427","+91-9823098712","ranchiairportstay@example.com","active"
"Betla Machan Nature Lodge","Elevated machan-style cottages within view of Betla forest, designed for immersive wildlife experiences.","Nature Lodge","Machan Trail Road","Betla","Palamu","Jharkhand",23.8900,84.1950,4200,4.5,73,"[""Nature View"",""Trekking"",""Local Food"",""Parking""]","https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8","+91-9845670345","betlamachanlodge@example.com","active"
"Giridih Parasnath Pilgrim Stay","Basic pilgrim accommodation at the base of Parasnath Hill, Jharkhand's highest peak.","Budget Stay","Parasnath Base Camp Road","Giridih","Giridih","Jharkhand",24.1800,86.2950,950,3.6,54,"[""Parking"",""Hot Water""]","https://images.unsplash.com/photo-1520250497591-112f2f40a3f4","+91-9812345987","giridihpilgrimstay@example.com","active"
"Ramgarh Eco Farmstay","Working organic farm offering guest cottages, farm-to-table meals, and nature walks.","Eco Stay","Farmstead Road","Ramgarh","Ramgarh","Jharkhand",23.6250,85.5200,2100,4.3,39,"[""Eco Friendly"",""Local Food"",""Garden"",""Family Rooms""]","https://images.unsplash.com/photo-1518791841217-8f162f1e1131","+91-9856098234","ramgarhecofarmstay@example.com","active"
"Chaibasa Forest Fringe Camp","Simple nature camp on the edge of Saranda forest, one of Asia's largest sal forests.","Nature Camp","Saranda Fringe Road","Chaibasa","West Singhbhum","Jharkhand",22.5600,85.7950,1850,4.0,33,"[""Camping"",""Trekking"",""Nature View""]","https://images.unsplash.com/photo-1487730116645-74489c95b41b","+91-9823456712","chaibasaforestcamp@example.com","active"
"Deoghar Trikuta Hill View Resort","Mid-range resort with views of Trikuta Hills, close to Deoghar's temple circuit.","Mid-range Hotel","Trikuta Approach Road","Deoghar","Deoghar","Jharkhand",24.4900,86.6900,3300,4.2,97,"[""WiFi"",""Restaurant"",""Nature View"",""Air Conditioning""]","https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9","+91-9834012765","deogharhillviewresort@example.com","active"
"Khunti Panchghagh Homestay","Family-run homestay steps from Panchghagh Falls with traditional Jharkhandi meals.","Homestay","Panchghagh Falls Road","Khunti","Khunti","Jharkhand",23.0700,85.2750,1550,4.3,42,"[""Local Food"",""Family Rooms"",""Nature View""]","https://images.unsplash.com/photo-1541971297127-93074a02b019","+91-9845098912","khuntipanchghaghstay@example.com","active"
"Jamshedpur Steel City Suites","Premium business hotel near Tata Steel Zoological Park, offering full amenities for corporate travel.","Premium Resort","Sakchi Main Road","Jamshedpur","East Singhbhum","Jharkhand",22.8100,86.1950,6800,4.5,158,"[""WiFi"",""Restaurant"",""Conference Room"",""Swimming Pool"",""Room Service""]","https://images.unsplash.com/photo-1445019980597-93fa8acb246c","+91-9812098567","jsrsteelcitysuites@example.com","active"
"Sahibganj Rajmahal Hills Lodge","Small lodge at the base of Rajmahal Hills, popular for fossil park visits and river views.","Budget Stay","Rajmahal Hills Road","Sahibganj","Sahibganj","Jharkhand",25.0500,87.5500,1250,3.8,26,"[""Parking"",""Nature View""]","https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9","+91-9823098234","sahibganjrajmahalstay@example.com","active"
"Lohardaga Sal Forest Retreat","Eco-friendly retreat within a sal forest reserve, offering birdwatching and nature photography tours.","Eco Stay","Sal Forest Reserve Road","Lohardaga","Lohardaga","Jharkhand",23.4400,84.6900,2300,4.2,35,"[""Eco Friendly"",""Nature View"",""Trekking"",""Local Food""]","https://images.unsplash.com/photo-1571896349842-33c89424de2d","+91-9834567012","lohardagasalretreat@example.com","active"
"Gumla Anjan Waterfall Camp","Adventure camp close to Anjan Waterfall, offering guided treks and bonfire evenings.","Nature Camp","Anjan Falls Road","Gumla","Gumla","Jharkhand",23.0500,84.5300,1950,4.1,29,"[""Camping"",""Trekking"",""Bonfire"",""Nature View""]","https://images.unsplash.com/photo-1506059612708-99d6c258160e","+91-9845098098","gumlaanjancamp@example.com","active"
"Ranchi Heritage Boutique Stay","Boutique property in a restored colonial-era bungalow near Ranchi's old town.","Heritage Stay","Old Town Road","Ranchi","Ranchi","Jharkhand",23.3600,85.3250,4500,4.6,121,"[""WiFi"",""Restaurant"",""Family Rooms"",""Cultural Experience""]","https://images.unsplash.com/photo-1445991842772-097fea258e7b","+91-9856234567","ranchiheritagestay@example.com","active"
"Hundru Falls Riverside Cottages","Compact cottages along the river near Hundru Falls with basic amenities and scenic access.","Budget Stay","Riverside Approach Road","Ranchi","Ranchi","Jharkhand",23.4350,85.6550,1300,3.7,44,"[""Parking"",""Nature View"",""Hot Water""]","https://images.unsplash.com/photo-1520250497591-112f2f40a3f4","+91-9823098912","hundrufallscottages@example.com","active"
"Netarhat Valley Homestay","Compact homestay tucked into the Netarhat valley with home-cooked regional cuisine.","Homestay","Valley View Road","Netarhat","Latehar","Jharkhand",23.4600,84.2550,1700,4.4,61,"[""Local Food"",""Family Rooms"",""Nature View""]","https://images.unsplash.com/photo-1533760881669-80d0e0a8e2b9","+91-9812345234","netarhatvalleyhomestay@example.com","active"
"Palamu Wildlife View Resort","Mid-range resort adjoining Palamu Tiger Reserve, offering jeep safari bookings.","Mid-range Hotel","Reserve Boundary Road","Palamu","Palamu","Jharkhand",23.9700,84.0800,3700,4.3,68,"[""WiFi"",""Restaurant"",""Nature View"",""Parking""]","https://images.unsplash.com/photo-1517320964276-a002fa203177","+91-9834098456","palamuwildliferesort@example.com","active"
"Dumka Massanjore Dam Resort","Resort overlooking Massanjore Dam with boating arrangements and a lakeside restaurant.","Resort","Dam View Road","Dumka","Dumka","Jharkhand",24.2833,87.2000,4800,4.2,79,"[""WiFi"",""Restaurant"",""Parking"",""Nature View"",""Room Service""]","https://images.unsplash.com/photo-1566073771259-6a8506099945","+91-9845098345","dumkadamresort@example.com","active"
"Ramgarh Tribal Craft Homestay","Homestay linked to a local artisan cooperative, offering craft demonstrations and workshops.","Heritage Stay","Craft Cooperative Road","Ramgarh","Ramgarh","Jharkhand",23.6400,85.5050,1900,4.4,48,"[""Local Food"",""Cultural Experience"",""Family Rooms""]","https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9","+91-9856098712","ramgarhcrafthomestay@example.com","active"
"Chaibasa Saranda Eco Lodge","Remote eco-lodge deep within Saranda forest, aimed at serious trekkers and nature enthusiasts.","Eco Stay","Saranda Deep Trail Road","Chaibasa","West Singhbhum","Jharkhand",22.5200,85.7500,3100,4.5,37,"[""Eco Friendly"",""Trekking"",""Nature View"",""Local Food""]","https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9","+91-9823456098","chaibasasarandaeco@example.com","active"`;

// Very basic CSV parser
function parseCSV(csv: string) {
  const lines = csv.trim().split('\n');
  const headers = lines[0].split(',');
  return lines.slice(1).map((line: string) => {
    const obj: Record<string, string> = {};
    let currentString = '';
    let inQuotes = false;
    let colIndex = 0;
    
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"' && line[i+1] === '"') {
        currentString += '"';
        i++;
      } else if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        obj[headers[colIndex]] = currentString;
        colIndex++;
        currentString = '';
      } else {
        currentString += char;
      }
    }
    obj[headers[colIndex]] = currentString;
    return obj;
  });
}

async function main() {
  console.log('Starting seed script...');
  
  // Find a user to act as host
  let user = await prisma.user.findFirst();
  if (!user) {
    console.log('No user found, creating a dummy host user...');
    user = await prisma.user.create({
      data: {
        email: 'host@example.com',
        password_hash: 'dummy_hash',
        status: 'ACTIVE',
        roles: ['HOST']
      }
    });
  }
  
  const records = parseCSV(csvData);
  
  console.log(`Found ${records.length} records to seed. Clearing existing EcoStays...`);
  await prisma.ecoStay.deleteMany({});
  
  for (const record of records) {
    console.log(`Seeding: ${record.name}`);
    
    // Parse amenities
    let amenities: string[] = [];
    try {
      amenities = JSON.parse(record.amenities);
    } catch (e) {
      console.warn(`Failed to parse amenities for ${record.name}`);
    }
    
    await prisma.ecoStay.create({
      data: {
        host_id: user.id,
        name: record.name,
        description: record.description,
        location: `${record.city}, ${record.district}, ${record.state}`,
        latitude: parseFloat(record.latitude) || null,
        longitude: parseFloat(record.longitude) || null,
        capacity: 4, // Default as missing in CSV
        price: parseFloat(record.price_per_night) || 0,
        amenities,
        status: 'PUBLISHED',
        media: [{ url: record.image_url }],
        seo_metadata: {
          category: record.category,
          rating: parseFloat(record.rating) || 4.5,
          review_count: parseInt(record.review_count) || 0,
          contact_phone: record.contact_phone,
          contact_email: record.contact_email
        }
      }
    });
  }
  
  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
