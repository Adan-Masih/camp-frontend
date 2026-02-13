import React, { useEffect, useState } from 'react'
import IssueForm from './components/IssueForm'
import IssueList from './components/IssueList'
import AdminPanel from './components/AdminPanel'
import * as api from './api'

export default function App() {
  const [issues, setIssues] = useState([])
  const [loading, setLoading] = useState(true)
  const [view, setView] = useState('home') // 'home' | 'admin'

  useEffect(() => { load() }, [])

  async function load() {
    try {
      setLoading(true)
      const data = await api.fetchIssues()
      setIssues(Array.isArray(data) ? data : [])
    } catch (e) { console.error(e); setIssues([]) } finally { setLoading(false) }
  }

  async function handleCreate(payload) {
    await api.createIssue(payload)
    load()
  }

  async function handleDelete(id) {
    if (!confirm('Delete this issue?')) return
    try { await api.deleteIssue(id); load() } catch (e) { console.error(e); alert('Delete failed') }
  }

  async function handleToggle(id, current) {
    const status = current === 'Resolved' ? 'Pending' : 'Resolved'
    try { await api.updateIssue(id, { status }); load() } catch (e) { console.error(e); alert('Update failed') }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold">Campus Issues</h1>
            <p className="text-gray-600 text-sm">Report issues and track status</p>
          </div>
          <nav className="space-x-2">
            <button onClick={() => setView('home')} className={`px-3 py-1 rounded ${view==='home'?'bg-blue-600 text-white':'border'}`}>Home</button>
            <button onClick={() => setView('admin')} className={`px-3 py-1 rounded ${view==='admin'?'bg-indigo-600 text-white':'border'}`}>Admin</button>
          </nav>
        </header>

        {view === 'home' ? (
          <div className="grid md:grid-cols-2 gap-6">
            <section className="bg-white p-6 rounded shadow">
              <h2 className="text-xl font-medium mb-4">Report an Issue</h2>
              <IssueForm onCreate={handleCreate} />
            </section>

            <section className="bg-white p-6 rounded shadow">
              <h2 className="text-xl font-medium mb-4">Reported Issues</h2>
              {loading ? <p className="text-gray-500">Loading...</p> : <IssueList issues={issues} onDelete={handleDelete} onToggle={handleToggle} />}
            </section>
          </div>
        ) : (
          <section className="bg-white p-6 rounded shadow">
            <h2 className="text-xl font-medium mb-4">Admin Panel</h2>
            <AdminPanel />
          </section>
        )}
      </div>
    </div>
  )
}
