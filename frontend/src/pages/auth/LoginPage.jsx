import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import api from '../../api/axios'
import {
  Lock, User, Eye, EyeOff, ShieldCheck, FileText, MessageCircle,
  ArrowRight, X, Mail, CheckCircle, Calendar, Shield,
} from 'lucide-react'

const ROLE_HOME = {
  admin: '/admin/dashboard',
  staff: '/staff/dashboard',
  coordinator: '/coordinator/dashboard',
  lecturer: '/lecturer/dashboard',
  student: '/student/dashboard',
}

const FEATURES = [
  {
    icon: <ShieldCheck size={20} className="text-blue-300" />,
    title: 'SECURE ROLE-BASED ACCESS',
    desc: 'Strict data integrity with isolated permissions for staff, faculty, and students.',
  },
  {
    icon: <FileText size={20} className="text-blue-300" />,
    title: 'AUTOMATED LETTER GEN',
    desc: 'Instantly generate official verification and enrollment documents.',
  },
  {
    icon: <MessageCircle size={20} className="text-blue-300" />,
    title: 'FAQ STUDENT SUPPORT',
    desc: 'Centralized institutional knowledge base and procedural guidance.',
  },
]

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [credentials, setCredentials] = useState({ username: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const [showResetModal, setShowResetModal] = useState(false)
  const [resetIdentifier, setResetIdentifier] = useState('')
  const [resetSent, setResetSent] = useState(false)
  const [resetError, setResetError] = useState('')
  const [resetLoading, setResetLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const user = await login(credentials.username, credentials.password)
      navigate(user.must_change_password ? '/change-password' : (ROLE_HOME[user.role] ?? '/login'))
    } catch (err) {
      setError(err.response?.data?.detail ?? 'Invalid credentials. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleResetRequest = async (e) => {
    e.preventDefault()
    setResetError('')
    setResetLoading(true)
    try {
      await api.post('/auth/password-reset/', { username: resetIdentifier })
      setResetSent(true)
    } catch (err) {
      setResetError(err.response?.data?.username?.[0] ?? 'Something went wrong.')
    } finally {
      setResetLoading(false)
    }
  }

  const closeModal = () => {
    setShowResetModal(false)
    setResetSent(false)
    setResetIdentifier('')
    setResetError('')
  }

  return (
    <div className="min-h-screen flex font-['Inter']">

      {/* ── Left branding panel ── */}
      <div className="w-[55%] min-h-screen relative bg-[#04122E] overflow-hidden flex flex-col justify-between p-12">
        {/* gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#04122E] via-[#1A2744] to-[#04122E]/80 pointer-events-none" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 bg-white/10 rounded-lg border border-white/20 backdrop-blur-sm flex items-center justify-center">
            <Lock size={16} className="text-white" />
          </div>
          <div>
            <div className="text-white text-xl font-semibold leading-5">FSKTM</div>
            <div className="text-blue-300 text-[10px] uppercase tracking-widest mt-0.5">Postgraduate Office</div>
          </div>
        </div>

        {/* Hero */}
        <div className="relative z-10 flex-1 flex flex-col justify-center py-12">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-px bg-blue-300/60" />
            <span className="text-blue-300 text-xs font-semibold uppercase tracking-widest">Welcome to</span>
          </div>
          <h1 className="text-white text-4xl font-bold leading-tight mb-5 max-w-md">
            Postgraduate Management System
          </h1>
          <p className="text-blue-200/80 text-base leading-relaxed max-w-md">
            A centralized, secure platform engineered for academic administrators and students.
            Manage records, automate document workflows, and access institutional resources efficiently.
          </p>
        </div>

        {/* Feature list */}
        <div className="relative z-10 border-t border-white/10 pt-8 space-y-6">
          {FEATURES.map(({ icon, title, desc }) => (
            <div key={title} className="flex gap-4">
              <div className="w-10 h-10 bg-white/5 rounded-lg border border-white/10 flex items-center justify-center flex-shrink-0">
                {icon}
              </div>
              <div>
                <div className="text-white text-xs font-semibold uppercase tracking-wide mb-1">{title}</div>
                <div className="text-blue-200/70 text-sm leading-snug">{desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="relative z-10 flex justify-between items-center pt-8 mt-4 border-t border-white/10">
          <span className="text-blue-300/60 text-xs">© 2025 FSKTM Postgraduate Office. All rights reserved.</span>
          <div className="flex gap-4">
            <span className="text-blue-300/60 text-xs cursor-pointer hover:text-blue-300 transition-colors">Privacy</span>
            <span className="text-blue-300/60 text-xs cursor-pointer hover:text-blue-300 transition-colors">Terms</span>
          </div>
        </div>
      </div>

      {/* ── Right login panel ── */}
      <div className="flex-1 bg-[#F9F9FF] flex items-center justify-center p-12">
        <div className="w-full max-w-[420px] bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-neutral-200/50 p-8 flex flex-col gap-8">

          {/* Card header */}
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="w-14 h-14 bg-[#1A2744] rounded-xl flex items-center justify-center shadow-sm">
              <Lock size={22} className="text-white" />
            </div>
            <div>
              <h2 className="text-[#121C2C] text-2xl font-semibold">Sign In</h2>
              <p className="text-[#45464D] text-sm mt-1">Authenticate to access your workspace.</p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="flex flex-col gap-4">

            {/* Email / ID */}
            <div className="flex flex-col gap-2">
              <label className="text-[#121C2C] text-[11px] font-semibold uppercase tracking-widest">
                Email or Staff / Student ID
              </label>
              <div className="relative">
                <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#75777E]" />
                <input
                  type="text"
                  value={credentials.username}
                  onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                  placeholder="e.g. WEA200192 or admin@fsktm.edu.my"
                  className="w-full pl-10 pr-4 py-3 bg-[#F9F9FF] border border-[#C5C6CE] rounded-lg text-sm text-[#121C2C] placeholder:text-[#75777E]/60 focus:outline-none focus:border-[#1A2744] focus:ring-1 focus:ring-[#1A2744]/20 transition"
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label className="text-[#121C2C] text-[11px] font-semibold uppercase tracking-widest">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowResetModal(true)}
                  className="text-[#0051D5] text-xs font-semibold hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#75777E]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={credentials.password}
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-3 bg-[#F9F9FF] border border-[#C5C6CE] rounded-lg text-sm text-[#121C2C] placeholder:text-[#75777E]/60 focus:outline-none focus:border-[#1A2744] focus:ring-1 focus:ring-[#1A2744]/20 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#75777E] hover:text-[#45464D] transition"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-[#C5C6CE] accent-[#04122E] cursor-pointer"
              />
              <span className="text-[#45464D] text-sm">Remember me on this device</span>
            </label>

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                <X size={14} className="flex-shrink-0" />
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#04122E] text-white text-xs font-semibold uppercase tracking-widest rounded-lg shadow-sm hover:bg-[#0a1f4a] active:scale-[0.98] transition disabled:opacity-60 disabled:cursor-not-allowed mt-2"
            >
              {loading ? 'Signing in...' : <>Sign In <ArrowRight size={14} /></>}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-[#C5C6CE]/60" />
            <span className="text-[#45464D]/60 text-[10px] uppercase tracking-widest font-medium">Need Help?</span>
            <div className="flex-1 h-px bg-[#C5C6CE]/60" />
          </div>

          {/* Help text */}
          <p className="text-[#45464D] text-sm text-center leading-relaxed -mt-4">
            For technical assistance, please contact the{' '}
            <span className="text-[#0051D5] font-medium cursor-pointer hover:underline">IT Helpdesk</span>
            {' '}or consult the{' '}
            <span className="text-[#0051D5] font-medium cursor-pointer hover:underline">Student Manual</span>.
          </p>

          {/* Status badges */}
          <div className="flex flex-wrap justify-center gap-2 -mt-2">
            <div className="flex items-center gap-1.5 px-3 py-1 bg-[#DEE8FF] rounded-full text-[10px] font-medium text-[#121C2C] uppercase tracking-wide">
              <span className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_6px_rgba(16,185,129,0.5)]" />
              System Online
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-[#DEE8FF] rounded-full text-[10px] font-medium text-[#45464D] uppercase tracking-wide">
              <Calendar size={10} />
              Updated Today
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-[#DEE8FF] rounded-full text-[10px] font-medium text-[#45464D] uppercase tracking-wide">
              <Shield size={10} />
              SSL Secured
            </div>
          </div>
        </div>
      </div>

      {/* ── Forgot Password modal ── */}
      {showResetModal && (
        <div className="fixed inset-0 bg-[#273141]/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="w-[380px] bg-white rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.15)] overflow-hidden">

            {/* Modal header */}
            <div className="flex justify-between items-center px-6 py-4 bg-[#1A2744] border-b border-white/10">
              <div className="flex items-center gap-3">
                <Lock size={18} className="text-white" />
                <span className="text-white text-lg font-semibold">Reset Password</span>
              </div>
              <button onClick={closeModal} className="text-blue-300 hover:text-white transition p-1 rounded-full">
                <X size={16} />
              </button>
            </div>

            {/* Modal body */}
            <div className="p-6 space-y-6">
              {resetSent ? (
                <div className="flex flex-col items-center gap-3 py-4 text-center">
                  <CheckCircle size={36} className="text-emerald-500" />
                  <p className="text-[#45464D] text-sm leading-relaxed">
                    Reset instructions have been sent to your official university email address.
                  </p>
                  <button
                    onClick={closeModal}
                    className="mt-2 px-6 py-2 bg-[#04122E] text-white text-sm font-semibold rounded-lg hover:bg-[#0a1f4a] transition"
                  >
                    Back to Sign In
                  </button>
                </div>
              ) : (
                <>
                  <p className="text-[#45464D] text-sm leading-relaxed">
                    Enter your registered email address or Student/Staff ID. We will send password reset instructions to your official university email.
                  </p>
                  <form onSubmit={handleResetRequest} className="space-y-4">
                    <div className="flex flex-col gap-2">
                      <label className="text-[#121C2C] text-[11px] font-semibold uppercase tracking-widest">Email or ID</label>
                      <div className="relative">
                        <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#75777E]" />
                        <input
                          type="text"
                          value={resetIdentifier}
                          onChange={(e) => setResetIdentifier(e.target.value)}
                          placeholder="Enter details..."
                          className="w-full pl-10 pr-4 py-3 bg-[#F9F9FF] border border-[#C5C6CE] rounded-lg text-sm text-[#121C2C] placeholder:text-[#75777E]/60 focus:outline-none focus:border-[#1A2744] transition"
                        />
                      </div>
                    </div>
                    {resetError && (
                      <p className="text-red-600 text-xs">{resetError}</p>
                    )}
                    <button
                      type="submit"
                      disabled={resetLoading}
                      className="w-full py-3 bg-[#0051D5] text-white text-xs font-semibold uppercase tracking-widest rounded-lg hover:bg-[#0040aa] transition disabled:opacity-60"
                    >
                      {resetLoading ? 'Sending...' : 'Send Reset Link'}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
