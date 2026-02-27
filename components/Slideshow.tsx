'use client'

import { useState, useEffect } from 'react'
import { Slide } from './Slide'
import { CitationList } from './CitationList'
import { Citation } from '@/lib/bibtex'
import { SlideContent } from '@/lib/slides'
import { DownloadPdfButton } from './DownloadPdfButton'
import React from 'react'

interface SlideshowProps {
  slides: SlideContent[]
  citations: Map<string, Citation>
}

function isInteractiveElement(element: HTMLElement | null): boolean {
  if (!element) return false

  const tagName = element.tagName.toLowerCase()

  if (['button', 'a', 'select', 'input', 'textarea', 'label'].includes(tagName)) {
    return true
  }

  if (element.getAttribute('role') === 'button') {
    return true
  }

  if (element.dataset && element.dataset.noSlideNav === 'true') {
    return true
  }

  return isInteractiveElement(element.parentElement)
}

export function Slideshow({ slides, citations }: SlideshowProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward')

  const nextSlide = () => {
    setDirection('forward')
    setCurrentSlide((prev) => {
      if (prev < slides.length - 1) {
        return prev + 1
      }
      return prev
    })
  }

  const prevSlide = () => {
    setDirection('backward')
    setCurrentSlide((prev) => {
      if (prev > 0) {
        return prev - 1
      }
      return prev
    })
  }

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault()
        nextSlide()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        prevSlide()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [])

  const currentSlideData = slides[currentSlide]
  const slideCitations = currentSlideData?.citations || []

  if (!currentSlideData) {
    return null
  }

  const handleSlideClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isInteractiveElement(e.target as HTMLElement)) {
      return
    }

    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const isLeftSide = x < rect.width / 2

    if (isLeftSide) {
      prevSlide()
    } else {
      nextSlide()
    }
  }

  return (
    <div
      className="relative min-h-screen bg-[#f7f4ee] flex items-center justify-center px-4 sm:px-8 py-6"
      onClick={handleSlideClick}
    >
      {/* PDF download button */}
      <div className="absolute top-4 left-4">
        <DownloadPdfButton />
      </div>

      <div
        key={currentSlide}
        className={`w-full max-w-5xl ${
          direction === 'forward' ? 'slide-fade-forward' : 'slide-fade-backward'
        }`}
      >
        <Slide accent={currentSlideData.accent}>
          <div className="flex-1 flex flex-col">
            {React.isValidElement(currentSlideData.content) ? currentSlideData.content : (
              <div>{currentSlideData.content}</div>
            )}
          </div>
          {slideCitations.length > 0 && (
            <CitationList citationKeys={slideCitations} citations={citations} />
          )}
        </Slide>
      </div>

      {/* Navigation */}
      <div className="absolute bottom-4 right-4 flex gap-2">
        <button
          onClick={(e) => {
            e.stopPropagation()
            prevSlide()
          }}
          disabled={currentSlide === 0}
          className="px-4 py-2 rounded-full text-white bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors shadow-sm"
        >
          Previous
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation()
            nextSlide()
          }}
          disabled={currentSlide === slides.length - 1}
          className="px-4 py-2 rounded-full text-white bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors shadow-sm"
        >
          Next
        </button>
      </div>

      {/* Slide indicator (hidden in print/PDF) */}
      <div className="slide-indicator absolute top-4 right-4 px-4 py-2 bg-white/80 text-emerald-700 border border-emerald-200 rounded-full text-sm shadow-sm">
        {currentSlide + 1} / {slides.length}
      </div>
    </div>
  )
}

