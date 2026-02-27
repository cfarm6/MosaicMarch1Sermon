'use client'

import { ReactNode } from 'react'
import type { SlideAccent } from '@/lib/slides'

interface SlideProps {
  children: ReactNode
  className?: string
  accent?: SlideAccent
}

export function Slide({ children, className, accent = 'green' }: SlideProps) {
  return (
    <div className={className}>
      <div className="overflow-hidden rounded-3xl shadow-xl border border-black/5 bg-white/90">
        <div className="h-1.5 w-full bg-emerald-500" />
        <div className="p-6 sm:p-8 md:p-10 max-h-[calc(100vh-6rem)] overflow-auto flex flex-col gap-4">
          {children}
        </div>
      </div>
    </div>
  )
}

