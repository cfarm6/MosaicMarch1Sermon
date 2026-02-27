import type { MDXComponents } from 'mdx/types'
import { BibleVerse } from '@/components/BibleVerse'
import { TitleSlide } from '@/components/TitleSlide'
import { Quote } from '@/components/Quote'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    BibleVerse,
    TitleSlide,
    Quote,
    h1: ({ children, ...props }) => (
      <h1 className="text-4xl font-bold mb-4 text-gray-900" {...props}>
        {children}
      </h1>
    ),
    h2: ({ children, ...props }) => (
      <h2 className="text-3xl font-bold mb-3 text-gray-900" {...props}>
        {children}
      </h2>
    ),
    h3: ({ children, ...props }) => (
      <h3 className="text-2xl font-bold mb-2 text-gray-900" {...props}>
        {children}
      </h3>
    ),
    h4: ({ children, ...props }) => (
      <h4 className="text-xl font-bold mb-2 text-gray-900" {...props}>
        {children}
      </h4>
    ),
    h5: ({ children, ...props }) => (
      <h5 className="text-lg font-bold mb-2 text-gray-900" {...props}>
        {children}
      </h5>
    ),
    h6: ({ children, ...props }) => (
      <h6 className="text-base font-bold mb-2 text-gray-900" {...props}>
        {children}
      </h6>
    ),
    p: ({ children, ...props }) => (
      <p className="mb-4 text-gray-800" {...props}>
        {children}
      </p>
    ),
    ul: ({ children, ...props }) => (
      <ul className="list-disc list-inside mb-4 space-y-2 text-gray-800" {...props}>
        {children}
      </ul>
    ),
    ol: ({ children, ...props }) => (
      <ol className="list-decimal list-inside mb-4 space-y-2 text-gray-800" {...props}>
        {children}
      </ol>
    ),
    li: ({ children, ...props }) => (
      <li {...props}>
        {children}
      </li>
    ),
    blockquote: ({ children, ...props }) => (
      <blockquote className="border-l-4 border-gray-300 pl-4 italic my-4 text-gray-700" {...props}>
        {children}
      </blockquote>
    ),
    code: ({ children, ...props }) => (
      <code className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono text-gray-900" {...props}>
        {children}
      </code>
    ),
    pre: ({ children, ...props }) => (
      <pre className="bg-gray-100 p-4 rounded overflow-x-auto mb-4 text-gray-900" {...props}>
        {children}
      </pre>
    ),
    ...components,
  }
}

