'use client'

interface TitleSlideProps {
  title: string
  subtitle?: string
  date?: string
  className?: string
}

export function TitleSlide({ title, subtitle, date, className = '' }: TitleSlideProps) {
  return (
    <div className={`flex flex-col items-center justify-center min-h-full w-full space-y-6 ${className}`}>
      <h1 className="text-6xl font-bold text-gray-900 text-center">{title}</h1>
      {subtitle && (
        <h2 className="text-3xl font-light text-gray-600 text-center">{subtitle}</h2>
      )}
      {date && (
        <p className="text-xl text-gray-500 mt-8 text-center">{date}</p>
      )}
    </div>
  )
}

