'use client'

import { Citation } from './Citation'
import { Citation as CitationType, getCitation } from '@/lib/bibtex'

interface CitationListProps {
  citationKeys: string[]
  citations: Map<string, CitationType>
}

export function CitationList({ citationKeys, citations }: CitationListProps) {
  const uniqueKeys = Array.from(new Set(citationKeys))
  
  if (uniqueKeys.length === 0) {
    return null
  }

  return (
    <div className="mt-auto pt-4 border-t border-gray-300">
      <p className="text-sm text-gray-600">
        Citations:
      </p>
      <div className="flex flex-wrap gap-2 mt-2">
        {uniqueKeys.map((key, index) => {
          // Case-insensitive lookup
          const lowerKey = key.toLowerCase()
          const citation = getCitation(citations, lowerKey)
          if (!citation) {
            return (
              <span key={key} className="text-red-500">
                [@{key}] (not found)
              </span>
            )
          }
          return (
            <Citation
              key={key}
              citation={citation}
              index={index + 1}
            />
          )
        })}
      </div>
    </div>
  )
}

