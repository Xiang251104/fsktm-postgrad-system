import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const NAV_ITEMS = [
  { label: 'Dashboard Overview', path: '/student/dashboard' },
  { label: 'FAQ Chatbot', path: '/student/faq' },
  { label: 'Supervisor\nAppointments', path: '/student/supervisor' },
  { label: 'Panel Appointments', path: '/student/panel' },
  { label: 'File Submission', path: '/student/files' },
  { label: 'Letter Generation', path: '/student/letters' },
  { label: 'Settings', path: '/student/settings' },
]

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good Morning'
  if (hour < 18) return 'Good Afternoon'
  return 'Good Evening'
}

export default function StudentDashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div className="w-[1320px] h-[1266px] pl-64 relative bg-gray-50 inline-flex flex-col justify-start items-start">

      {/* Top navbar */}
      <div className="w-[1079px] h-14 bg-white flex flex-col justify-start items-start">
        <div className="w-full max-w-[1200px] px-12 py-4 inline-flex justify-between items-center">
          <div className="inline-flex flex-col justify-start items-start">
            <div className="justify-center text-slate-900 text-2xl font-medium font-['Inter'] leading-8">
              {getGreeting()}, {user?.first_name ?? 'Student'}
            </div>
          </div>
          <div className="flex justify-start items-center gap-4">
            {/* Notification bell placeholder */}
            <div className="p-2 rounded-full inline-flex flex-col justify-center items-center">
              <div className="w-4 h-5 bg-slate-900" />
            </div>
            {/* Settings placeholder */}
            <div className="p-2 rounded-full inline-flex flex-col justify-center items-center">
              <div className="size-5 bg-slate-900" />
            </div>
            {/* Avatar */}
            <button
              onClick={handleLogout}
              className="size-10 bg-blue-100 rounded-full outline outline-1 outline-offset-[-1px] outline-neutral-300 inline-flex flex-col justify-center items-start overflow-hidden"
              title="Sign out"
            >
              <div className="w-full h-full flex items-center justify-center text-slate-700 text-sm font-bold">
                {user?.first_name?.[0]}{user?.last_name?.[0]}
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="self-stretch min-h-[1024px] px-8 pt-7 pb-16 bg-gray-50 flex flex-col justify-start items-start gap-10">

        {/* Page heading */}
        <div className="self-stretch inline-flex justify-between items-end">
          <div className="inline-flex flex-col justify-start items-start gap-1">
            <div className="self-stretch h-3.5" />
            <div className="self-stretch flex flex-col justify-start items-start">
              <div className="justify-center text-slate-950 text-3xl font-bold font-['Manrope'] leading-9">Student Dashboard</div>
            </div>
          </div>
          <div className="flex justify-start items-start gap-3">
            <div className="px-5 py-2.5 bg-white rounded-sm outline outline-1 outline-offset-[-1px] outline-neutral-300/20 inline-flex flex-col justify-center items-center cursor-pointer">
              <div className="text-center justify-center text-slate-950 text-sm font-semibold font-['Inter'] leading-5">Export Report</div>
            </div>
            <div className="px-5 pt-2.5 pb-3 bg-linear-85 from-slate-950 to-sky-950 rounded-sm flex justify-start items-center gap-2 cursor-pointer">
              <div className="inline-flex flex-col justify-start items-center">
                <div className="size-2.5 bg-white" />
              </div>
              <div className="text-center justify-center text-white text-sm font-semibold font-['Inter'] leading-5">New Entry</div>
            </div>
          </div>
        </div>

        {/* Academic Master Schedule */}
        <div className="self-stretch p-1 bg-gray-100 rounded-lg flex flex-col justify-start items-start">
          <div className="self-stretch p-8 bg-white rounded-sm shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] flex flex-col justify-start items-start gap-14">
            <div className="self-stretch inline-flex justify-between items-center">
              <div className="inline-flex flex-col justify-start items-start">
                <div className="w-60 h-7 justify-center text-slate-950 text-lg font-bold font-['Inter'] leading-7">Academic Master Schedule</div>
                <div className="w-40 h-5 justify-center text-zinc-700 text-sm font-normal font-['Inter'] leading-5">Semester I, 2024/2025</div>
              </div>
              <div className="flex justify-start items-start gap-2">
                <div className="px-4 py-2 bg-gray-100 rounded-xs inline-flex flex-col justify-center items-center cursor-pointer">
                  <div className="w-12 h-4 text-center text-slate-950 text-xs font-bold font-['Inter'] uppercase leading-4 tracking-wide">MONTH</div>
                </div>
                <div className="px-4 py-2 bg-slate-950 rounded-xs inline-flex flex-col justify-center items-center cursor-pointer">
                  <div className="w-16 h-4 text-center text-white text-xs font-bold font-['Inter'] uppercase leading-4 tracking-wide">QUARTER</div>
                </div>
                <div className="px-4 py-2 bg-gray-100 rounded-xs inline-flex flex-col justify-center items-center cursor-pointer">
                  <div className="w-9 h-4 text-center text-slate-950 text-xs font-bold font-['Inter'] uppercase leading-4 tracking-wide">YEAR</div>
                </div>
              </div>
              <div className="w-32 h-6 px-5 pt-2.5 pb-3 bg-linear-85 from-slate-950 to-sky-950 rounded-sm flex justify-start items-center gap-2 cursor-pointer">
                <div className="text-center text-white text-sm font-normal font-['Inter'] leading-5">Edit Schedule</div>
              </div>
            </div>

            {/* Timeline */}
            <div className="self-stretch flex flex-col justify-start items-start overflow-hidden">
              <div className="w-[1000px] min-w-[1000px] flex flex-col justify-start items-start gap-4">
                {/* Month headers */}
                <div className="self-stretch pb-2 border-b border-zinc-200 inline-flex flex-col justify-start items-start">
                  <div className="self-stretch inline-flex flex-col justify-start items-center">
                    <div className="w-16 h-3.5 text-center text-slate-400 text-[10px] font-bold font-['Inter'] uppercase leading-4 tracking-wide">SEPTEMBER</div>
                  </div>
                  <div className="self-stretch inline-flex flex-col justify-start items-center">
                    <div className="w-14 h-3.5 text-center text-slate-400 text-[10px] font-bold font-['Inter'] uppercase leading-4 tracking-wide">OCTOBER</div>
                  </div>
                  <div className="self-stretch inline-flex flex-col justify-start items-center">
                    <div className="w-16 h-3.5 text-center text-slate-400 text-[10px] font-bold font-['Inter'] uppercase leading-4 tracking-wide">NOVEMBER</div>
                  </div>
                </div>

                {/* Timeline rows */}
                <div className="self-stretch flex flex-col justify-start items-start gap-6">
                  {/* Appeal Windows */}
                  <div className="self-stretch inline-flex flex-col justify-start items-start">
                    <div className="self-stretch h-7 inline-flex justify-start items-center gap-3">
                      <div className="size-3.5 bg-slate-400" />
                      <div className="w-28 h-5 justify-center text-slate-950 text-sm font-semibold font-['Inter'] leading-5">Appeal Windows</div>
                    </div>
                    <div className="self-stretch h-8 pl-14 pr-[502.50px] inline-flex justify-start items-center">
                      <div className="flex-1 h-6 px-4 bg-blue-100 rounded-xl flex justify-start items-center">
                        <div className="w-24 h-3.5 justify-center text-gray-500 text-[10px] font-bold font-['Inter'] leading-4">Admission Appeals</div>
                      </div>
                    </div>
                  </div>
                  {/* Module Registration */}
                  <div className="self-stretch inline-flex flex-col justify-start items-start">
                    <div className="self-stretch h-7 inline-flex justify-start items-center gap-3">
                      <div className="w-3.5 h-3 bg-slate-400" />
                      <div className="w-32 h-5 justify-center text-slate-950 text-sm font-semibold font-['Inter'] leading-5">Module Registration</div>
                    </div>
                    <div className="self-stretch h-8 relative">
                      <div className="w-28 h-6 px-4 left-[225px] top-[4px] absolute bg-sky-950 rounded-xl inline-flex justify-start items-center">
                        <div className="w-20 h-3.5 justify-center text-white text-[10px] font-bold font-['Inter'] leading-4">Late Registration</div>
                      </div>
                      <div className="w-60 h-6 left-0 top-[4px] absolute opacity-20 bg-slate-950 rounded-xl" />
                      <div className="w-28 px-4 pt-px pb-0.5 left-0 top-[8.50px] absolute inline-flex flex-col justify-start items-start">
                        <div className="w-20 h-3 relative overflow-hidden">
                          <div className="w-20 h-3.5 left-0 top-[-1.50px] absolute justify-center text-slate-950 text-[10px] font-bold font-['Inter'] leading-4">Open Enrollment</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Thesis Submissions */}
                  <div className="self-stretch inline-flex flex-col justify-start items-start">
                    <div className="self-stretch h-7 inline-flex justify-start items-center gap-3">
                      <div className="w-3.5 h-3 bg-slate-400" />
                      <div className="w-32 h-5 justify-center text-slate-950 text-sm font-semibold font-['Inter'] leading-5">Thesis Submissions</div>
                    </div>
                    <div className="self-stretch h-8 pl-[487.50px] pr-9 inline-flex justify-start items-center">
                      <div className="flex-1 h-6 px-4 bg-rose-200 rounded-xl flex justify-start items-center">
                        <div className="w-32 h-3.5 justify-center text-orange-950 text-[10px] font-bold font-['Inter'] leading-4">Final Defense Submission</div>
                      </div>
                    </div>
                  </div>
                  {/* Board Reviews */}
                  <div className="self-stretch inline-flex flex-col justify-start items-start">
                    <div className="self-stretch h-7 inline-flex justify-start items-center gap-3">
                      <div className="size-3.5 bg-slate-400" />
                      <div className="w-24 h-5 justify-center text-slate-950 text-sm font-semibold font-['Inter'] leading-5">Board Reviews</div>
                    </div>
                    <div className="self-stretch h-8 pl-96 pr-72 inline-flex justify-start items-center">
                      <div className="flex-1 h-6 px-4 bg-gray-200 rounded-xl outline outline-1 outline-offset-[-1px] outline-neutral-300/20 flex justify-start items-center">
                        <div className="w-9 h-3.5 justify-center text-zinc-900 text-[10px] font-bold font-['Inter'] leading-4">VIVA-VOCE</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Status cards */}
        <div className="self-stretch inline-flex flex-col justify-start items-start">
          {/* SV card — in progress */}
          <div className="self-stretch min-h-80 p-8 bg-white rounded-lg shadow-[0px_20px_40px_0px_rgba(0,33,71,0.04)] inline-flex flex-col justify-between items-start">
            <div className="self-stretch inline-flex justify-between items-start">
              <div className="p-4 bg-sky-950/10 rounded-xl inline-flex flex-col justify-start items-start">
                <div className="w-8 h-7 bg-slate-950" />
              </div>
              <div className="px-4 py-1 bg-blue-100 rounded-xl inline-flex flex-col justify-start items-start">
                <div className="justify-center text-slate-900 text-xs font-bold font-['Inter'] uppercase leading-4 tracking-wider">IN PROGRESS</div>
              </div>
            </div>
            <div className="self-stretch flex flex-col justify-start items-start gap-3">
              <div className="self-stretch justify-center text-slate-950 text-2xl font-bold font-['Manrope'] leading-8">SV: Under Admin Review</div>
              <div className="self-stretch justify-center text-zinc-700 text-base font-normal font-['Inter'] leading-6">
                Your application for Supervisor nomination has<br />
                been submitted and is currently being verified<br />
                by the Faculty Admin office.
              </div>
            </div>
            <div className="self-stretch pt-6 border-t border-neutral-300/10 inline-flex justify-between items-center">
              <div className="justify-center text-zinc-700 text-xs font-medium font-['Inter'] leading-4">Last Updated: 2 days ago</div>
              <NavLink to="/student/supervisor" className="flex justify-start items-center gap-2">
                <div className="text-center text-slate-950 text-sm font-bold font-['Inter'] leading-5">View Details</div>
                <div className="size-2.5 bg-slate-950" />
              </NavLink>
            </div>
          </div>

          {/* Panel card — locked */}
          <div className="self-stretch min-h-80 p-8 opacity-70 bg-white/50 rounded-lg shadow-[0px_20px_40px_0px_rgba(0,33,71,0.04)] inline-flex flex-col justify-between items-start">
            <div className="self-stretch inline-flex justify-between items-start">
              <div className="p-4 bg-gray-200 rounded-xl inline-flex flex-col justify-start items-start">
                <div className="w-6 h-8 bg-zinc-700" />
              </div>
              <div className="px-4 py-1 bg-gray-200 rounded-xl inline-flex flex-col justify-start items-start">
                <div className="justify-center text-zinc-700 text-xs font-bold font-['Inter'] uppercase leading-4 tracking-wider">LOCKED</div>
              </div>
            </div>
            <div className="self-stretch flex flex-col justify-start items-start gap-3">
              <div className="self-stretch justify-center text-zinc-700 text-2xl font-bold font-['Manrope'] leading-8">Panel: Not Started</div>
              <div className="self-stretch justify-center text-zinc-700 text-base font-normal font-['Inter'] leading-6">
                Panel examiner appointments will be unlocked<br />
                once your supervisor nomination is confirmed<br />
                by the Senate.
              </div>
            </div>
            <div className="self-stretch pt-6 border-t border-neutral-300/10 inline-flex justify-between items-center">
              <div className="justify-center text-zinc-700 text-xs font-medium font-['Inter'] leading-4">Requirement: Pending SV Approval</div>
              <div className="text-center text-zinc-700/40 text-sm font-bold font-['Inter'] leading-5">Action Unavailable</div>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="w-64 h-[1266px] px-4 py-6 left-0 top-0 absolute bg-blue-50 border-r border-neutral-300 flex flex-col justify-start items-start">
        {/* Logo */}
        <div className="self-stretch pb-8 flex flex-col justify-start items-start">
          <div className="self-stretch px-4 inline-flex justify-start items-center gap-3">
            <div className="w-7 h-8 bg-gray-950 rounded-sm flex justify-center items-center">
              <div className="w-4 h-3.5 bg-white" />
            </div>
            <div className="inline-flex flex-col justify-start items-start gap-1">
              <div className="justify-center text-slate-900 text-lg font-black font-['Inter'] leading-6">FSKTM<br />Postgraduate</div>
              <div className="justify-center text-zinc-700 text-[10px] font-normal font-['Inter'] uppercase leading-4 tracking-wide">ADMINISTRATIVE PORTAL</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <div className="self-stretch flex-1 flex flex-col justify-start items-start gap-1 overflow-hidden">
          {NAV_ITEMS.map(({ label, path }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `self-stretch px-4 py-3 rounded-lg inline-flex justify-start items-center gap-3 ${
                  isActive
                    ? 'bg-sky-100 border-l-4 border-gray-950'
                    : ''
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className={`size-4 ${isActive ? 'bg-gray-950' : 'bg-zinc-700'}`} />
                  <div className={`text-xs font-['Inter'] leading-3 tracking-wide whitespace-pre-line ${isActive ? 'text-gray-950 font-bold' : 'text-zinc-700 font-semibold'}`}>
                    {label}
                  </div>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="self-stretch pt-10 border-t border-slate-200 inline-flex justify-between items-center px-8 pb-8">
        <div className="justify-center text-zinc-700/50 text-[10px] font-normal font-['Inter'] uppercase leading-4 tracking-wide">
          © 2026 FACULTY OF COMPUTER SCIENCE AND INFORMATION TECHNOLOGY (FSKTM)
        </div>
        <div className="flex justify-start items-start gap-6">
          {['PRIVACY POLICY', 'SYSTEM MANUAL', 'SUPPORT DESK'].map((item) => (
            <div key={item} className="justify-center text-zinc-700/50 text-[10px] font-bold font-['Inter'] uppercase leading-4 tracking-wide cursor-pointer hover:text-zinc-500 transition-colors">
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
