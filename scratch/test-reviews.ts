import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL || '';
const supabaseKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY || '';

const supabase = createClient(supabaseUrl, supabaseKey);

async function test() {
  const { data, error } = await supabase.from('reviews').select('*').limit(1);
  console.log('reviews:', { data, error });

  const { data: d2, error: e2 } = await supabase.from('Review').select('*').limit(1);
  console.log('Review:', { data: d2, error: e2 });
}
test();
