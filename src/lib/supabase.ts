import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

/**
 * The Supabase client, or null when the keys are not set (.env.local). Without keys the site keeps
 * working with browser storage only, which is fine for design work but not for the live salon.
 */
export const supabase = url && key ? createClient(url, key) : null

export const usingSupabase = supabase !== null
