'use client'

import { useState } from 'react'

export function DownloadPdfButton() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleClick = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/slides/pdf')

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)

      const link = document.createElement('a')
      link.href = url
      link.download = 'sermon-slides.pdf'
      document.body.appendChild(link)
      link.click()
      link.remove()

      window.URL.revokeObjectURL(url)
    } catch (err) {
      console.error('Error downloading sermon slides PDF', err)
      setError('Unable to generate PDF right now. Please try again later.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col items-end gap-1" data-no-slide-nav="true">
      <button
        type="button"
        onClick={handleClick}
        disabled={isLoading}
        className="px-3 py-1.5 rounded-full text-sm font-medium text-white bg-emerald-700 hover:bg-emerald-800 disabled:bg-gray-400 disabled:cursor-not-allowed shadow-sm"
      >
        {isLoading ? 'Generating PDF…' : 'Download slides as PDF'}
      </button>
      {error && (
        <p className="text-xs text-red-600 bg-white/80 px-2 py-1 rounded shadow-sm max-w-xs text-right">
          {error}
        </p>
      )}
    </div>
  )
}

