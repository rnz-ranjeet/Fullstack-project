'use client'

import { useState, useEffect } from 'react'
import { jobsApi } from '@/lib/api'
import type { Job, JobStatusType } from '@/lib/types'
import JobTable from '@/components/JobTable'
import UploadDropzone from '@/components/UploadDropzone'

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState<JobStatusType[] | undefined>()
  const [search, setSearch] = useState('')

  const fetchJobs = async () => {
    try {
      const { data } = await jobsApi.getJobs({ status: statusFilter, search })
      setJobs(data.jobs || [])
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchJobs()
  }, [statusFilter, search])

  return (
    <main className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">Document Processor</h1>
      <UploadDropzone onUpload={fetchJobs} />
      <JobTable 
        jobs={jobs} 
        loading={loading}
        onFilterChange={setStatusFilter}
        search={search}
        onSearchChange={setSearch}
      />
    </main>
  )
}

