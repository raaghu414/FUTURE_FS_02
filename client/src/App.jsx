
import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Login from './components/Login'
import Register from './components/Register'
import Customers from './components/Customers'

export default function App() {
  const [view, setView] = useState(localStorage.getItem('token') ? 'customers' : 'login')
  const [user, setUser] = useState(null)

  useEffect(() => {
    if (!localStorage.getItem('token')) setView('login')
  }, [])

  function onAuthed(u) {
    setUser(u)
    setView('customers')
  }

  function logout() {
    localStorage.removeItem('token')
    setUser(null)
    setView('login')
  }

  return (
    <div className="app-container">
      <Navbar view={view} setView={setView} onLogout={logout} user={user} />
      <main>
        {view === 'login' && <Login onAuthed={onAuthed} setView={setView} />}
        {view === 'register' && <Register onAuthed={onAuthed} setView={setView} />}
        {view === 'customers' && <Customers />}
      </main>
    </div>
  )
}
