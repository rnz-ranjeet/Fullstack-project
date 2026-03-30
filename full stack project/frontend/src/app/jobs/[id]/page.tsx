'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { jobsApi } from '@/lib/api'
import type { Job } from '@/lib/types'
import ProgressTracker from '@/components/ProgressTracker'
import EditForm from '@/components/EditForm'

export default function JobDetail() {
  const params = useParams()
  const jobId = params.id as string
  const [job, setJob] = useState<Job | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchJob()
  }, [jobId])

  const fetchJob = async () => {
    try {
      const { data } = await jobsApi.getJob(Number(jobId))
      setJob(data)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div>Loading...</div>
  if (!job) return <div>Job not found</div>

  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-4">{job.filename}</h1>
      <ProgressTracker jobId={job.id} />
      
      {job.extracted_data && (
        <div className="mt-8">
          <EditForm job={job} onFinalize={fetchJob} />
        </div>
      )}
      
      {job.finalized_data && (
        <div className="mt-8 p-6 bg-green-50 rounded-lg">
          <h3 className="text-xl font-semibold mb-4">Finalized Data</h3>
          <pre className="bg-white p-4 rounded text-sm overflow-auto">{JSON.stringify(job.finalized_data, null, 2)}</pre>
        </div>
      )}
    </div>
  )
}

