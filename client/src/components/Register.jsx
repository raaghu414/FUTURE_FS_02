
import React, { useState } from 'react'
import { api } from '../api'

export default function Register({ onAuthed, setView }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      const data = await api('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, password })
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
        <h2>Create Account ✨</h2>
        <p className="auth-subtitle">Get started with your CRM dashboard</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="input-group">
            <label>Full Name</label>
            <input className="input" placeholder="Alex Doe" value={name} onChange={e => setName(e.target.value)} required />
          </div>
          <div className="input-group">
            <label>Email Address</label>
            <input className="input" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} type="email" required />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input className="input" placeholder="Min 6 characters" value={password} onChange={e => setPassword(e.target.value)} type="password" minLength={6} required />
          </div>
          {error && <div className="error-msg">{error}</div>}
          <button className="btn btn-success" style={{ width: '100%', padding: '14px' }} disabled={loading}>
            {loading ? '⏳ Creating...' : '🎉 Create Account'}
          </button>
        </form>
        <div className="auth-footer">
          Already have an account?{' '}
          <button className="link" onClick={() => setView('login')}>Sign in</button>
        </div>
      </div>
    </div>
  )
}
