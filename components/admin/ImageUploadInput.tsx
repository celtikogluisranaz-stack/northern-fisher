'use client'

import { useState } from 'react'
import { upload } from '@vercel/blob/client'

type Props = {
  name: string // the hidden form field name this writes the final URL into
  defaultImageUrl?: string
}

export default function ImageUploadInput({ name, defaultImageUrl }: Props) {
  const [imageUrl, setImageUrl] = useState(defaultImageUrl || '')
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const inputId = `image-upload-${name}`

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setError(null)
    setUploading(true)

    try {
      const blob = await upload(file.name, file, {
        access: 'public',
        handleUploadUrl: '/api/upload',
      })
      setImageUrl(blob.url)
    } catch (err) {
      console.error('Upload failed:', err)
      setError('Upload failed. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div>
      <input type="hidden" name={name} value={imageUrl} />

      <label
        htmlFor={inputId}
        className="inline-block text-sm font-medium text-[#1a1a1a] mb-2 cursor-pointer"
      >
        Upload image
      </label>

      <input
        id={inputId}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="block text-sm text-[#1a1a1a]"
        aria-describedby={uploading ? `${inputId}-status` : undefined}
      />

      {uploading && (
        <p
          id={`${inputId}-status`}
          role="status"
          aria-live="polite"
          className="text-sm text-[#1a1a1a]/60 mt-1"
        >
          Uploading...
        </p>
      )}

      {error && (
        <p
          role="alert"
          aria-live="assertive"
          className="text-sm text-red-600 mt-1"
        >
          {error}
        </p>
      )}

      {imageUrl && !uploading && (
        <img
          src={imageUrl}
          alt="Uploaded image preview"
          width={128}
          height={128}
          className="mt-2 w-32 h-32 object-cover rounded"
        />
      )}
    </div>
  )
}