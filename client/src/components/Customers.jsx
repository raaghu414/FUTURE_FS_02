
import React, { useEffect, useState } from 'react'
import { api } from '../api'

export default function Customers() {
  const [items, setItems] = useState([])
  const [q, setQ] = useState('')
  const [form, setForm] = useState({ name: '', email: '', phone: '', notes: '' })
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  async function load() {
    try {
      const data = await api(`/customers${q ? `?q=${encodeURIComponent(q)}` : ''}`)
      setItems(data)
    } catch (err) { setError(err.message) }
  }
  useEffect(() => { load() }, [q])

  async function createOrUpdate(e) {
    e.preventDefault()
    setError('')
    try {
      if (editingId) {
        const updated = await api(`/customers/${editingId}`, { method: 'PUT', body: JSON.stringify(form) })
        setItems(items => items.map(i => i._id === editingId ? updated : i))
        setEditingId(null)
      } else {
        const created = await api('/customers', { method: 'POST', body: JSON.stringify(form) })
        setItems(items => [created, ...items])
      }
      setForm({ name: '', email: '', phone: '', notes: '' })
    } catch (err) { setError(err.message) }
  }

  async function remove(id) {
    if (!confirm('Delete this customer?')) return
    try {
      await api(`/customers/${id}`, { method: 'DELETE' })
      setItems(items => items.filter(i => i._id !== id))
    } catch (err) { setError(err.message) }
  }

  function edit(i) {
    setEditingId(i._id)
    setForm({ name: i.name, email: i.email, phone: i.phone || '', notes: i.notes || '' })
  }

  return (
    <div className="fade-in">
      <div className="customers-header">
        <h2>📊 Customers</h2>
        <div className="search-bar">
          <input className="input" placeholder="🔍 Search by name or email..." value={q} onChange={e => setQ(e.target.value)} />
          <button className="btn btn-ghost" onClick={load}>🔄 Refresh</button>
        </div>
      </div>

      <div className="card customer-form-card">
        <h3><span className="icon">{editingId ? '✏️' : '➕'}</span> {editingId ? 'Edit Customer' : 'Add New Customer'}</h3>
        <form onSubmit={createOrUpdate}>
          <div className="form-grid">
            <div className="input-group">
              <label>Name</label>
              <input className="input" placeholder="Customer name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div className="input-group">
              <label>Email</label>
              <input className="input" placeholder="customer@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} type="email" required />
            </div>
            <div className="input-group">
              <label>Phone</label>
              <input className="input" placeholder="+91 98765 43210" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div className="input-group">
              <label>Notes</label>
              <input className="input" placeholder="Quick note..." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
            </div>
            <div className="form-actions">
              <button className={`btn ${editingId ? 'btn-primary' : 'btn-success'}`} type="submit">
                {editingId ? '💾 Update' : '✨ Create'}
              </button>
              {editingId && (
                <button className="btn btn-ghost" type="button" onClick={() => { setEditingId(null); setForm({ name: '', email: '', phone: '', notes: '' }) }}>
                  ✕ Cancel
                </button>
              )}
            </div>
          </div>
        </form>
      </div>

      {error && <div className="error-msg" style={{ marginBottom: 16 }}>{error}</div>}

      <div className="table-wrapper">
        <table className="customer-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Notes</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map(i => (
              <tr key={i._id}>
                <td><strong>{i.name}</strong></td>
                <td>{i.email}</td>
                <td>{i.phone || '—'}</td>
                <td>{i.notes || '—'}</td>
                <td>
                  <div className="table-actions">
                    <button className="btn btn-ghost btn-sm" onClick={() => edit(i)}>✏️ Edit</button>
                    <button className="btn btn-danger btn-sm" onClick={() => remove(i._id)}>🗑️</button>
                  </div>
                </td>
              </tr>
            ))}
            {!items.length && (
              <tr>
                <td colSpan="5">
                  <div className="empty-state">
                    <span className="emoji">📭</span>
                    <p>No customers yet — add your first one above!</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
