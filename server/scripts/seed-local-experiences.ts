import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting Local Experiences Import...');
  const csvPath = path.resolve(__dirname, '../../../scratch/yatren_local_experiences.csv');
  
  if (!fs.existsSync(csvPath)) {
    console.error(`CSV file not found at ${csvPath}`);
    process.exit(1);
  }

  const csvContent = fs.readFileSync(csvPath, 'utf-8');
  const lines = csvContent.split('\n').filter(l => l.trim().length > 0);
  
  const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''));
  const rows = lines.slice(1);

  let inserted = 0;
  let updated = 0;
  let skipped = 0;
  let errors = 0;

  for (const line of rows) {
    try {
      // Basic CSV parsing for quoted fields
      const matches = line.match(/(?:\"([^\"]*(?:\"\"[^\"]*)*)\")|([^\,]+)/g);
      if (!matches) continue;
      
      const values = matches.map(m => {
        let val = m.trim();
        if (val.startsWith('"') && val.endsWith('"')) {
          val = val.slice(1, -1).replace(/""/g, '"');
        }
        return val;
      });

      const record: any = {};
      headers.forEach((h, i) => {
        record[h] = values[i] || '';
      });

      // Parse types
      const latitude = record.latitude ? parseFloat(record.latitude) : null;
      const longitude = record.longitude ? parseFloat(record.longitude) : null;
      const duration_minutes = parseInt(record.duration_minutes, 10) || 0;
      const price = parseFloat(record.price) || 0;
      const max_group_size = parseInt(record.max_group_size, 10) || 1;
      const min_group_size = parseInt(record.min_group_size, 10) || 1;
      const age_min = parseInt(record.age_min, 10) || 0;
      const booking_required = record.booking_required === 'true';
      const instant_booking = record.instant_booking === 'true';
      const is_featured = record.is_featured === 'true';
      const is_recommended = record.is_recommended === 'true';
      const rating = parseFloat(record.rating) || 0;
      const review_count = parseInt(record.review_count, 10) || 0;
      const sustainability_score = parseInt(record.sustainability_score, 10) || 0;
      const contact_available = record.contact_available === 'true';
      const is_published = record.is_published === 'true';

      const data = {
        name: record.name,
        short_description: record.short_description,
        full_description: record.full_description,
        category: record.category,
        subcategory: record.subcategory,
        district: record.district,
        location: record.location,
        village: record.village,
        state: record.state,
        latitude,
        longitude,
        duration: record.duration,
        duration_minutes,
        price,
        currency: record.currency,
        price_type: record.price_type,
        max_group_size,
        min_group_size,
        age_min,
        difficulty: record.difficulty,
        best_time_to_visit: record.best_time_to_visit,
        availability: record.availability,
        booking_required,
        instant_booking,
        host_name: record.host_name,
        host_type: record.host_type,
        host_description: record.host_description,
        languages: record.languages,
        what_you_will_do: record.what_you_will_do,
        what_is_included: record.what_is_included,
        what_to_bring: record.what_to_bring,
        meeting_point: record.meeting_point,
        image_url: record.image_url || null,
        image_source: record.image_source || null,
        image_status: record.image_status || null,
        is_featured,
        is_recommended,
        rating,
        review_count,
        sustainability_score,
        community_benefit: record.community_benefit,
        safety_level: record.safety_level,
        contact_available,
        is_published,
      };

      const existing = await prisma.localExperience.findUnique({
        where: { slug: record.slug }
      });

      if (existing) {
        await prisma.localExperience.update({
          where: { slug: record.slug },
          data
        });
        updated++;
      } else {
        await prisma.localExperience.create({
          data: {
            slug: record.slug,
            ...data
          }
        });
        inserted++;
      }
    } catch (err: any) {
      console.error(`Error processing row: ${line.substring(0, 50)}...`, err.message);
      errors++;
    }
  }

  console.log('\n--- Local Experiences Import Summary ---');
  console.log(`Total CSV records: ${rows.length}`);
  console.log(`Inserted: ${inserted}`);
  console.log(`Updated: ${updated}`);
  console.log(`Skipped: ${skipped}`);
  console.log(`Errors: ${errors}`);
  console.log('---------------------------------------\n');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
