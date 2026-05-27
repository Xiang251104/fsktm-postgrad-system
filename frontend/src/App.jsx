import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './router/ProtectedRoute'

import LoginPage from './pages/auth/LoginPage'
import ChangePasswordPage from './pages/auth/ChangePasswordPage'
import UnauthorizedPage from './pages/auth/UnauthorizedPage'

import DashboardLayout from './layouts/DashboardLayout'
import StaffLayout from './layouts/StaffLayout'

import AdminDashboard from './pages/dashboard/AdminDashboard'
import StaffDashboard from './pages/dashboard/StaffDashboard'
import CoordinatorDashboard from './pages/dashboard/CoordinatorDashboard'
import LecturerDashboard from './pages/dashboard/LecturerDashboard'
import StudentDashboard from './pages/dashboard/StudentDashboard'

// Placeholder for Subtitle 1 routes owned by teammate — swapped in when teammate delivers
function ComingSoon() {
  return (
    <div className="flex items-center justify-center h-full min-h-[60vh] font-['Inter']">
      <div className="text-center">
        <div className="text-4xl mb-3">🚧</div>
        <div className="text-lg font-bold text-slate-800">Module Under Development</div>
        <div className="text-sm text-zinc-400 mt-1">This section is being built by another team member.</div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/change-password" element={<ChangePasswordPage />} />
        <Route path="/unauthorized" element={<UnauthorizedPage />} />

        {/* Admin */}
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route element={<DashboardLayout />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/students" element={<ComingSoon />} />
            <Route path="/admin/files" element={<ComingSoon />} />
            <Route path="/admin/letters" element={<ComingSoon />} />
            <Route path="/admin/announcements" element={<ComingSoon />} />
            <Route path="/admin/faq" element={<ComingSoon />} />
            <Route path="/admin/users" element={<ComingSoon />} />
          </Route>
        </Route>

        {/* Office Staff */}
        <Route element={<ProtectedRoute allowedRoles={['staff']} />}>
          <Route element={<StaffLayout />}>
            <Route path="/staff/dashboard" element={<StaffDashboard />} />
            {/* User's scope */}
            <Route path="/staff/students" element={<ComingSoon />} />
            <Route path="/staff/students/new" element={<ComingSoon />} />
            <Route path="/staff/files" element={<ComingSoon />} />
            <Route path="/staff/files/upload" element={<ComingSoon />} />
            <Route path="/staff/letters" element={<ComingSoon />} />
            <Route path="/staff/announcements" element={<ComingSoon />} />
            <Route path="/staff/faq" element={<ComingSoon />} />
            <Route path="/staff/accounts" element={<ComingSoon />} />
            <Route path="/staff/accounts/new" element={<ComingSoon />} />
            <Route path="/staff/settings" element={<ComingSoon />} />
            {/* Subtitle 1 — teammate's scope */}
            <Route path="/staff/supervisor" element={<ComingSoon />} />
            <Route path="/staff/supervisor/*" element={<ComingSoon />} />
            <Route path="/staff/panel" element={<ComingSoon />} />
            <Route path="/staff/panel/*" element={<ComingSoon />} />
            <Route path="/staff/marks" element={<ComingSoon />} />
            <Route path="/staff/marks/*" element={<ComingSoon />} />
          </Route>
        </Route>

        {/* Programme Coordinator */}
        <Route element={<ProtectedRoute allowedRoles={['coordinator']} />}>
          <Route element={<DashboardLayout />}>
            <Route path="/coordinator/dashboard" element={<CoordinatorDashboard />} />
            <Route path="/coordinator/supervisor-approvals" element={<ComingSoon />} />
            <Route path="/coordinator/panel-approvals" element={<ComingSoon />} />
            <Route path="/coordinator/marks" element={<ComingSoon />} />
            <Route path="/coordinator/announcements" element={<ComingSoon />} />
          </Route>
        </Route>

        {/* Lecturer */}
        <Route element={<ProtectedRoute allowedRoles={['lecturer']} />}>
          <Route element={<DashboardLayout />}>
            <Route path="/lecturer/dashboard" element={<LecturerDashboard />} />
            <Route path="/lecturer/students" element={<ComingSoon />} />
            <Route path="/lecturer/supervisor-requests" element={<ComingSoon />} />
            <Route path="/lecturer/panel" element={<ComingSoon />} />
            <Route path="/lecturer/marks" element={<ComingSoon />} />
            <Route path="/lecturer/letters" element={<ComingSoon />} />
            <Route path="/lecturer/announcements" element={<ComingSoon />} />
          </Route>
        </Route>

        {/* Student */}
        <Route element={<ProtectedRoute allowedRoles={['student']} />}>
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/student/supervisor" element={<StudentDashboard />} />
          <Route path="/student/panel" element={<StudentDashboard />} />
          <Route path="/student/files" element={<StudentDashboard />} />
          <Route path="/student/letters" element={<StudentDashboard />} />
          <Route path="/student/faq" element={<StudentDashboard />} />
          <Route path="/student/announcements" element={<StudentDashboard />} />
        </Route>

        {/* Default */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </AuthProvider>
  )
}
