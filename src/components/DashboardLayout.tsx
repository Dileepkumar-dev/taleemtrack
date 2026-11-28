import { useState } from 'react'
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom'
import {
  GraduationCap,
  LayoutDashboard,
  UserRound,
  Search,
  ClipboardCheck,
  FileStack,
  FileText,
  Menu,
  X,
  Home,
} from 'lucide-react'
import { useApp } from '../context/AppContext'

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/dashboard/profile', label: 'Student Profile', icon: UserRound },
  { to: '/dashboard/finder', label: 'Scholarship Finder', icon: Search },
  { to: '/dashboard/eligibility', label: 'Eligibility Checker', icon: ClipboardCheck },
  { to: '/dashboard/tracker', label: 'Application Tracker', icon: FileStack },
  { to: '/dashboard/documents', label: 'Document Checklist', icon: FileText },
]

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { profile } = useApp()
  const navigate = useNavigate()

  const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-blue-600 text-white shadow-sm'
        : 'text-slate-600 hover:bg-blue-50 hover:text-blue-700'
    }`

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <Link to="/" className="flex items-center gap-2.5 px-4 py-5" onClick={() => setSidebarOpen(false)}>
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
          <GraduationCap className="h-5 w-5" />
        </span>
        <span className="text-lg font-bold tracking-tight text-slate-900">
          Taleem<span className="text-blue-600">Track</span>
        </span>
      </Link>

      <nav className="mt-2 flex flex-1 flex-col gap-1 px-3">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} className={navLinkClasses} onClick={() => setSidebarOpen(false)}>
            <Icon className="h-[18px] w-[18px] shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-slate-200 p-3">
        <div className="rounded-lg bg-slate-50 p-3">
          <p className="truncate text-sm font-semibold text-slate-800">
            {profile.fullName.trim() ? profile.fullName : 'Guest student'}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            {profile.fullName.trim() ? 'Profile saved on this device' : 'Complete your profile to get matches'}
          </p>
          <Link
            to="/dashboard/profile"
            onClick={() => setSidebarOpen(false)}
            className="mt-2 inline-block text-xs font-semibold text-blue-600 hover:text-blue-800 hover:underline"
          >
            {profile.fullName.trim() ? 'Edit profile' : 'Set up profile'} →
          </Link>
        </div>
        <button
          onClick={() => navigate('/')}
          className="mt-2 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700"
        >
          <Home className="h-4 w-4" />
          Back to home
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
            <GraduationCap className="h-4.5 w-4.5" />
          </span>
          <span className="text-base font-bold text-slate-900">
            Taleem<span className="text-blue-600">Track</span>
          </span>
        </Link>
        <button
          onClick={() => setSidebarOpen(true)}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </header>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/50" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-72 bg-white shadow-xl">
            <button
              onClick={() => setSidebarOpen(false)}
              className="absolute right-3 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="fixed left-0 top-0 z-30 hidden h-screen w-72 border-r border-slate-200 bg-white lg:block">
        {sidebarContent}
      </aside>

      {/* Main content */}
      <main className="min-h-screen lg:pl-72">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
