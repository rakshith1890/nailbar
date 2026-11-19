import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { isAuthenticated } from '../lib/store'

export default function RequireAuth() {
  const location = useLocation()

  if (!isAuthenticated()) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />
  }

  return <Outlet />
}
