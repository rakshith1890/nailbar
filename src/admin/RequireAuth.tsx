import { useEffect, useState } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { checkStaffSession } from '../lib/store'
import { supabase } from '../lib/supabase'

export default function RequireAuth() {
  const location = useLocation()
  const [state, setState] = useState<'checking' | 'in' | 'out'>('checking')

  useEffect(() => {
    let live = true
    const check = () => checkStaffSession().then((ok) => live && setState(ok ? 'in' : 'out'))
    check()
    // signing out in another tab (or the session expiring) sends this tab back to the login page
    const sub = supabase?.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') setState('out')
    })
    window.addEventListener('nailbar:change', check)
    return () => {
      live = false
      sub?.data.subscription.unsubscribe()
      window.removeEventListener('nailbar:change', check)
    }
  }, [])

  if (state === 'checking') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-porcelain">
        <p className="font-script text-4xl text-rose-deep" role="status">
          just a sec…
        </p>
      </div>
    )
  }
  if (state === 'out') return <Navigate to="/admin/login" state={{ from: location }} replace />
  return <Outlet />
}
