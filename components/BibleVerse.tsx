'use client'

import { useState, useEffect } from 'react'

interface BibleVerseProps {
  verse: string // e.g., "John 3:16" or "John 3:16-17"
  translation?: string // e.g., "BSB", "KJV", "NET" - defaults to "BSB"
  className?: string
}

interface VerseData {
  text: string
  reference: string
  translation: string
}

const verseCache = new Map<string, VerseData>()

// Available translations with their display names
const TRANSLATIONS = [
  { value: 'BSB', label: 'BSB - Berean Standard Bible' },
  { value: 'KJV', label: 'KJV - King James Version' },
  { value: 'NET', label: 'NET - NET Bible' },
  { value: 'ASV', label: 'ASV - American Standard Version' },
  { value: 'WEB', label: 'WEB - World English Bible' },
  { value: 'GNV', label: 'GNV - Geneva Bible' },
  { value: 'DBY', label: 'DBY - Darby Translation' },
  { value: 'BBE', label: 'BBE - Bible in Basic English' },
  { value: 'DRA', label: 'DRA - Douay-Rheims' },
]

export function BibleVerse({ verse, translation = 'BBE', className = '' }: BibleVerseProps) {
  const [selectedTranslation, setSelectedTranslation] = useState('BBE')
  const [verseData, setVerseData] = useState<VerseData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Update selected translation when prop changes
    setSelectedTranslation(translation)
  }, [translation])

  useEffect(() => {
    if (!verse) return

    const cacheKey = `${verse}::${selectedTranslation}`
    const cached = verseCache.get(cacheKey)

    if (cached) {
      setVerseData(cached)
      setError(null)
      setLoading(false)
      return
    }

    const fetchVerse = async () => {
      setLoading(true)
      setError(null)
      
      try {
        const response = await fetch(`/api/bible?verse=${encodeURIComponent(verse)}&translation=${encodeURIComponent(selectedTranslation)}`)
        
        if (!response.ok) {
          throw new Error('Failed to fetch verse')
        }
        
        const data: VerseData = await response.json()
        setVerseData(data)
        verseCache.set(cacheKey, data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load verse')
      } finally {
        setLoading(false)
      }
    }

    fetchVerse()
  }, [verse, selectedTranslation])

  if (loading) {
    return (
      <div className={`my-6 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-l-4 border-indigo-600 dark:border-indigo-400 rounded-r-lg shadow-md ${className}`}>
        <div className="animate-pulse">
          <div className="h-4 bg-indigo-200 dark:bg-indigo-800 rounded w-32 mb-3"></div>
          <div className="h-6 bg-indigo-200 dark:bg-indigo-800 rounded w-full mb-2"></div>
          <div className="h-6 bg-indigo-200 dark:bg-indigo-800 rounded w-5/6"></div>
        </div>
      </div>
    )
  }

  if (error || !verseData) {
    return (
      <div className={`my-6 p-6 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-600 dark:border-red-400 rounded-r-lg ${className}`}>
        <div className="flex justify-between items-center mb-2">
          <p className="text-sm font-semibold text-red-900 dark:text-red-300">
            {verse}
          </p>
          <select
            value={selectedTranslation}
            onChange={(e) => setSelectedTranslation(e.target.value)}
            className="text-xs px-2 py-1 border border-red-300 dark:border-red-600 rounded bg-white dark:bg-gray-800 text-red-900 dark:text-red-300"
            aria-label="Select Bible translation"
          >
            {TRANSLATIONS.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
        <p className="text-red-700 dark:text-red-400">
          {error || 'Verse not found'}
        </p>
      </div>
    )
  }

  return (
    <div className={`my-6 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-l-4 border-indigo-600 dark:border-indigo-400 rounded-r-lg shadow-md ${className}`}>
      <div className="flex justify-between items-center mb-3">
        <p className="text-sm font-semibold text-indigo-900 uppercase tracking-wide">
          {verseData.reference}
        </p>
        <select
          value={selectedTranslation}
          onChange={(e) => setSelectedTranslation(e.target.value)}
          className="text-xs px-2 py-1 border border-indigo-300 dark:border-indigo-600 rounded bg-white dark:bg-gray-800 text-indigo-900 dark:text-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400"
          aria-label="Select Bible translation"
        >
          {TRANSLATIONS.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>
      <p className="text-lg italic leading-relaxed font-serif">
        "{verseData.text}"
      </p>
    </div>
  )
}

