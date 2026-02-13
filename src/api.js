const API_BASE = '/api/issues'

export async function fetchIssues() {
  const res = await fetch(API_BASE)
  if (!res.ok) throw new Error('Failed to fetch')
  return res.json()
}

export async function createIssue(payload) {
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  if (!res.ok) throw new Error('Create failed')
  return res.json()
}

export async function deleteIssue(id) {
  const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Delete failed')
  return res.json()
}

export async function updateIssue(id, patch) {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patch)
  })
  if (!res.ok) throw new Error('Update failed')
  return res.json()
}

export default { fetchIssues, createIssue, deleteIssue, updateIssue }
