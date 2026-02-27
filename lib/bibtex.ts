import * as bibtexParser from 'bibtex-parser-js'

export interface Citation {
  key: string
  type: string
  title?: string
  author?: string
  year?: string
  url?: string
  doi?: string
  journal?: string
  booktitle?: string
  publisher?: string
  [key: string]: any
}

export function parseBibFile(bibContent: string): Map<string, Citation> {
  try {
    const entries = bibtexParser.toJSON(bibContent)
    const citations = new Map<string, Citation>()
    
    entries.forEach((entry: any) => {
      const citation: Citation = {
        key: (entry.citationKey || entry.key || '').toLowerCase(),
        type: (entry.entryType || entry.type || '').toLowerCase(),
      }
      
      // Extract common fields
      if (entry.entryTags) {
        Object.keys(entry.entryTags).forEach((field) => {
          const value = entry.entryTags[field]
          // Handle both string and object values
          if (typeof value === 'string') {
            citation[field.toLowerCase()] = value
          } else if (value && typeof value === 'object' && value.value) {
            citation[field.toLowerCase()] = value.value
          }
        })
      }
      
      // Prioritize URL, then DOI for clickable links
      if (citation.url) {
        // URL already set
      } else if (citation.doi) {
        citation.url = `https://doi.org/${citation.doi}`
      }
      
      if (citation.key) {
        citations.set(citation.key, citation)
      }
    })
    
    return citations
  } catch (error) {
    console.error('Error parsing BibTeX file:', error)
    return new Map()
  }
}

export function getCitation(citations: Map<string, Citation>, key: string): Citation | undefined {
  return citations.get(key)
}

