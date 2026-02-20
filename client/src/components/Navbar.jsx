
import React from 'react'

export default function Navbar({ view, setView, onLogout, user }) {
  const authed = !!localStorage.getItem('token')
  return (
    <header className="navbar">
      <h1 className="navbar-brand">⚡ MERN CRM</h1>
      <nav className="navbar-nav">
        {!authed && (
          <>
            <button className={`btn ${view === 'login' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setView('login')}>Login</button>
            <button className={`btn ${view === 'register' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setView('register')}>Register</button>
          </>
        )}
        {authed && (
          <>
            <span className="navbar-user">👋 Hi{user?.name ? `, ${user.name}` : ''}</span>
            <button className="btn btn-ghost" onClick={() => setView('customers')}>📊 Customers</button>
            <button className="btn btn-danger btn-sm" onClick={onLogout}>Logout</button>
          </>
        )}
      </nav>
    </header>
  )
}
