'use client'

import { Citation as CitationType } from '@/lib/bibtex'

interface CitationProps {
  citation: CitationType
  index?: number
}

export function Citation({ citation, index }: CitationProps) {
  const displayText = citation.title || citation.key || `Citation ${index || ''}`
  
  if (citation.url) {
    return (
      <a
        href={citation.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 underline"
      >
        {displayText}
      </a>
    )
  }
  
  return <span className="text-gray-700 dark:text-gray-300">{displayText}</span>
}

