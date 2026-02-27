import ReactMarkdown from 'react-markdown'

interface QuoteProps {
  quote: string
  author: string
  url?: string
  imageUrl?: string
}

export function Quote({ quote, author, url, imageUrl }: QuoteProps) {
  const normalizedQuote = quote.replace(/^\s+/gm, '')

  return (
    <figure className="my-6 p-6 bg-emerald-50 border-l-4 border-emerald-500 rounded-r-lg shadow-md">
      <blockquote className="italic text-black leading-relaxed mb-4">
        <ReactMarkdown
          components={{
            ul: ({ node, ...props }) => (
              <ul className="list-disc list-inside space-y-1" {...props} />
            ),
            ol: ({ node, ...props }) => (
              <ol className="list-decimal list-inside space-y-1" {...props} />
            ),
            p: ({ node, ...props }) => (
              <p className="mb-2 last:mb-0" {...props} />
            ),
          }}
        >
          {normalizedQuote}
        </ReactMarkdown>
      </blockquote>

      <div className="flex items-center justify-between gap-4">
        <figcaption className="flex items-center gap-3 text-sm text-black">
          {imageUrl && (
            <img
              src={imageUrl}
              alt={author}
              className="w-10 h-10 rounded-full object-cover"
            />
          )}
          <span>
            —
            {url ? (
              <a href={url} className="ml-1 text-emerald-800 underline">
                {author}
              </a>
            ) : (
              <span className="ml-1">{author}</span>
            )}
          </span>
        </figcaption>

        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 text-sm font-medium rounded-md bg-emerald-600 text-white hover:bg-emerald-700 transition-colors whitespace-nowrap"
          >
            Reference
          </a>
        )}
      </div>
    </figure>
  )
}

