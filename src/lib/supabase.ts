import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://mosygkyrucsaaxojilfo.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1vc3lna3lydWNzYWF4b2ppbGZvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE0NTM4MDksImV4cCI6MjA5NzAyOTgwOX0.1EANRSDfSdL4-_f-UGLDK_EWyo1ES2J11SptpvaBJFU';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
