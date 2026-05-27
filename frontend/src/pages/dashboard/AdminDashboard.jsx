import React from 'react'
import { useAuth } from '../../context/AuthContext'
import { Users, FolderOpen, Megaphone, FileText, MessageCircle, ShieldCheck } from 'lucide-react'

const MODULES = [
  { icon: <Users size={20} className="text-blue-500" />, label: 'User Management', desc: 'Create and manage staff, lecturer, and student accounts.', path: '/admin/users', ready: true },
  { icon: <Users size={20} className="text-indigo-500" />, label: 'Student Registry', desc: 'View and manage postgraduate student records.', path: '/admin/students', ready: true },
  { icon: <FolderOpen size={20} className="text-amber-500" />, label: 'File Management', desc: 'Central document repository with role-based access.', path: '/admin/files', ready: false },
  { icon: <FileText size={20} className="text-emerald-500" />, label: 'Letter Generation', desc: 'Manage letter templates and generate official letters.', path: '/admin/letters', ready: false },
  { icon: <Megaphone size={20} className="text-rose-500" />, label: 'Announcements', desc: 'Publish announcements to students, staff, and lecturers.', path: '/admin/announcements', ready: false },
  { icon: <MessageCircle size={20} className="text-cyan-500" />, label: 'FAQ Management', desc: 'Manage the student FAQ chatbot knowledge base.', path: '/admin/faq', ready: false },
]

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good Morning'
  if (h < 18) return 'Good Afternoon'
  return 'Good Evening'
}

export default function AdminDashboard() {
  const { user } = useAuth()

  return (
    <div className="p-8 font-['Inter']">
      <div className="mb-8">
        <p className="text-sm text-zinc-400 font-medium uppercase tracking-wide mb-1">{getGreeting()}</p>
        <h1 className="text-3xl font-bold text-slate-950 font-['Manrope']">{user?.full_name ?? 'Admin'}</h1>
        <p className="text-sm text-zinc-500 mt-1">System Administrator — FSKTM Postgraduate Office</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {MODULES.map(({ icon, label, desc, ready }) => (
          <div key={label} className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 hover:shadow-md transition">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2.5 bg-gray-50 rounded-lg">{icon}</div>
              {!ready && (
                <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 bg-gray-100 text-zinc-400 rounded-full">
                  Coming Soon
                </span>
              )}
              {ready && (
                <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-full">
                  Ready
                </span>
              )}
            </div>
            <div className="text-sm font-semibold text-slate-800 mb-1">{label}</div>
            <div className="text-xs text-zinc-400 leading-relaxed">{desc}</div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center gap-2 p-4 bg-blue-50 border border-blue-100 rounded-xl">
        <ShieldCheck size={16} className="text-blue-500 flex-shrink-0" />
        <p className="text-xs text-blue-700">You are logged in as <strong>System Administrator</strong>. Full access to all system modules is granted.</p>
      </div>
    </div>
  )
}
