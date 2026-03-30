'use client'

import { useEffect, useState } from 'react'
import type { ProgressEvent } from '@/lib/types'

interface Props {
  jobId: number
}

export default function ProgressTracker({ jobId }: Props) {
  const [events, setEvents] = useState<ProgressEvent[]>([])
  const [sse, setSse] = useState<EventSource | null>(null)

  useEffect(() => {
    const eventSource = new EventSource(`/api/v1/jobs/${jobId}/progress`)
    
    eventSource.onmessage = (event) => {
      const progress = JSON.parse(event.data) as ProgressEvent
      setEvents((prev) => [...prev, progress])
    }

    eventSource.onerror = () => {
      eventSource.close()
    }

    setSse(eventSource)

    return () => {
      eventSource.close()
      setSse(null)
    }
  }, [jobId])

  return (
    <div className="mb-8 p-6 bg-gray-50 rounded-lg">
      <h3 className="text-lg font-semibold mb-4">Processing Progress</h3>
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {events.map((event, i) => (
          <div key={i} className="flex items-center space-x-3 p-2 bg-white rounded shadow-sm">
            <div className="w-2 h-2 bg-blue-500 rounded-full" />
            <span className="font-mono text-sm">{event.stage}: {event.message}</span>
            <span className="ml-auto text-xs text-gray-500">{new Date(event.timestamp).toLocaleTimeString()}</span>
          </div>
        ))}
        {events.length === 0 && (
          <p className="text-gray-500 text-center py-4">Waiting for progress updates...</p>
        )}
      </div>
    </div>
  )
}

