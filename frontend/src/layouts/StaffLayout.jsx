import React, { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  LayoutDashboard, MessageCircle, FolderOpen, UserCheck,
  FileText, Megaphone, ClipboardList, Users, Settings,
  Bell, HelpCircle, LogOut, GraduationCap, Menu, X,
} from 'lucide-react'

const NAV_ITEMS = [
  { label: 'Dashboard Overview',      path: '/staff/dashboard',     icon: LayoutDashboard },
  { label: 'FAQ Chatbot',             path: '/staff/faq',           icon: MessageCircle },
  { label: 'File Management',         path: '/staff/files',         icon: FolderOpen },
  { label: 'Supervisor\nAppointments',path: '/staff/supervisor',    icon: UserCheck },
  { label: 'Letter Generation',       path: '/staff/letters',       icon: FileText },
  { label: 'Announcements',           path: '/staff/announcements', icon: Megaphone },
  { label: 'Marks Entry',             path: '/staff/marks',         icon: ClipboardList },
  { label: 'Panel\nAppointments',     path: '/staff/panel',         icon: Users },
  { label: 'Settings',               path: '/staff/settings',      icon: Settings },
]

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good Morning'
  if (h < 18) return 'Good Afternoon'
  return 'Good Evening'
}

function SidebarContent({ onClose }) {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-4 py-5 border-b border-[#E2E4EA] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-slate-900 rounded flex items-center justify-center flex-shrink-0">
            <GraduationCap size={18} className="text-white" />
          </div>
          <div>
            <div className="text-slate-900 text-sm font-black font-['Inter'] leading-[1.15]">
              FSKTM<br />Postgraduate
            </div>
            <div className="text-zinc-400 text-[8px] font-semibold uppercase tracking-wider mt-0.5">
              Administrative Portal
            </div>
          </div>
        </div>
        {/* Close button — only shown on mobile */}
        {onClose && (
          <button onClick={onClose} className="lg:hidden p-1 rounded hover:bg-[#E8EAF0] transition">
            <X size={16} className="text-slate-500" />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-2 overflow-y-auto">
        {NAV_ITEMS.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-4 py-2.5 transition-colors border-l-2 ${
                isActive
                  ? 'bg-[#E8EAF0] text-slate-900 border-slate-900'
                  : 'text-slate-500 hover:bg-[#EAECF2] hover:text-slate-800 border-transparent'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={15} className={`flex-shrink-0 ${isActive ? 'text-slate-900' : 'text-slate-400'}`} />
                <span className={`text-[11.5px] leading-[1.3] whitespace-pre-line ${isActive ? 'font-bold' : 'font-medium'}`}>
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

export default function StaffLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div className="flex min-h-screen bg-[#EEF0F6] font-['Inter']">

      {/* ── Desktop sidebar ── */}
      <aside className="hidden lg:flex w-52 flex-shrink-0 bg-[#F4F5F8] border-r border-[#E2E4EA] flex-col">
        <SidebarContent onClose={null} />
      </aside>

      {/* ── Mobile drawer overlay ── */}
      {drawerOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      {/* ── Mobile drawer panel ── */}
      <aside
        className={`fixed top-0 left-0 h-full w-52 bg-[#F4F5F8] border-r border-[#E2E4EA] z-50 flex flex-col transform transition-transform duration-300 ease-in-out lg:hidden ${
          drawerOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <SidebarContent onClose={() => setDrawerOpen(false)} />
      </aside>

      {/* ── Main area ── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Topbar */}
        <header className="h-14 bg-white border-b border-[#E2E4EA] flex items-center justify-between px-4 md:px-8 flex-shrink-0">
          <div className="flex items-center gap-3">
            {/* Hamburger — mobile only */}
            <button
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition"
              onClick={() => setDrawerOpen(true)}
            >
              <Menu size={20} className="text-slate-600" />
            </button>
            <span className="text-slate-900 text-xl font-semibold font-['Inter']">
              {getGreeting()}, {user?.first_name ?? 'Staff'}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition">
              <Bell size={18} className="text-slate-600" />
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition">
              <HelpCircle size={18} className="text-slate-600" />
            </button>
            <div className="relative ml-1">
              <button
                onClick={() => setShowUserMenu(v => !v)}
                className="flex items-center gap-1.5 rounded-full hover:bg-gray-100 transition p-1"
              >
                <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center text-white text-xs font-bold select-none">
                  {user?.first_name?.[0]}{user?.last_name?.[0]}
                </div>
              </button>
              {showUserMenu && (
                <div className="absolute right-0 top-10 w-44 bg-white rounded-lg shadow-lg border border-gray-100 py-1 z-50">
                  <div className="px-3 py-2 border-b border-gray-100">
                    <div className="text-sm font-semibold text-slate-800">{user?.full_name}</div>
                    <div className="text-xs text-zinc-400 capitalize">{user?.role}</div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-3 py-2 text-sm text-red-500 hover:bg-red-50 transition flex items-center gap-2"
                  >
                    <LogOut size={13} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="px-4 md:px-8 py-3 border-t border-[#E2E4EA] flex justify-between items-center bg-white flex-shrink-0">
          <span className="text-zinc-400 text-[10px] uppercase tracking-wide">
            © 2026 FSKTM Postgraduate Office
          </span>
          <div className="hidden md:flex gap-5">
            {['Privacy Policy', 'System Manual', 'Support Desk'].map(item => (
              <span key={item} className="text-zinc-400 text-[10px] font-bold uppercase tracking-wide cursor-pointer hover:text-zinc-600 transition">
                {item}
              </span>
            ))}
          </div>
        </footer>
      </div>
    </div>
  )
}
