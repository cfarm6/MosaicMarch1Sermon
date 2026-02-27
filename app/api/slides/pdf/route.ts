import { NextRequest } from 'next/server'
import puppeteer from 'puppeteer'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  let browser: puppeteer.Browser | null = null

  try {
    const origin = request.nextUrl.origin
    const printUrl = new URL('/slides/print', origin).toString()

    browser = await puppeteer.launch({
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    })

    const page = await browser.newPage()

    await page.goto(printUrl, {
      waitUntil: 'networkidle0',
      timeout: 60_000,
    })

    const pdfBuffer = await page.pdf({
      format: 'letter',
      landscape: true,
      printBackground: true,
      margin: {
        top: '0.5in',
        right: '0.5in',
        bottom: '0.5in',
        left: '0.5in',
      },
    })

    return new Response(pdfBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="sermon-slides.pdf"',
      },
    })
  } catch (error) {
    console.error('Error generating sermon slides PDF', error)

    return new Response(
      JSON.stringify({ error: 'Failed to generate slides PDF' }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    )
  } finally {
    if (browser) {
      await browser.close()
    }
  }
}

