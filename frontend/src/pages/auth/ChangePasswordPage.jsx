import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import api from '../../api/axios'

const ROLE_HOME = {
  admin: '/admin/dashboard',
  staff: '/staff/dashboard',
  coordinator: '/coordinator/dashboard',
  lecturer: '/lecturer/dashboard',
  student: '/student/dashboard',
}

export default function ChangePasswordPage() {
  const { user, fetchMe } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ current_password: '', new_password: '', confirm_password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await api.post('/auth/change-password/', form)
      await fetchMe()
      navigate(ROLE_HOME[user?.role] ?? '/login')
    } catch (err) {
      const data = err.response?.data
      setError(data?.non_field_errors?.[0] ?? data?.current_password?.[0] ?? 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#F9F9FF', fontFamily: 'Inter, sans-serif' }}>
      <div style={{ width: 400, padding: 40, background: 'white', borderRadius: 16, boxShadow: '0 10px 30px rgba(0,0,0,0.07)' }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#121C2C', marginBottom: 8 }}>Set New Password</h1>
        <p style={{ fontSize: 13, color: '#45464D', marginBottom: 28 }}>Your account requires a password change before you can continue.</p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[
            { name: 'current_password', label: 'Current Password' },
            { name: 'new_password', label: 'New Password' },
            { name: 'confirm_password', label: 'Confirm New Password' },
          ].map(({ name, label }) => (
            <div key={name} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#121C2C', textTransform: 'uppercase', letterSpacing: 0.8 }}>{label}</label>
              <input
                type="password"
                value={form[name]}
                onChange={(e) => setForm({ ...form, [name]: e.target.value })}
                required
                style={{ padding: '12px 14px', borderRadius: 8, border: '1px solid #C5C6CE', background: '#F9F9FF', fontSize: 14, outline: 'none' }}
              />
            </div>
          ))}

          {error && <p style={{ color: '#DC2626', fontSize: 13 }}>{error}</p>}

          <button
            type="submit"
            disabled={loading}
            style={{ padding: '13px 0', background: '#04122E', color: 'white', border: 'none', borderRadius: 8, fontSize: 12, fontWeight: 600, letterSpacing: 0.8, textTransform: 'uppercase', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1 }}
          >
            {loading ? 'Saving...' : 'SAVE PASSWORD'}
          </button>
        </form>
      </div>
    </div>
  )
}
