import { createClient } from '@supabase/supabase-js'

// Supabase configuration with proper fallbacks
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Check if we have valid Supabase credentials
const hasValidCredentials = supabaseUrl && 
  supabaseAnonKey && 
  !supabaseUrl.includes('placeholder') && 
  !supabaseAnonKey.includes('placeholder') &&
  supabaseUrl.startsWith('https://') &&
  supabaseUrl.includes('.supabase.co')

if (!hasValidCredentials) {
  console.warn('%c🔧 AyurSutra Development Mode', 'color: #10B981; font-weight: bold; font-size: 14px;')
  console.warn('To enable authentication and full functionality:')
  console.warn('1. Create a Supabase project at https://supabase.com')
  console.warn('2. Create a .env file in your project root with:')
  console.warn('   VITE_SUPABASE_URL=https://your-project.supabase.co')
  console.warn('   VITE_SUPABASE_ANON_KEY=your-anon-key')
  console.warn('3. Restart your development server')
}

// Use real credentials if available, otherwise fallback for demo
const finalUrl = hasValidCredentials ? supabaseUrl : 'https://demo.supabase.co'
const finalKey = hasValidCredentials ? supabaseAnonKey : 'demo-key'

export const supabase = createClient(finalUrl, finalKey)
export const isProductionMode = hasValidCredentials