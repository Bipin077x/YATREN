const fs = require('fs');
const path = require('path');

const csvPath = path.resolve(__dirname, 'yatren_local_experiences.csv');
const outPath = path.resolve(__dirname, '../src/data/localExperiencesData.ts');

const csvContent = fs.readFileSync(csvPath, 'utf-8');
const lines = csvContent.split('\n').filter(l => l.trim().length > 0);

const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''));
const rows = lines.slice(1);

const experiences = [];

for (const line of rows) {
  // A robust CSV parser for a single line that handles empty fields
  const values = [];
  let inQuotes = false;
  let currentVal = '';
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        currentVal += '"';
        i++; // skip escaped quote
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      values.push(currentVal.trim());
      currentVal = '';
    } else {
      currentVal += char;
    }
  }
  values.push(currentVal.trim()); // push last value

  if (values.length === 0) continue;

  const record = {};
  headers.forEach((h, i) => {
    record[h] = values[i] || '';
  });

  experiences.push({
    id: record.id,
    slug: record.slug,
    name: record.name,
    short_description: record.short_description,
    full_description: record.full_description,
    category: record.category,
    subcategory: record.subcategory,
    district: record.district,
    location: record.location,
    village: record.village,
    state: record.state,
    latitude: record.latitude ? parseFloat(record.latitude) : null,
    longitude: record.longitude ? parseFloat(record.longitude) : null,
    duration: record.duration,
    duration_minutes: parseInt(record.duration_minutes) || 0,
    price: parseFloat(record.price) || 0,
    currency: record.currency,
    price_type: record.price_type,
    max_group_size: parseInt(record.max_group_size) || 1,
    min_group_size: parseInt(record.min_group_size) || 1,
    age_min: parseInt(record.age_min) || 0,
    difficulty: record.difficulty,
    best_time_to_visit: record.best_time_to_visit,
    availability: record.availability,
    booking_required: record.booking_required === 'true',
    instant_booking: record.instant_booking === 'true',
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
    is_featured: record.is_featured === 'true',
    is_recommended: record.is_recommended === 'true',
    rating: parseFloat(record.rating) || 0,
    review_count: parseInt(record.review_count) || 0,
    sustainability_score: parseInt(record.sustainability_score) || 0,
    community_benefit: record.community_benefit,
    safety_level: record.safety_level,
    contact_available: record.contact_available === 'true',
    is_published: record.is_published === 'true',
    created_at: record.created_at,
    updated_at: record.updated_at
  });
}

const tsContent = `// Auto-generated data file from CSV for local development without DB
export interface LocalExperience {
  id: string;
  slug: string;
  name: string;
  short_description: string;
  full_description: string;
  category: string;
  subcategory: string;
  district: string;
  location: string;
  village: string;
  state: string;
  latitude: number | null;
  longitude: number | null;
  duration: string;
  duration_minutes: number;
  price: number;
  currency: string;
  price_type: string;
  max_group_size: number;
  min_group_size: number;
  age_min: number;
  difficulty: string;
  best_time_to_visit: string;
  availability: string;
  booking_required: boolean;
  instant_booking: boolean;
  host_name: string;
  host_type: string;
  host_description: string;
  languages: string;
  what_you_will_do: string;
  what_is_included: string;
  what_to_bring: string;
  meeting_point: string;
  image_url: string | null;
  image_source: string | null;
  image_status: string | null;
  is_featured: boolean;
  is_recommended: boolean;
  rating: number;
  review_count: number;
  sustainability_score: number;
  community_benefit: string;
  safety_level: string;
  contact_available: boolean;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export const localExperiencesData: LocalExperience[] = ${JSON.stringify(experiences, null, 2)};
`;

fs.writeFileSync(outPath, tsContent);
console.log('Successfully generated src/data/localExperiencesData.ts');
