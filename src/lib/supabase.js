import { createClient } from '@supabase/supabase-js';

// REPLACE THESE WITH YOUR ACTUAL SUPABASE CREDENTIALS
const supabaseUrl = 'https://zftdqhrbvzdrqgegewzq.supabase.co';
const supabaseKey = 'sb_publishable_cNlAxlPYqhy5jFBvSK1How_U32RdK0h';

export const supabase = createClient(supabaseUrl, supabaseKey);
