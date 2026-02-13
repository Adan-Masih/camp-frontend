import React, { useState } from 'react'

export default function IssueForm({ onCreate }) {
  const [form, setForm] = useState({ title: '', description: '', category: '', priority: 'Low' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setError('')
    
    if (!form.title.trim() || !form.description.trim()) {
      setError('Title and description are required')
      return
    }

    setSubmitting(true)
    try {
      await onCreate(form)
      setForm({ title: '', description: '', category: '', priority: 'Low' })
    } catch (err) {
      setError(err.message || 'Failed to submit issue. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">{error}</div>}
      
      <div>
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="mt-1 block w-full border rounded p-2" required />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Description</label>
        <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={4} className="mt-1 block w-full border rounded p-2" required />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Category</label>
        <input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="mt-1 block w-full border rounded p-2" placeholder="e.g. Facilities, Safety" />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Priority</label>
        <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })} className="mt-1 block w-full border rounded p-2">
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </div>

      <div className="pt-2">
        <button type="submit" disabled={submitting} className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50 disabled:cursor-not-allowed">{submitting ? 'Submitting...' : 'Submit Issue'}</button>
      </div>
    </form>
  )
}
