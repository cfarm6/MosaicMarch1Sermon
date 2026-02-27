# MDX Slideshow with BibTeX Citations

A Next.js slideshow application that supports MDX content with BibTeX citation management.

## Features

- **MDX Support**: Write slides in MDX format with full markdown and React component support
- **Single Document**: All slides in one MDX file, separated by H1 headers (`#`)
- **BibTeX Citations**: Reference citations using `[@citationKey]` syntax
- **Bible Verses**: Include Bible verses with automatic text fetching using `<BibleVerse>` component
- **Clickable Links**: Citations display as clickable links at the bottom of each slide
- **Tailwind CSS**: Styled with Tailwind CSS for a modern, accessible interface
- **Keyboard Navigation**: Use arrow keys or spacebar to navigate slides

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create your slides in `content/slides.mdx`:
```mdx
# First Slide

This is the first slide with a citation [@example].

# Second Slide

More content here with another citation [@example].
```

3. Add your bibliography in `content/references.bib`:
```bibtex
@article{example,
  title = {Example Article},
  author = {Author, A.},
  year = {2024},
  url = {https://example.com/article}
}
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Writing Slides

- Use H1 headers (`#`) to separate slides
- Use standard markdown syntax for formatting
- Reference citations with `[@citationKey]` where `citationKey` matches a key in your `.bib` file
- Include Bible verses using the `<BibleVerse>` component:

```mdx
<BibleVerse verse="John 3:16" translation="ESV" />
<BibleVerse verse="Romans 8:28-30" translation="NIV" />
```

The `verse` prop accepts standard Bible references (e.g., "John 3:16", "Romans 8:28-30").
The `translation` prop is optional and defaults to "ESV" if not specified.

**Supported translations**: BSB (Berean Standard Bible - used as ESV default), KJV, NET, ASV, WEB, GNV, DBY, BBE, DRA

**Note**: The Free Use Bible API may not have all standard translations (ESV, NIV, etc.). The API uses BSB as a high-quality alternative for ESV requests.

**Note**: This uses the [Free Use Bible API](https://bible.helloao.org/docs/reference/) which requires no API key and is free to use.

### Citations

Citations are automatically extracted from each slide and displayed at the bottom as clickable links. If a citation has a `url` field in the `.bib` file, it will be clickable and open in a new tab.

### Navigation

- **Arrow Right** or **Spacebar**: Next slide
- **Arrow Left**: Previous slide
- **Buttons**: Use the Previous/Next buttons in the bottom right

## Project Structure

```
/
├── app/
│   ├── layout.tsx          # Root layout with Base UI provider
│   ├── page.tsx            # Main page that loads MDX and .bib
│   └── globals.css         # Global styles
├── components/
│   ├── Slide.tsx           # Individual slide wrapper
│   ├── Slideshow.tsx       # Main slideshow container
│   ├── SlideshowClient.tsx  # Client-side slideshow renderer
│   ├── Citation.tsx        # Citation link component
│   ├── CitationList.tsx  # List of citations for a slide
│   └── BibleVerse.tsx      # Bible verse component
├── app/
│   └── api/
│       └── bible/
│           └── route.ts    # API route for fetching Bible verses
├── lib/
│   ├── bibtex.ts           # BibTeX parser utility
│   └── slides.ts           # Slide parsing utilities
├── content/
│   ├── slides.mdx          # Main slideshow document
│   └── references.bib      # Bibliography file
└── mdx-components.tsx      # Global MDX component definitions
```

## Technologies

- **Next.js 14**: React framework with App Router
- **MDX**: Markdown with JSX support
- **Tailwind CSS**: Utility-first CSS framework for styling
- **bibtex-parser-js**: BibTeX file parsing
- **react-markdown**: Markdown rendering
- **Free Use Bible API**: Free Bible API for verse text (no API key required) - [https://bible.helloao.org](https://bible.helloao.org/docs/reference/)

