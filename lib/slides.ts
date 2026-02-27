import { ReactElement } from 'react'

export type SlideAccent = 'green' | 'orange' | 'purple'

export interface SlideContent {
  content: ReactElement
  citations: string[]
  accent?: SlideAccent
}

export function splitByH1(mdxContent: string): string[] {
  // Split by H1 headers (# at start of line)
  const h1Regex = /^#\s+/gm
  const slides: string[] = []
  let lastIndex = 0
  let match

  // Find all H1 positions
  const h1Positions: number[] = []
  while ((match = h1Regex.exec(mdxContent)) !== null) {
    h1Positions.push(match.index)
  }

  // If no H1 headers, return the whole content as one slide
  if (h1Positions.length === 0) {
    return [mdxContent]
  }

  // Split content at each H1 position
  for (let i = 0; i < h1Positions.length; i++) {
    const start = h1Positions[i]
    const end = h1Positions[i + 1] || mdxContent.length
    slides.push(mdxContent.slice(start, end).trim())
  }

  return slides
}

export function extractCitations(content: string): string[] {
  const citations: string[] = []
  const regex = /\[@(\w+)\]/g
  let match
  while ((match = regex.exec(content)) !== null) {
    citations.push(match[1])
  }
  return Array.from(new Set(citations)) // Remove duplicates
}

