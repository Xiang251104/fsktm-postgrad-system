import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  UserX, FileWarning, Users, CheckCircle2,
  Calendar, ChevronRight, ArrowUpRight, Clock,
  AlertTriangle, CircleDot, Plus,
} from 'lucide-react'

const TIMELINE_VIEWS = ['MONTH', 'QUARTER', 'YEAR']

const TIMELINE_ROWS = [
  {
    label: 'Supervisor Appointment',
    icon: <UserX size={13} className="text-slate-400" />,
    bars: [{ label: 'SUPERVISOR REQUEST PERIOD', color: 'bg-blue-200 text-blue-700', width: '38%', left: '0%' }],
  },
  {
    label: 'Panel Appointment',
    icon: <Users size={13} className="text-slate-400" />,
    bars: [{ label: 'PANEL RECOMMENDATION PERIOD', color: 'bg-sky-700 text-white', width: '42%', left: '30%' }],
  },
  {
    label: 'Marks & Evaluation',
    icon: <FileWarning size={13} className="text-slate-400" />,
    bars: [
      { label: 'MARK ENTRY', color: 'bg-slate-200 text-slate-600', width: '22%', left: '55%' },
      { label: 'EVALUATION DI...', color: 'bg-orange-100 text-orange-700 border border-orange-300', width: '18%', left: '79%' },
    ],
  },
  {
    label: 'Document Submission',
    icon: <FileWarning size={13} className="text-slate-400" />,
    bars: [{ label: 'PROPOSAL/FU...', color: 'bg-amber-100 text-amber-700', width: '20%', left: '0%' }],
  },
  {
    label: 'Announcements / Release',
    icon: <CircleDot size={13} className="text-slate-400" />,
    bars: [{ label: 'SCHEDULED RELEASE', color: 'bg-slate-100 text-slate-600 border border-slate-200', width: '28%', left: '45%' }],
  },
]

const STAT_CARDS = [
  {
    label: 'Students Without Supervisor',
    value: '—',
    badge: { text: 'CRITICAL', color: 'bg-red-100 text-red-600' },
    note: 'No approved supervisor record.',
    icon: <UserX size={22} className="text-red-400" />,
    link: '/staff/supervisor',
  },
  {
    label: 'Supervisor Records',
    value: '—',
    note: 'Pending or incomplete records.',
    icon: <FileWarning size={22} className="text-blue-400" />,
    link: '/staff/supervisor',
  },
  {
    label: 'Panel Records',
    value: '—',
    note: 'Panel appointment gaps detected.',
    icon: <Users size={22} className="text-indigo-400" />,
    link: '/staff/panel',
  },
  {
    label: 'Mark Entry Setup',
    value: 'Active',
    note: 'Rubric and entry period configured.',
    icon: <CheckCircle2 size={22} className="text-emerald-400" />,
    link: '/staff/marks',
  },
]

const ATTENTION_ROWS = [
  { label: 'Students without approved supervisor', count: '—', unit: 'records', link: '/staff/supervisor' },
  { label: 'Approved supervisor but no panel assigned', count: '—', unit: 'records', link: '/staff/panel' },
  { label: 'Lecturers near supervisor workload limit', count: '—', unit: 'lecturers', link: '/staff/supervisor' },
  { label: 'Lecturers near panel workload limit', count: '—', unit: 'lecturers', link: '/staff/panel' },
  { label: 'Mark entry tasks not generated', count: '—', unit: 'semester', link: '/staff/marks' },
]

const MONITORING_TASKS = [
  { label: 'Upload semester timeline', status: 'due', statusText: 'Due in 2 days', icon: <Calendar size={14} className="text-blue-500" /> },
  { label: 'Configure mark entry period', status: 'done', statusText: 'Completed', icon: <CheckCircle2 size={14} className="text-emerald-500" /> },
  { label: 'Define rubric components', status: 'ongoing', statusText: 'Ongoing', icon: <Clock size={14} className="text-amber-500" /> },
  { label: 'Generate evaluation tasks', status: 'scheduled', statusText: 'Scheduled', icon: <Calendar size={14} className="text-slate-400" /> },
  { label: 'Monitor mark submission status', status: 'active', statusText: 'Active', icon: <CircleDot size={14} className="text-blue-500" /> },
]

const MONTHS = ['OCTOBER', 'NOVEMBER', 'DECEMBER']

export default function StaffDashboard() {
  const navigate = useNavigate()
  const [timelineView, setTimelineView] = useState('QUARTER')

  return (
    <div className="p-8 space-y-6 font-['Inter']">

      {/* Page heading */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-slate-950 font-['Manrope']">Administration Dashboard</h1>
          <p className="text-sm text-zinc-500 mt-1">Overview of all postgraduate office activities and pending tasks.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2 bg-white border border-gray-200 rounded text-sm font-semibold text-slate-800 hover:bg-gray-50 transition shadow-sm">
            Export Report
          </button>
          <button
            onClick={() => navigate('/staff/students/new')}
            className="flex items-center gap-2 px-5 py-2 bg-gray-950 text-white text-sm font-semibold rounded hover:bg-gray-800 transition shadow-sm"
          >
            <Plus size={14} /> New Entry
          </button>
        </div>
      </div>

      {/* Semester Timeline */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div>
            <div className="text-xs text-zinc-400 font-medium uppercase tracking-wide">Semester Timeline</div>
            <div className="text-sm font-semibold text-slate-800 mt-0.5">Sem 1 2025/2026</div>
            <div className="text-xs text-zinc-400">Active · Updated 20 Nov 2025</div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex bg-gray-100 rounded p-0.5 gap-0.5">
              {TIMELINE_VIEWS.map(v => (
                <button
                  key={v}
                  onClick={() => setTimelineView(v)}
                  className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide rounded transition ${
                    timelineView === v ? 'bg-slate-950 text-white' : 'text-slate-600 hover:bg-gray-200'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-1.5 px-4 py-1.5 bg-gray-950 text-white text-xs font-semibold rounded hover:bg-gray-800 transition">
              <Calendar size={12} /> Manage Timeline
            </button>
          </div>
        </div>

        <div className="px-6 py-4 overflow-x-auto">
          {/* Month headers */}
          <div className="grid grid-cols-3 mb-3 min-w-[600px]">
            {MONTHS.map(m => (
              <div key={m} className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">{m}</div>
            ))}
          </div>

          {/* Timeline rows */}
          <div className="space-y-4 min-w-[600px]">
            {TIMELINE_ROWS.map(({ label, icon, bars }) => (
              <div key={label}>
                <div className="flex items-center gap-2 mb-1.5">
                  {icon}
                  <span className="text-sm font-semibold text-slate-800">{label}</span>
                </div>
                <div className="relative h-7 w-full">
                  {bars.map(({ label: bl, color, width, left }) => (
                    <div
                      key={bl}
                      className={`absolute h-6 top-0.5 rounded-full flex items-center px-3 text-[10px] font-bold ${color}`}
                      style={{ width, left }}
                    >
                      {bl}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center gap-5 mt-4 pt-3 border-t border-gray-100">
            {[
              { dot: 'bg-gray-400', label: 'COMPLETED' },
              { dot: 'bg-blue-500', label: 'ACTIVE' },
              { dot: 'bg-gray-200 border border-gray-300', label: 'UPCOMING' },
              { dot: 'bg-red-400', label: 'DEADLINE' },
            ].map(({ dot, label }) => (
              <div key={label} className="flex items-center gap-1.5">
                <div className={`w-2 h-2 rounded-full ${dot}`} />
                <span className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wide">{label}</span>
              </div>
            ))}
            <button className="ml-auto text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1">
              View Full Timeline <ChevronRight size={12} />
            </button>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-4 gap-4">
        {STAT_CARDS.map(({ label, value, badge, note, icon, link }) => (
          <button
            key={label}
            onClick={() => navigate(link)}
            className="bg-white rounded-lg border border-gray-200 shadow-sm p-5 text-left hover:shadow-md transition group"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="p-2 bg-gray-50 rounded-lg">{icon}</div>
              {badge && (
                <span className={`text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full ${badge.color}`}>
                  {badge.text}
                </span>
              )}
            </div>
            <div className="text-2xl font-bold text-slate-950 mb-1">{value}</div>
            <div className="text-xs font-semibold text-slate-600 mb-1">{label}</div>
            <div className="text-xs text-zinc-400">{note}</div>
            <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-blue-600 opacity-0 group-hover:opacity-100 transition">
              View <ArrowUpRight size={11} />
            </div>
          </button>
        ))}
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-3 gap-6">

        {/* Records Needing Attention — spans 2 cols */}
        <div className="col-span-2 bg-white rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 px-6 py-4 border-b border-gray-100">
            <AlertTriangle size={15} className="text-red-500" />
            <span className="text-sm font-bold text-slate-800 uppercase tracking-wide">Records Needing Attention</span>
          </div>
          <div className="px-6 py-2">
            <p className="text-xs text-zinc-400 py-2">Records that may require office review or follow-up.</p>
            <table className="w-full">
              <thead>
                <tr className="text-[10px] font-bold text-zinc-400 uppercase tracking-wide border-b border-gray-100">
                  <th className="text-left pb-2 font-semibold">Record Type</th>
                  <th className="text-left pb-2 font-semibold">Impact Count</th>
                  <th className="text-left pb-2 font-semibold">Status</th>
                  <th className="text-left pb-2 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {ATTENTION_ROWS.map(({ label, count, unit, link }) => (
                  <tr key={label} className="border-b border-gray-50 hover:bg-gray-50 transition">
                    <td className="py-3 text-sm text-slate-700">{label}</td>
                    <td className="py-3 text-sm text-slate-500">{count} {unit}</td>
                    <td className="py-3">
                      <span className="text-[10px] font-bold uppercase tracking-wide text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                        OPEN
                      </span>
                    </td>
                    <td className="py-3">
                      <button
                        onClick={() => navigate(link)}
                        className="text-sm font-semibold text-blue-600 hover:underline"
                      >
                        Open
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Office Monitoring Tasks */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
          <div className="px-5 py-4 border-b border-gray-100">
            <span className="text-sm font-bold text-slate-800">Office Monitoring Tasks</span>
          </div>
          <div className="px-5 py-3 space-y-4">
            {MONITORING_TASKS.map(({ label, statusText, icon }) => (
              <div key={label} className="flex items-start gap-3">
                <div className="mt-0.5 flex-shrink-0">{icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-slate-700 leading-tight">{label}</div>
                  <div className="text-xs text-zinc-400 mt-0.5">{statusText}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
