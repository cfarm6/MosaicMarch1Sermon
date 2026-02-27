declare module 'bibtex-parser-js' {
  interface BibtexEntry {
    citationKey: string
    entryType: string
    entryTags: Record<string, string>
  }

  export function toJSON(input: string): BibtexEntry[]
}

