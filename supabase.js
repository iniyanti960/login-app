import { createClient }
from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const supabaseUrl =
'https://eywedgwkdmohsxljdpzd.supabase.co'

const supabaseKey =
'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV5d2VkZ3drZG1vaHN4bGpkcHpkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk4NzkxMjUsImV4cCI6MjA5NTQ1NTEyNX0.Q2Jl5lDcIF0OqIfJhLetgBiUGknJ13ibVevToFkGGKM'

export const supabase =
createClient(supabaseUrl, supabaseKey)