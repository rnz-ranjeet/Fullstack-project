'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import { LucideCheckCircle, LucideXCircle, LucideLoader2 } from 'lucide-react'
import type { Job } from '@/lib/types'

interface Props {
  jobs: Job[]
  loading: boolean
  onFilterChange: (statuses: string[]) => void
  search: string
  onSearchChange: (search: string) => void
}

export default function JobTable({ jobs, loading, onFilterChange, search, onSearchChange }: Props) {
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    processing: 'bg-blue-100 text-blue-800',
    parsed: 'bg-green-100 text-green-800',
    extracted: 'bg-indigo-100 text-indigo-800',
    completed: 'bg-emerald-100 text-emerald-800',
    failed: 'bg-red-100 text-red-800',
    finalized: 'bg-purple-100 text-purple-800',
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <input
          type="text"
          placeholder="Search filename..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
        />
        <select 
          onChange={(e) => onFilterChange(e.target.value ? [e.target.value as any] : undefined)}
          className="px-4 py-2 border rounded-lg"
        >
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="completed">Completed</option>
          <option value="failed">Failed</option>
        </select>
      </div>
      
      {loading ? (
        <div className="flex justify-center py-8">
          <LucideLoader2 className="h-8 w-8 animate-spin" />
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse bg-white shadow-md rounded-lg">
            <thead>
              <tr className="bg-gray-50">
                <th className="border p-4 text-left">Filename</th>
                <th className="border p-4 text-left">Status</th>
                <th className="border p-4 text-left">Progress</th>
                <th className="border p-4 text-left">Created</th>
                <th className="border p-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job.id} className="hover:bg-gray-50">
                  <td className="border p-4 font-medium">{job.filename}</td>
                  <td className="border p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[job.status as keyof typeof statusColors] || 'bg-gray-100'}`}>
                      {job.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="border p-4">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{width: `${job.progress}%`}} />
                    </div>
                  </td>
                  <td className="border p-4 text-sm">{new Date(job.created_at).toLocaleDateString()}</td>
                  <td className="border p-4">
                    <Link href={`/jobs/${job.id}`} className="text-blue-600 hover:underline mr-2">View</Link>
                    {job.status === 'failed' && (
                      <button className="text-green-600 hover:underline">Retry</button>
                    )}
                  </td>
                </tr>
              ))}
              {jobs.length === 0 && (
                <tr>
                  <td colSpan={5} className="border p-8 text-center text-gray-500">No jobs found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

