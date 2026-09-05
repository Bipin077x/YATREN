const fs = require('fs');

const csv = fs.readFileSync('scratch/yatren_stays.csv', 'utf-8');
const lines = csv.split('\n').filter(l => l.trim());
const headers = lines[0].split(',').map(h => h.trim());

const data = [];

// A simple CSV parser that handles quoted strings
function parseCSVLine(text) {
  let ret = [''];
  let i = 0;
  let p = '';
  let s = true;
  for (let l = text; l; l = l.substring(1)) {
    let c = l.charAt(0);
    if (c === '"') {
      if (s && c === '"') s = !s;
      else if (l.charAt(1) === '"') {
        ret[i] += '"';
        l = l.substring(1);
      } else {
        s = !s;
      }
    } else if (c === ',' && s) {
      c = '';
      ret[++i] = c;
    } else {
      ret[i] += c;
    }
  }
  return ret.map(item => item.trim());
}

for (let i = 1; i < lines.length; i++) {
  const row = parseCSVLine(lines[i]);
  const obj = {};
  headers.forEach((h, idx) => {
    let val = row[idx];
    if (h === 'price_per_night' || h === 'review_count') val = parseInt(val, 10);
    if (h === 'rating' || h === 'latitude' || h === 'longitude') val = parseFloat(val);
    if (h === 'amenities') {
      try {
        val = JSON.parse(val);
      } catch (e) {
        val = [];
      }
    }
    obj[h] = val;
  });
  obj.id = obj.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  data.push(obj);
}

const fileContent = `export interface Stay {
  id: string;
  name: string;
  description: string;
  category: string;
  address: string;
  city: string;
  district: string;
  state: string;
  latitude: number;
  longitude: number;
  price_per_night: number;
  rating: number;
  review_count: number;
  amenities: string[];
  image_url: string;
  contact_phone: string;
  contact_email: string;
  status: string;
}

export const staysData: Stay[] = ${JSON.stringify(data, null, 2)};
`;

fs.writeFileSync('src/data/staysData.ts', fileContent);
console.log('Successfully generated src/data/staysData.ts');
