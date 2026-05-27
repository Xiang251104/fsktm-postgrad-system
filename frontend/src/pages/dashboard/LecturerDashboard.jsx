import React from 'react'
import { useAuth } from '../../context/AuthContext'
import { UserCheck, Users, ClipboardList, Megaphone, FileText } from 'lucide-react'

const MODULES = [
  { icon: <Users size={20} className="text-blue-500" />, label: 'My Students', desc: 'View students assigned to you as supervisor or panel member.' },
  { icon: <UserCheck size={20} className="text-indigo-500" />, label: 'Supervisor Requests', desc: 'Review and respond to incoming supervisor appointment requests.' },
  { icon: <Users size={20} className="text-purple-500" />, label: 'Panel Appointments', desc: 'Manage your panel assignments and evaluation tasks.' },
  { icon: <ClipboardList size={20} className="text-emerald-500" />, label: 'Marks Entry', desc: 'Enter and submit evaluation marks for assigned students.' },
  { icon: <FileText size={20} className="text-amber-500" />, label: 'Letters', desc: 'View official letters and confirmation documents.' },
  { icon: <Megaphone size={20} className="text-rose-500" />, label: 'Announcements', desc: 'View announcements targeted to lecturers.' },
]

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good Morning'
  if (h < 18) return 'Good Afternoon'
  return 'Good Evening'
}

export default function LecturerDashboard() {
  const { user } = useAuth()

  return (
    <div className="p-8 font-['Inter']">
      <div className="mb-8">
        <p className="text-sm text-zinc-400 font-medium uppercase tracking-wide mb-1">{getGreeting()}</p>
        <h1 className="text-3xl font-bold text-slate-950 font-['Manrope']">{user?.full_name ?? 'Lecturer'}</h1>
        <p className="text-sm text-zinc-500 mt-1">Lecturer — FSKTM Postgraduate</p>
      </div>

      <div className="mb-4">
        <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wide mb-3">Your Modules</p>
        <div className="grid grid-cols-3 gap-4">
          {MODULES.map(({ icon, label, desc }) => (
            <div key={label} className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 hover:shadow-md transition">
              <div className="p-2.5 bg-gray-50 rounded-lg w-fit mb-3">{icon}</div>
              <div className="flex items-center justify-between mb-1">
                <div className="text-sm font-semibold text-slate-800">{label}</div>
                <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 bg-gray-100 text-zinc-400 rounded-full">Soon</span>
              </div>
              <div className="text-xs text-zinc-400 leading-relaxed">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
