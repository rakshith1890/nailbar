// Customer accounts: join and log in with a password or Google, own details and own bookings.
// The database rules are in supabase/schema.sql; what to switch on first is in supabase/README.md.
import { supabase } from './supabase'
import type { AppointmentStatus } from './types'

/** Sign-in stays hidden until the Supabase setup is done and this is set to "true". */
export const accountsEnabled =
  supabase !== null && import.meta.env.VITE_CUSTOMER_ACCOUNTS === 'true'

/** The Google button has its own switch, because it needs its own setup. */
export const googleEnabled = accountsEnabled && import.meta.env.VITE_GOOGLE_SIGN_IN === 'true'

/** Keep in step with the minimum length set in Supabase. */
export const MIN_PASSWORD = 8

export interface Customer {
  name: string
  phone: string
  /** 1-12 and 1-31, or null when not given. No year: we only need the day to celebrate. */
  birthMonth: number | null
  birthDay: number | null
  /** Asked for birthday wishes and promotions by email. */
  emailOffers: boolean
}

export interface Booking {
  id: string
  date: string // YYYY-MM-DD
  time: string
  serviceName: string
  estimate?: string
  guests: number
  status: AppointmentStatus
}

function client() {
  if (!supabase) throw new Error('Customer accounts need Supabase.')
  return supabase
}

const tooMany = 'Too many tries. Please wait a few minutes.'

/** Creates an account and emails a code to confirm the address. Says nothing if the account already exists. */
export async function join(email: string, password: string) {
  const { error } = await client().auth.signUp({ email, password })
  if (!error) return
  throw new Error(
    error.code === 'weak_password'
      ? weakPassword
      : error.status === 429
        ? 'We just sent a code. Please wait a minute before asking for another.'
        : 'We couldn’t send the code just now. Please check the address and try again.',
  )
}

/** Logs in. Returns false when the password is right but the email address still has to be confirmed. */
export async function logIn(email: string, password: string) {
  const { error } = await client().auth.signInWithPassword({ email, password })
  if (!error) return true
  if (error.code === 'email_not_confirmed') return false
  throw new Error(
    error.status === 429
      ? tooMany
      : error.status === 400
        ? 'That email and password don’t match. If you joined another way, use “Forgot your password?” to choose one.'
        : 'We couldn’t log you in just now. Please try again.',
  )
}

export async function resendJoinCode(email: string) {
  const { error } = await client().auth.resend({ type: 'signup', email })
  if (error && error.status !== 429) throw new Error('We couldn’t send the code just now. Please try again.')
}

/** Emails a code for choosing a new password. Never says whether the address has an account. */
export async function sendResetCode(email: string) {
  const { error } = await client().auth.resetPasswordForEmail(email)
  // "sent too recently" only happens for real accounts, so it isn't passed on
  if (error && error.status !== 429) throw new Error('We couldn’t send the code just now. Please try again.')
}

/** Checks an emailed code and signs in. */
export async function verifyCode(email: string, token: string, type: 'signup' | 'recovery') {
  const { error } = await client().auth.verifyOtp({ email, token, type })
  if (!error) return
  throw new Error(
    error.status === 429
      ? tooMany
      : error.status && error.status < 500
        ? 'That code is wrong or has expired. Check it, or send a new one.'
        : 'We couldn’t check the code just now. Please try again.',
  )
}

const weakPassword = `Please choose a stronger password: at least ${MIN_PASSWORD} characters, and not a common one.`

/** Sets the password of the signed-in customer and signs out their other devices. */
export async function setPassword(password: string) {
  const { auth } = client()
  const { error } = await auth.updateUser({ password })
  if (error && error.code !== 'same_password')
    throw new Error(
      error.code === 'weak_password' ? weakPassword : 'We couldn’t save your password just now. Please try again.',
    )
  await auth.signOut({ scope: 'others' })
}

/** Leaves the site for Google, which sends the customer back to /sign-in, signed in or with an error. */
export async function signInWithGoogle() {
  const { error } = await client().auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}/sign-in`,
      // always let people pick the account, in case the device is shared
      queryParams: { prompt: 'select_account' },
    },
  })
  if (error) throw new Error('We couldn’t open Google just now. Please try again, or use your email.')
}

/** True when we have just come back from Google without being signed in. */
export function googleFailed() {
  const { search, hash } = window.location
  if (!googleEnabled) return false
  return new URLSearchParams(search).has('error') || new URLSearchParams(hash.slice(1)).has('error')
}

/** The signed-in customer's details, or null when they haven't filled them in yet. */
export async function getCustomer(userId: string): Promise<Customer | null> {
  const { data, error } = await client()
    .from('customers')
    .select('name, phone, birth_month, birth_day, email_offers')
    .eq('user_id', userId)
    .maybeSingle()
  if (error) throw new Error(error.message)
  return (
    data && {
      name: data.name,
      phone: data.phone,
      birthMonth: data.birth_month,
      birthDay: data.birth_day,
      emailOffers: data.email_offers,
    }
  )
}

export async function saveCustomer(userId: string, c: Customer) {
  const { error } = await client().from('customers').upsert({
    user_id: userId,
    name: c.name,
    phone: c.phone,
    birth_month: c.birthMonth,
    birth_day: c.birthDay,
    email_offers: c.emailOffers,
  })
  if (error) throw new Error(error.message)
}

export async function getMyBookings(): Promise<Booking[]> {
  const { data, error } = await client().rpc('my_bookings')
  if (error) throw new Error(error.message)
  return ((data ?? []) as Record<string, unknown>[]).map((r) => ({
    id: r.id as string,
    date: r.date as string,
    time: r.time as string,
    serviceName: r.service_name as string,
    estimate: (r.estimate as string | null) ?? undefined,
    guests: r.guests as number,
    status: r.status as AppointmentStatus,
  }))
}

/** Signs out on this device only. */
export async function signOutCustomer() {
  await client().auth.signOut({ scope: 'local' })
}

export async function deleteMyAccount() {
  const { error } = await client().rpc('delete_my_account')
  if (error) throw new Error(error.message)
  await signOutCustomer()
}
