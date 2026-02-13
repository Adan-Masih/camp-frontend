import React from 'react'
import IssueCard from './IssueCard'

export default function IssueList({ issues, onDelete, onToggle }) {
  if (!issues || issues.length === 0) return <p className="text-gray-500">No issues reported yet.</p>

  return (
    <div className="space-y-4">
      {issues.map(issue => (
        <IssueCard key={issue._id} issue={issue} onDelete={onDelete} onToggle={onToggle} />
      ))}
    </div>
  )
}
