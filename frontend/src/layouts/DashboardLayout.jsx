import React, { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  LayoutDashboard, Users, FolderOpen, FileText, Megaphone,
  MessageCircle, UserCheck, ClipboardList, BarChart2,
  GraduationCap, Bell, HelpCircle, LogOut, Menu, X,
} from 'lucide-react'

const NAV_ITEMS = {
  admin: [
    { label: 'Dashboard',         path: '/admin/dashboard',     icon: LayoutDashboard },
    { label: 'Student Registry',  path: '/admin/students',      icon: Users },
    { label: 'Announcements',     path: '/admin/announcements', icon: Megaphone },
    { label: 'Letter Templates',  path: '/admin/letters',       icon: FileText },
    { label: 'Semester Timeline', path: '/admin/timeline',      icon: LayoutDashboard },
    { label: 'FAQ Management',    path: '/admin/faq',           icon: MessageCircle },
    { label: 'User Management',   path: '/admin/users',         icon: Users },
  ],
  coordinator: [
    { label: 'Dashboard',             path: '/coordinator/dashboard',            icon: LayoutDashboard },
    { label: 'Supervisor Approvals',  path: '/coordinator/supervisor-approvals', icon: UserCheck },
    { label: 'Panel Approvals',       path: '/coordinator/panel-approvals',      icon: Users },
    { label: 'Marks Overview',        path: '/coordinator/marks',                icon: BarChart2 },
    { label: 'Announcements',         path: '/coordinator/announcements',        icon: Megaphone },
  ],
  lecturer: [
    { label: 'Dashboard',            path: '/lecturer/dashboard',           icon: LayoutDashboard },
    { label: 'My Students',          path: '/lecturer/students',            icon: Users },
    { label: 'Supervisor Requests',  path: '/lecturer/supervisor-requests', icon: UserCheck },
    { label: 'Panel Appointments',   path: '/lecturer/panel',               icon: Users },
    { label: 'Marks Entry',          path: '/lecturer/marks',               icon: ClipboardList },
    { label: 'Letters',              path: '/lecturer/letters',             icon: FileText },
    { label: 'Announcements',        path: '/lecturer/announcements',       icon: Megaphone },
  ],
}

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good Morning'
  if (h < 18) return 'Good Afternoon'
  return 'Good Evening'
}

function SidebarContent({ navItems, onClose }) {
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
        {onClose && (
          <button onClick={onClose} className="lg:hidden p-1 rounded hover:bg-[#E8EAF0] transition">
            <X size={16} className="text-slate-500" />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-2 overflow-y-auto">
        {navItems.map(({ label, path, icon: Icon }) => (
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
                <span className={`text-[11.5px] leading-[1.3] ${isActive ? 'font-bold' : 'font-medium'}`}>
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

export default function DashboardLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const navItems = NAV_ITEMS[user?.role] ?? []

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div className="flex min-h-screen bg-[#EEF0F6] font-['Inter']">

      {/* ── Desktop sidebar ── */}
      <aside className="hidden lg:flex w-52 flex-shrink-0 bg-[#F4F5F8] border-r border-[#E2E4EA] flex-col">
        <SidebarContent navItems={navItems} onClose={null} />
      </aside>

      {/* ── Mobile overlay ── */}
      {drawerOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      {/* ── Mobile drawer ── */}
      <aside
        className={`fixed top-0 left-0 h-full w-52 bg-[#F4F5F8] border-r border-[#E2E4EA] z-50 flex flex-col transform transition-transform duration-300 ease-in-out lg:hidden ${
          drawerOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <SidebarContent navItems={navItems} onClose={() => setDrawerOpen(false)} />
      </aside>

      {/* ── Main area ── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Topbar */}
        <header className="h-14 bg-white border-b border-[#E2E4EA] flex items-center justify-between px-4 md:px-8 flex-shrink-0">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition"
              onClick={() => setDrawerOpen(true)}
            >
              <Menu size={20} className="text-slate-600" />
            </button>
            <span className="text-slate-900 text-xl font-semibold">
              {getGreeting()}, {user?.first_name ?? user?.role}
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
