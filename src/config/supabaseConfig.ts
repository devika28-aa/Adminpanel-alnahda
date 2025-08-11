// supabaseClient.ts

import { createClient } from '@supabase/supabase-js'
import { SupabaseClient } from '@supabase/supabase-js'

// Ensure environment variables are defined
const supabaseUrl: string = import.meta.env.VITE_SUPABASE_URL as string
const supabaseKey: string = import.meta.env.VITE_ANON_KEY as string

// Create the Supabase client
const supabase: SupabaseClient = createClient(supabaseUrl, supabaseKey)

export default supabase
