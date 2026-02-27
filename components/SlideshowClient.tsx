'use client'

import { Slideshow } from './Slideshow'
import { SlideContent } from '@/lib/slides'
import { Citation } from '@/lib/bibtex'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { useMDXComponents } from '@/mdx-components'
import { ReactElement, createElement } from 'react'
import { BibleVerse } from './BibleVerse'
import { TitleSlide } from './TitleSlide'
import { Quote } from './Quote'

interface SlideshowClientProps {
  slides: Array<{ content: string; citations: string[]; accent?: 'green' | 'orange' | 'purple' }>
  citations: Map<string, Citation>
}

// Parse and render JSX components from markdown
function renderMDXWithComponents(content: string, components: any): ReactElement {
  // Split content by JSX component tags
  const parts: Array<{ type: 'markdown' | 'component'; content: string | ReactElement }> = []
  let lastIndex = 0
  
  // Match JSX component tags like <BibleVerse verse="..." translation="..." />
  // Also handle multi-line and self-closing tags
  const jsxRegex = /<(\w+)([^>]*?)(?:\/>|>)/g
  let match
  
  while ((match = jsxRegex.exec(content)) !== null) {
    const [fullMatch, componentName, propsString] = match
    const beforeMatch = content.slice(lastIndex, match.index)
    
    if (beforeMatch.trim()) {
      parts.push({ type: 'markdown', content: beforeMatch })
    }
    
    // Parse props from string like 'verse="John 3:16" translation="ESV"'
    const props: Record<string, string> = {}
    const propRegex = /(\w+)="([^"]+)"/g
    let propMatch
    while ((propMatch = propRegex.exec(propsString)) !== null) {
      props[propMatch[1]] = propMatch[2]
    }
    
    // Render the component
    if (componentName === 'BibleVerse') {
      // Ensure required props are present
      if (props.verse) {
        parts.push({
          type: 'component',
          content: createElement(BibleVerse, { 
            key: `bible-verse-${match.index}`, 
            verse: props.verse,
            translation: props.translation,
            className: props.className
          })
        })
      }
    } else if (componentName === 'TitleSlide') {
      // Ensure required props are present
      if (props.title) {
        parts.push({
          type: 'component',
          content: createElement(TitleSlide, { 
            key: `title-slide-${match.index}`, 
            title: props.title,
            subtitle: props.subtitle,
            date: props.date,
            className: props.className
          })
        })
      }
    } else if (componentName === 'Quote') {
      if (props.quote && props.author) {
        parts.push({
          type: 'component',
          content: createElement(Quote, {
            key: `quote-${match.index}`,
            quote: props.quote,
            author: props.author,
            url: props.url,
            imageUrl: props.imageUrl,
          }),
        })
      }
    }
    
    lastIndex = match.index + fullMatch.length
  }
  
  // Add remaining content
  if (lastIndex < content.length) {
    const remaining = content.slice(lastIndex)
    if (remaining.trim()) {
      parts.push({ type: 'markdown', content: remaining })
    }
  }
  
  // If no components found, just render markdown
  if (parts.length === 0 || parts.every(p => p.type === 'markdown')) {
    return (
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={components as any}
      >
        {content}
      </ReactMarkdown>
    ) as ReactElement
  }
  
  // Render markdown for text parts and combine with components
  return (
    <div>
      {parts.map((part, index) => {
        if (part.type === 'markdown') {
          return (
            <ReactMarkdown
              key={`md-${index}`}
              remarkPlugins={[remarkGfm]}
              components={components as any}
            >
              {part.content as string}
            </ReactMarkdown>
          )
        }
        return <div key={`comp-${index}`}>{part.content as ReactElement}</div>
      })}
    </div>
  ) as ReactElement
}

export function SlideshowClient({ slides: rawSlides, citations }: SlideshowClientProps) {
  const mdxComponents = useMDXComponents({})

  // Convert string slides to React elements with rendered MDX
  const slides: SlideContent[] = rawSlides.map((slide) => {
    const renderedContent = renderMDXWithComponents(slide.content, mdxComponents)

    return {
      content: renderedContent,
      citations: slide.citations,
      accent: slide.accent,
    }
  })

  return <Slideshow slides={slides} citations={citations} />
}

