import { loadSlides } from '@/lib/loadSlides'
import { SlideshowClient } from '@/components/SlideshowClient'

export const dynamic = 'force-dynamic'

export default async function PrintSlidesPage() {
  const { slides, citations } = await loadSlides()

  return (
    <div className="print-layout">
      <main className="print-content">
        {/* Reuse the same MDX rendering but without interactive navigation */}
        <div className="print-slides">
          {slides.map((slide, index) => (
            <section
              key={index}
              className="print-slide"
            >
              {/* SlideshowClient expects the full array of slides, so we render it per-slide-like by passing a single slide at a time */}
              <SlideshowClient
                slides={[slide]}
                citations={citations}
              />
            </section>
          ))}
        </div>
      </main>
    </div>
  )
}

