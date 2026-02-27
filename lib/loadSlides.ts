import { readFileSync } from 'fs'
import { join } from 'path'
import { parseBibFile } from './bibtex'
import { splitByH1, extractCitations } from './slides'

const ACCENTS: Array<'green' | 'orange' | 'purple'> = ['green', 'orange', 'purple']

export async function loadSlides() {
  const slidesPath = join(process.cwd(), 'content', 'slides.mdx')
  const bibPath = join(process.cwd(), 'content', 'references.bib')

  let slidesContent = ''
  let bibContent = ''

  try {
    slidesContent = readFileSync(slidesPath, 'utf-8')
  } catch (error) {
    console.error('Error reading slides.mdx:', error)
    slidesContent =
      '# Welcome\n\nThis is a sample slide. Create `content/slides.mdx` to add your slides.\n\nUse H1 headers (`#`) to separate slides.\n\nCitations: [@example]'
  }

  try {
    bibContent = readFileSync(bibPath, 'utf-8')
  } catch (error) {
    console.error('Error reading references.bib:', error)
    bibContent =
      '@article{example,\n  title = {Example Citation},\n  author = {Author, A.},\n  year = {2024},\n  url = {https://example.com}\n}'
  }

  const citations = parseBibFile(bibContent)
  const slideStrings = splitByH1(slidesContent)

  const slides = slideStrings.map((slideContent, index) => {
    const slideCitations = extractCitations(slideContent)
    return {
      content: slideContent,
      citations: slideCitations,
      accent: ACCENTS[index % ACCENTS.length],
    }
  })

  return { slides, citations }
}

