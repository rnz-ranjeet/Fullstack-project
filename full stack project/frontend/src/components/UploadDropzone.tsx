'use client'

import { useCallback, useState } from 'react'
import { jobsApi } from '@/lib/api'
import { toast } from 'react-hot-toast'  // Add dep later or remove

interface Props {
  onUpload: () => void
}

export default function UploadDropzone({ onUpload }: Props) {
  const [dragging, setDragging] = useState(false)
  const [uploading, setUploading] = useState(false)

  const onDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const files = Array.from(e.dataTransfer.files)
    setUploading(true)

    try {
      for (const file of files) {
        await jobsApi.createJob(file)
      }
      onUpload()
      toast.success('Files uploaded and processing started!')
    } catch (error) {
      toast.error('Upload failed')
    } finally {
      setUploading(false)
    }
  }, [onUpload])

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragging(true)
  }, [])

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
  }, [])

  const onClickUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setUploading(true)
    try {
      for (const file of files) {
        await jobsApi.createJob(file as File)
      }
      onUpload()
    } catch (error) {
      toast.error('Upload failed')
    } finally {
      setUploading(false)
    }
  }, [onUpload])

  return (
    <div 
      className={`border-2 border-dashed p-12 rounded-lg text-center transition-colors ${
        dragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
      } mb-8`}
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
    >
      <p className="text-lg mb-4">Drop documents here or click to upload</p>
      <input 
        type="file" 
        multiple 
        accept=".pdf,.doc,.docx,.txt" 
        onChange={onClickUpload}
        className="hidden"
        id="upload"
      />
      <label htmlFor="upload" className="bg-blue-500 text-white px-6 py-2 rounded cursor-pointer hover:bg-blue-600">
        {uploading ? 'Uploading...' : 'Select Files'}
      </label>
    </div>
  )
}

