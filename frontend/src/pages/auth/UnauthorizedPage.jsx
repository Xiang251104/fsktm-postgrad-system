import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function UnauthorizedPage() {
  const navigate = useNavigate()
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: '#F9F9FF', fontFamily: 'Inter, sans-serif', gap: 12 }}>
      <div style={{ fontSize: 48, fontWeight: 700, color: '#1A2744' }}>403</div>
      <div style={{ fontSize: 18, fontWeight: 600, color: '#121C2C' }}>Access Denied</div>
      <p style={{ fontSize: 14, color: '#45464D' }}>You do not have permission to view this page.</p>
      <button
        onClick={() => navigate(-1)}
        style={{ marginTop: 16, padding: '10px 24px', background: '#04122E', color: 'white', border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}
      >
        Go Back
      </button>
    </div>
  )
}
