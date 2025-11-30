
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://qtxnsqalktfklewvarui.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF0eG5zcWFsa3Rma2xld3ZhcnVpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ0MTY0NTUsImV4cCI6MjA3OTk5MjQ1NX0.1pOIDWUAkhu2IFaeE1nC6A8DzBFv1dycMQz52kYwPpg';

export const supabase = createClient(supabaseUrl, supabaseKey);
