import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const DESTINATIONS = [
  { id: 'hundru', name: 'Hundru Falls', location: 'Ranchi', category: 'waterfall', lat: 23.4475, lng: 85.6558, desc: 'Spectacular 98-metre waterfall offering panoramic views and trekking routes.' },
  { id: 'jonha', name: 'Jonha Falls', location: 'Ranchi', category: 'waterfall', lat: 23.3853, lng: 85.6328, desc: 'Beautiful stepped waterfall also known as Gautamdhara.' },
  { id: 'dassam', name: 'Dassam Falls', location: 'Ranchi', category: 'waterfall', lat: 23.0333, lng: 85.5333, desc: 'Majestic waterfall cascading down 144 feet.' },
  { id: 'betla', name: 'Betla National Park', location: 'Latehar', category: 'wildlife', lat: 23.8833, lng: 84.1833, desc: 'Famous for elephants, tigers, and rich biodiversity.' },
  { id: 'dalma', name: 'Dalma Wildlife Sanctuary', location: 'East Singhbhum', category: 'wildlife', lat: 22.9000, lng: 86.2000, desc: 'Renowned for its large elephant population.' },
  { id: 'hazaribagh', name: 'Hazaribagh National Park', location: 'Hazaribagh', category: 'wildlife', lat: 24.0333, lng: 85.3500, desc: 'Scenic sanctuary with rich flora and fauna.' },
  { id: 'maluti', name: 'Maluti Temples', location: 'Dumka', category: 'culture', lat: 24.1667, lng: 87.5833, desc: 'Village with 72 ancient terracotta temples.' },
  { id: 'deoghar', name: 'Baidyanath Jyotirlinga', location: 'Deoghar', category: 'culture', lat: 24.4833, lng: 86.7000, desc: 'One of the twelve Jyotirlingas of Shiva.' },
  { id: 'mccluskieganj', name: 'McCluskieganj', location: 'Ranchi', category: 'village', lat: 23.6333, lng: 84.9500, desc: 'Historic Anglo-Indian settlement with colonial architecture.' },
  { id: 'netarhat', name: 'Netarhat', location: 'Latehar', category: 'experience', lat: 23.4833, lng: 84.2667, desc: 'Queen of Chotanagpur, famous for sunrise and sunset views.' }
];

const ECO_STAYS = [
  {
    name: 'Forest Eco Homestay',
    description: 'A sustainable homestay powered by solar energy, nestled in the dense forests of Netarhat.',
    location: 'Netarhat',
    latitude: 23.4800,
    longitude: 84.2700,
    capacity: 10,
    price: 1500,
    amenities: ['Solar Power', 'Organic Food', 'Guided Treks']
  },
  {
    name: 'Dalma Wildlife Resort',
    description: 'Experience wildlife up close with sustainable living practices and local tribal cuisine.',
    location: 'Dalma',
    latitude: 22.9000,
    longitude: 86.2000,
    capacity: 20,
    price: 2500,
    amenities: ['Wildlife Safari', 'Local Guides', 'Tribal Cuisine']
  }
];

const PRODUCTS = [
  {
    name: 'Handcrafted Bamboo Storage Basket',
    slug: 'bamboo-basket-1',
    description: 'Authentic bamboo storage basket handcrafted by local artisans from Khunti.',
    categories: ['Handicrafts', 'Home Decor'],
    price: 650,
    stock: 25
  },
  {
    name: 'Traditional Dokra Brass Elephant',
    slug: 'dokra-elephant-1',
    description: 'Traditional metal casting art created using the lost-wax casting technique.',
    categories: ['Art', 'Metalwork'],
    price: 1200,
    stock: 10
  }
];

async function main() {
  console.log('Seeding database with verified data...');

  const passwordHash = await bcrypt.hash('Secure@123', 10);

  // 1. Setup Admin
  const admin = await prisma.user.upsert({
    where: { email: 'admin@yatren.com' },
    update: {},
    create: {
      email: 'admin@yatren.com',
      password_hash: passwordHash,
      status: 'ACTIVE',
      roles: ['ADMIN'],
    },
  });

  // 2. Setup Host
  const host = await prisma.user.upsert({
    where: { email: 'host@yatren.com' },
    update: {},
    create: {
      email: 'host@yatren.com',
      password_hash: passwordHash,
      status: 'ACTIVE',
      roles: ['HOST'],
    },
  });

  // 3. Setup Artisan
  const artisan = await prisma.user.upsert({
    where: { email: 'artisan@yatren.com' },
    update: {},
    create: {
      email: 'artisan@yatren.com',
      password_hash: passwordHash,
      status: 'ACTIVE',
      roles: ['ARTISAN'],
    },
  });

  // 4. Seed Destinations
  for (const place of DESTINATIONS) {
    await prisma.destination.upsert({
      where: { slug: place.id },
      update: {},
      create: {
        name: place.name,
        slug: place.id,
        description: place.desc,
        district: place.location,
        state: 'Jharkhand',
        latitude: place.lat,
        longitude: place.lng,
        status: 'PUBLISHED',
        categories: [place.category],
        created_by_id: admin.id,
      }
    });
  }

  // 5. Seed Eco Stays
  for (const stay of ECO_STAYS) {
    const existingStay = await prisma.ecoStay.findFirst({ where: { name: stay.name } });
    if (!existingStay) {
      await prisma.ecoStay.create({
        data: {
          host_id: host.id,
          name: stay.name,
          description: stay.description,
          location: stay.location,
          latitude: stay.latitude,
          longitude: stay.longitude,
          capacity: stay.capacity,
          price: stay.price,
          amenities: stay.amenities,
          status: 'PUBLISHED'
        }
      });
    }
  }

  // 6. Seed Products
  for (const prod of PRODUCTS) {
    const existingProd = await prisma.product.findUnique({ where: { slug: prod.slug } });
    if (!existingProd) {
      const createdProd = await prisma.product.create({
        data: {
          artisan_id: artisan.id,
          name: prod.name,
          slug: prod.slug,
          description: prod.description,
          categories: prod.categories,
          status: 'PUBLISHED'
        }
      });

      const variant = await prisma.productVariant.create({
        data: {
          product_id: createdProd.id,
          sku: `${prod.slug}-default`,
          price: prod.price,
          currency: 'INR'
        }
      });

      await prisma.inventory.create({
        data: {
          variant_id: variant.id,
          available: prod.stock
        }
      });
    }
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
