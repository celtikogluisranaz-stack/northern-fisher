'use client'

import { useEffect, useRef, useState } from 'react'
import { upload } from '@vercel/blob/client'

type Props = {
  name: string
  defaultImageUrl?: string
  resetKey?: number
}

export default function ImageUploadInput({
  name,
  defaultImageUrl,
  resetKey,
}: Props) {
  const [imageUrl, setImageUrl] = useState(defaultImageUrl || '')
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const inputId = `image-upload-${name}`

  useEffect(() => {
    setImageUrl(defaultImageUrl || '')
    setError(null)

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }, [resetKey, defaultImageUrl])

  async function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0]

    if (!file) return

    setError(null)

    try {
      setUploading(true)

      const blob = await upload(file.name, file, {
        access: 'public',
        handleUploadUrl: '/api/upload',
      })

      setImageUrl(blob.url)
    } catch (err) {
      console.error('Image upload failed:', err)
      setError('Image upload failed. Please try again.')

      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="space-y-2">
      <input
        type="hidden"
        name={name}
        value={imageUrl}
      />

      <label
        htmlFor={inputId}
        className="inline-block text-sm font-medium text-[#1a1a1a] cursor-pointer"
      >
        Upload image
      </label>

      <input
        id={inputId}
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        disabled={uploading}
        aria-describedby={uploading ? `${inputId}-status` : undefined}
        className="block w-full text-sm"
      />

      {uploading && (
        <p
          id={`${inputId}-status`}
          role="status"
          aria-live="polite"
          className="text-sm text-gray-500"
        >
          Uploading image...
        </p>
      )}

      {error && (
        <p
          role="alert"
          aria-live="assertive"
          className="text-sm text-red-600"
        >
          {error}
        </p>
      )}

      {imageUrl && (
        <div className="space-y-2">
          <img
            src={imageUrl}
            alt={`Uploaded preview for ${name}`}
            width={96}
            height={96}
            className="h-24 w-24 rounded object-cover"
          />

          <button
            type="button"
            onClick={() => {
              setImageUrl('')
              setError(null)

              if (fileInputRef.current) {
                fileInputRef.current.value = ''
              }
            }}
            disabled={uploading}
            className="text-sm text-red-600 hover:text-red-800 disabled:opacity-50"
            aria-label="Remove uploaded image"
          >
            Remove image
          </button>
        </div>
      )}
    </div>
  )
}