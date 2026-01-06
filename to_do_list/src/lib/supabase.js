import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://qoxoitimdsbsxfxyxwoa.supabase.co';
const supabaseKey = 'sb_publishable_naNZ1SWJA3-BcY5O8fFLcA_rIbXa_s7';

export const supabase = createClient(supabaseUrl, supabaseKey);