import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import { ENV } from './env';

export const supabase = createClient(ENV.SUPABASE_URL, ENV.SUPABASE_ANON_KEY, {
  auth: {
    // Disable auto refresh of token for mobile apps
    autoRefreshToken: false,
    // Persist session in AsyncStorage
    persistSession: true,
    // Detect session from URL for mobile apps
    detectSessionInUrl: false,
  },
});

// Database table name
export const ORDERS_TABLE = 'orders';
