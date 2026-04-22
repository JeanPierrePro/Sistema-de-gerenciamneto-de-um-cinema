import { createClient } from '@supabase/supabase-js';

// Adicionei o 'b' que estava faltando em xjfByebel
const supabaseUrl = 'https://xjfbyebelshmkibthwkh.supabase.co'; 
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhqZmJ5ZWJlbHNobWtpYnRod2toIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMzOTUyODYsImV4cCI6MjA4ODk3MTI4Nn0.0uWUqb7Bb4DJtZf_cfxm1mupR7-zXJBiDTnbx61aWDU';

export const supabase = createClient(supabaseUrl, supabaseKey);