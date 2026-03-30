'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { jobsApi } from '@/lib/api'
import type { Job } from '@/lib/types'
import { Button } from '@/components/ui/button'

const schema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  keywords: z.array(z.string()).min(1),
  // dynamic based on extracted_data
}).passthrough()  // allow extra fields

interface Props {
  job: Job
  onFinalize: () => void
}

export default function EditForm({ job, onFinalize }: Props) {
  const initialData = job.extracted_data || {}
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: initialData,
  })

  const onSubmit = async (data: any) => {
    await jobsApi.finalizeJob(job.id, { finalized_data: data })
    onFinalize()
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-xl font-semibold mb-6">Review & Finalize Data</h3>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {Object.entries(initialData).map(([key, value]) => (
          <div key={key} className="flex flex-col">
            <label className="font-medium mb-1 capitalize">{key}</label>
            <input
              {...register(key as any)}
              defaultValue={String(value)}
              className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            {errors[key as any] && <p className="text-red-500 text-sm mt-1">{errors[key as any]?.message}</p>}
          </div>
        ))}
        <button 
          type="submit"
          className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700"
        >
          Finalize & Export Ready
        </button>
      </form>
    </div>
  )
}

