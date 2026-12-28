import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { accountsEnabled, getCustomer, type Customer } from '../lib/account'
import { supabase } from '../lib/supabase'

interface Account {
  /** 'checking' only while the saved session is being read. */
  status: 'checking' | 'in' | 'out'
  userId: string
  email: string
  /** The name on their Google account, to save typing. Empty with an email code. */
  suggestedName: string
  /** undefined while loading, null when signed in without details yet. */
  customer: Customer | null | undefined
  /** The details couldn't be loaded. */
  failed: boolean
  reload: () => Promise<void>
}

const signedOut = { userId: '', email: '', suggestedName: '' }

const AccountContext = createContext<Account>({
  ...signedOut,
  status: 'out',
  customer: null,
  failed: false,
  reload: async () => {},
})

export function AccountProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Account['status']>(accountsEnabled ? 'checking' : 'out')
  const [user, setUser] = useState(signedOut)
  // kept with its owner, so one person's details can never show for the next person to sign in
  const [loaded, setLoaded] = useState<{ userId: string; customer: Customer | null; failed: boolean }>()

  useEffect(() => {
    if (!accountsEnabled || !supabase) return
    // fires straight away with the saved session, then on every sign-in and sign-out (any tab)
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      const next = session
        ? {
            userId: session.user.id,
            email: session.user.email ?? '',
            suggestedName: String(session.user.user_metadata?.full_name ?? ''),
          }
        : signedOut
      setUser(next)
      setStatus(session ? 'in' : 'out')
      if (!session) setLoaded(undefined)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  const { userId, email, suggestedName } = user
  const reload = useCallback(async () => {
    if (!userId) return
    try {
      setLoaded({ userId, customer: await getCustomer(userId), failed: false })
    } catch {
      setLoaded({ userId, customer: null, failed: true })
    }
  }, [userId])

  useEffect(() => {
    void reload()
  }, [reload])

  const value = useMemo<Account>(() => {
    const mine = loaded?.userId === userId ? loaded : undefined
    return {
      status,
      userId,
      email,
      suggestedName,
      customer: mine?.customer,
      failed: mine?.failed ?? false,
      reload,
    }
  }, [status, userId, email, suggestedName, loaded, reload])

  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>
}

export const useAccount = () => useContext(AccountContext)
