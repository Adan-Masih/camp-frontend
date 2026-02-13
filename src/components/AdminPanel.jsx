import React, { useEffect, useState } from 'react'
import { fetchIssues as fetchAPI, updateIssue, deleteIssue as delAPI } from '../api'

export default function AdminPanel() {
  const [issues, setIssues] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { load() }, [])

  async function load() {
    try {
      setLoading(true)
      const data = await fetchAPI()
      setIssues(Array.isArray(data) ? data : [])
    } catch (e) {
      console.error(e)
      setIssues([])
    } finally { setLoading(false) }
  }

  async function applyUpdate(id, patch) {
    try {
      await updateIssue(id, patch)
      load()
    } catch (e) { console.error(e); alert('Update failed') }
  }

  async function remove(id) {
    if (!confirm('Delete this issue?')) return
    try { await delAPI(id); load() } catch (e) { console.error(e); alert('Delete failed') }
  }

  if (loading) return <p className="text-gray-500">Loading admin data...</p>

  return (
    <div className="space-y-4">
      {issues.map(issue => (
        <div key={issue._id} className="border rounded p-4 bg-white">
          <div className="flex justify-between">
            <div>
              <h3 className="font-semibold">{issue.title}</h3>
              <p className="text-sm text-gray-600">{issue.category} • {issue.priority}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => applyUpdate(issue._id, { status: issue.status === 'Resolved' ? 'Pending' : 'Resolved' })} className="px-2 py-1 bg-indigo-600 text-white rounded text-sm">{issue.status === 'Resolved' ? 'Mark Pending' : 'Mark Resolved'}</button>
              <button onClick={() => remove(issue._id)} className="px-2 py-1 bg-red-600 text-white rounded text-sm">Delete</button>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-2">
              <p className="text-gray-800">{issue.description}</p>
            </div>
            <div className="space-y-2">
              <label className="text-xs">Priority</label>
              <select value={issue.priority} onChange={e => applyUpdate(issue._id, { priority: e.target.value })} className="w-full border rounded p-1">
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>

              <label className="text-xs">Category</label>
              <input defaultValue={issue.category || ''} onBlur={e => applyUpdate(issue._id, { category: e.target.value })} className="w-full border rounded p-1" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
