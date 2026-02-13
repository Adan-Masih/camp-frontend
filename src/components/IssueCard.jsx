import React from 'react'

export default function IssueCard({ issue, onDelete, onToggle }) {
  return (
    <div className="border rounded p-4">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold">{issue.title}</h3>
          <p className="text-sm text-gray-600">{issue.category || 'General'} • Priority: {issue.priority || 'Low'}</p>
        </div>
        <div className="text-sm">
          <span className={`px-2 py-1 rounded ${issue.status === 'Resolved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>{issue.status}</span>
        </div>
      </div>

      <p className="mt-2 text-gray-700">{issue.description}</p>

      <div className="mt-3 flex gap-2">
        <button onClick={() => onToggle(issue._id, issue.status)} className="px-3 py-1 bg-indigo-600 text-white rounded text-sm">{issue.status === 'Resolved' ? 'Mark Pending' : 'Mark Resolved'}</button>
        <button onClick={() => onDelete(issue._id)} className="px-3 py-1 bg-red-600 text-white rounded text-sm">Delete</button>
      </div>
    </div>
  )
}
