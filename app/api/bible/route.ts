import { NextRequest, NextResponse } from 'next/server'

// Translation ID mapping for common translations
// Based on https://bible.helloao.org/docs/reference/
// Note: Not all standard translations are available - using what's available
const TRANSLATION_IDS: Record<string, string> = {
  'BSB': 'BSB', // Berean Standard Bible
  'KJV': 'eng_kjv', // King James Version
  'NET': 'eng_net', // NET Bible
  'ASV': 'eng_asv', // American Standard Version
  'WEB': 'ENGWEBP', // World English Bible
  'GNV': 'eng_gnv', // Geneva Bible
  'DBY': 'eng_dby', // Darby Translation
  'BBE': 'eng_bbe', // Bible in Basic English
  'DRA': 'eng_dra', // Douay-Rheims
}

// Book name to OSIS ID mapping (Free Use Bible API uses OSIS book IDs)
const BOOK_OSIS_IDS: Record<string, string> = {
  'genesis': 'GEN',
  'exodus': 'EXO',
  'leviticus': 'LEV',
  'numbers': 'NUM',
  'deuteronomy': 'DEU',
  'joshua': 'JOS',
  'judges': 'JDG',
  'ruth': 'RUT',
  '1 samuel': '1SA',
  '2 samuel': '2SA',
  '1 kings': '1KI',
  '2 kings': '2KI',
  '1 chronicles': '1CH',
  '2 chronicles': '2CH',
  'ezra': 'EZR',
  'nehemiah': 'NEH',
  'esther': 'EST',
  'job': 'JOB',
  'psalms': 'PSA',
  'psalm': 'PSA',
  'proverbs': 'PRO',
  'ecclesiastes': 'ECC',
  'song of solomon': 'SNG',
  'song of songs': 'SNG',
  'isaiah': 'ISA',
  'jeremiah': 'JER',
  'lamentations': 'LAM',
  'ezekiel': 'EZK',
  'daniel': 'DAN',
  'hosea': 'HOS',
  'joel': 'JOL',
  'amos': 'AMO',
  'obadiah': 'OBA',
  'jonah': 'JON',
  'micah': 'MIC',
  'nahum': 'NAH',
  'habakkuk': 'HAB',
  'zephaniah': 'ZEP',
  'haggai': 'HAG',
  'zechariah': 'ZEC',
  'malachi': 'MAL',
  'matthew': 'MAT',
  'mark': 'MRK',
  'luke': 'LUK',
  'john': 'JHN',
  'acts': 'ACT',
  'romans': 'ROM',
  '1 corinthians': '1CO',
  '2 corinthians': '2CO',
  'galatians': 'GAL',
  'ephesians': 'EPH',
  'philippians': 'PHP',
  'colossians': 'COL',
  '1 thessalonians': '1TH',
  '2 thessalonians': '2TH',
  '1 timothy': '1TI',
  '2 timothy': '2TI',
  'titus': 'TIT',
  'philemon': 'PHM',
  'hebrews': 'HEB',
  'james': 'JAS',
  '1 peter': '1PE',
  '2 peter': '2PE',
  '1 john': '1JN',
  '2 john': '2JN',
  '3 john': '3JN',
  'jude': 'JUD',
  'revelation': 'REV',
}

function getBookOsisId(bookName: string): string | null {
  const normalized = bookName.toLowerCase().trim()
  
  // Try direct match
  if (BOOK_OSIS_IDS[normalized]) {
    return BOOK_OSIS_IDS[normalized]
  }
  
  // Try with numbers (e.g., "1 corinthians")
  const withNumber = normalized.replace(/^(\d+)\s+/, '$1 ')
  if (BOOK_OSIS_IDS[withNumber]) {
    return BOOK_OSIS_IDS[withNumber]
  }
  
  // Try without numbers for numbered books
  const withoutNumber = normalized.replace(/^\d+\s+/, '')
  if (BOOK_OSIS_IDS[withoutNumber]) {
    return BOOK_OSIS_IDS[withoutNumber]
  }
  
  return null
}

// Extract text from verse content array
function extractVerseText(content: any[]): string {
  return content
    .filter((item) => typeof item === 'string')
    .join(' ')
    .trim()
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const verse = searchParams.get('verse')
  const translation = searchParams.get('translation') || 'ESV'

  if (!verse) {
    return NextResponse.json(
      { error: 'Verse parameter is required' },
      { status: 400 }
    )
  }

  try {
    // Parse verse reference (e.g., "John 3:16" or "John 3:16-17")
    const verseMatch = verse.match(/^(\d?\s*[A-Za-z]+)\s+(\d+):(\d+)(?:-(\d+))?$/)
    
    if (!verseMatch) {
      return NextResponse.json(
        { error: 'Invalid verse format. Use format like "John 3:16" or "John 3:16-17"' },
        { status: 400 }
      )
    }

    const [, book, chapter, startVerse, endVerse] = verseMatch
    const bookName = book.trim()
    const chapterNum = parseInt(chapter)
    const startVerseNum = parseInt(startVerse)
    const endVerseNum = endVerse ? parseInt(endVerse) : startVerseNum

    // Get translation ID
    const translationId = TRANSLATION_IDS[translation.toUpperCase()]
    if (!translationId) {
      return NextResponse.json(
        { error: `Translation "${translation}" is not supported. Supported: ${Object.keys(TRANSLATION_IDS).join(', ')}` },
        { status: 400 }
      )
    }

    // Get OSIS book ID
    const osisBookId = getBookOsisId(bookName)
    if (!osisBookId) {
      return NextResponse.json(
        { error: `Book "${bookName}" not found` },
        { status: 400 }
      )
    }

    // Fetch chapter from Free Use Bible API
    // API endpoint: https://bible.helloao.org/api/{translation}/{book}/{chapter}.json
    try {
      const apiUrl = `https://bible.helloao.org/api/${translationId}/${osisBookId}/${chapterNum}.json`
      
      const response = await fetch(apiUrl, {
        headers: {
          'Accept': 'application/json',
        },
      })

      if (!response.ok) {
        const errorText = await response.text()
        console.error('Free Use Bible API error:', response.status, errorText.substring(0, 200))
        throw new Error(`API request failed: ${response.status}`)
      }

      // Check if response is actually JSON
      const contentType = response.headers.get('content-type')
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text()
        console.error('Free Use Bible API returned non-JSON:', text.substring(0, 200))
        throw new Error('API returned non-JSON response')
      }

      const data = await response.json()
      
      // Extract verses from the chapter
      // Structure: { chapter: { content: [{ type: "verse", number: 16, content: [...] }, ...] } }
      const chapterContent = data.chapter?.content || []
      
      // Filter to get verse objects
      const verses = chapterContent.filter((item: any) => 
        item.type === 'verse' && 
        item.number >= startVerseNum && 
        item.number <= endVerseNum
      )
      
      // Extract text from each verse
      const verseTexts = verses.map((v: any) => extractVerseText(v.content || [])).join(' ')
      const reference = endVerseNum !== startVerseNum 
        ? `${bookName} ${chapterNum}:${startVerseNum}-${endVerseNum}`
        : `${bookName} ${chapterNum}:${startVerseNum}`
      
      if (!verseTexts) {
        return NextResponse.json({
          text: `[${verse} text unavailable]`,
          reference: reference,
          translation: translation.toUpperCase(),
        })
      }

      return NextResponse.json({
        text: verseTexts.trim(),
        reference: reference,
        translation: translation.toUpperCase(),
      })
    } catch (apiError) {
      console.error('Error fetching from Free Use Bible API:', apiError)
      return NextResponse.json({
        text: `[${verse} text unavailable - API error]`,
        reference: verse,
        translation: translation.toUpperCase(),
      })
    }
  } catch (error) {
    console.error('Error fetching Bible verse:', error)
    return NextResponse.json(
      { error: 'Failed to fetch verse' },
      { status: 500 }
    )
  }
}
