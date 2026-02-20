
import React, { useState } from 'react'
import { api } from '../api'

export default function Login({ onAuthed, setView }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      const data = await api('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      })
      localStorage.setItem('token', data.token)
      onAuthed(data.user)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card card">
        <h2>Welcome Back 🔐</h2>
        <p className="auth-subtitle">Sign in to manage your customers</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="input-group">
            <label>Email Address</label>
            <input className="input" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} type="email" required />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input className="input" placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} type="password" required />
          </div>
          {error && <div className="error-msg">{error}</div>}
          <button className="btn btn-primary" style={{ width: '100%', padding: '14px' }} disabled={loading}>
            {loading ? '⏳ Signing in...' : '🚀 Sign In'}
          </button>
        </form>
        <div className="auth-footer">
          Don't have an account?{' '}
          <button className="link" onClick={() => setView('register')}>Create one</button>
        </div>
      </div>
    </div>
  )
}
