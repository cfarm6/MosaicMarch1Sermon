import { SlideshowClient } from '@/components/SlideshowClient'
import { loadSlides } from '@/lib/loadSlides'

export default async function Home() {
  const { slides, citations } = await loadSlides()
  
  return (
    <SlideshowClient slides={slides} citations={citations} />
  )
}
