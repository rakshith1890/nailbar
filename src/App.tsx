import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Services from './pages/Services'
import Gallery from './pages/Gallery'
import About from './pages/About'
import Contact from './pages/Contact'
import BookAppointment from './pages/BookAppointment'
import SignIn from './pages/SignIn'
import Account from './pages/Account'
import AdminLogin from './admin/AdminLogin'
import AdminLayout from './admin/AdminLayout'
import RequireAuth from './admin/RequireAuth'
import AppointmentsPage from './admin/AppointmentsPage'
import CustomersPage from './admin/CustomersPage'
import OverviewPage from './admin/OverviewPage'
import SettingsPage from './admin/SettingsPage'
import { Navigate } from 'react-router-dom'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="book" element={<BookAppointment />} />
        <Route path="join" element={<SignIn key="join" joining />} />
        <Route path="sign-in" element={<SignIn key="sign-in" />} />
        <Route path="account" element={<Account />} />
      </Route>

      <Route path="admin/login" element={<AdminLogin />} />
      <Route path="admin" element={<RequireAuth />}>
        <Route element={<AdminLayout />}>
          <Route index element={<OverviewPage />} />
          <Route path="requests" element={<AppointmentsPage />} />
          <Route path="customers" element={<CustomersPage />} />
          <Route path="appointments" element={<Navigate to="/admin/requests" replace />} />
          <Route path="leads" element={<Navigate to="/admin/customers" replace />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
