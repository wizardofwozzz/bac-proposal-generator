# BAC Brand Guidelines Reference

Extracted specifications from official BAC Brand Guidelines V2.0. Use this for ensuring brand compliance in generated documents.

## Color Palette

### Primary Colors
- **Blue**: `#0066FF` / `rgb(0, 102, 255)` - Main brand color, use for accents, highlights, interactive elements
- **Navy**: `#042A4C` / `rgb(4, 42, 76)` - Dark accent, headers on colored backgrounds
- **White**: `#FFFFFF` - Primary background color for documents

### Secondary Colors (Neutrals)
- **Grey 90**: `#041A37` - Darkest text
- **Grey 80**: `#171A1C` - Primary body text
- **Grey 70**: `#4D5358` - Secondary text
- **Grey 60**: `#686F78` - Tertiary text
- **Grey 50**: `#87929C` - Muted text
- **Grey 40**: `#A6AEB8` - Disabled/placeholder
- **Grey 30**: `#D2D9E0` - Borders, dividers
- **Grey 20**: `#E2E8EC` - Light backgrounds, table rows
- **Grey 10**: `#F6F8F8` - Subtle backgrounds
- **Hawkes Blue**: `#D5E2F6` - Light blue accent

### Color Usage Rules
- **White backgrounds**: Use Grey 90, Grey 80, Grey 70, Grey 60, Grey 50, or Blue for text
- **Grey 10 backgrounds**: Use Grey 90, Grey 80, Grey 70, Grey 50, or Blue for text
- **Blue backgrounds**: Use White or Hawkes Blue for text
- **Navy backgrounds**: Use White, Blue, Hawkes Blue, or Grey 40 for text

## Typography

### Primary Typeface: Moderat
- **Weights**: Regular, Medium, Bold
- **Usage**: Headings, emphasis, captions
- **Characteristics**: Modern, clean, slightly geometric

### Secondary Typeface: Suisse Int'l
- **Weights**: Light, Regular, Semibold
- **Usage**: Body text, paragraphs
- **Characteristics**: Neutral, readable, professional

### Typographic Scale (A4 Print)

| Element | Font | Weight | Size | Line Height | Letter Spacing |
|---------|------|--------|------|-------------|----------------|
| H1 | Moderat | Regular | 47pt | 48pt | -30 |
| H2 | Moderat | Medium | 34pt | 36pt | -25 |
| H3 | Suisse Int'l | Regular | 19pt | 24pt | -5 |
| H4 | Moderat | Bold (UPPERCASE) | 9pt | 12pt | 30 |
| Body Large | Suisse Int'l | Regular | 19pt | 24pt | -5 |
| Body Medium | Suisse Int'l | Regular | 14pt | 18pt | 0 |
| Body Small | Suisse Int'l | Regular | 9pt | 12pt | 0 |
| Caption | Moderat | Medium | 6pt | 8pt | 10 |
| Link Small | Suisse Int'l | Semibold | 9pt | 12pt | 0 |

### Web/Screen Equivalents (for HTML/CSS)
- H1: 3.5rem (56px)
- H2: 2.5rem (40px)
- H3: 1.75rem (28px)
- H4: 0.875rem (14px) uppercase
- Body: 1rem (16px)
- Small: 0.875rem (14px)

## Logo Usage

### Logo Variants
- **Primary**: Full color positive (HOR_Fullcolour_Positive_RGB.png)
- **Secondary**: Mono positive (HOR_Mono_Positive_RGB.png)
- **Alternate**: Mono negative for dark backgrounds (HOR_Mono_Negative_RGB.png)

### Logo Placement
- **Preferred positions**: Top left, Bottom left, Bottom right
- **Minimum size**: 92px / 32mm (screen/print)
- **Clearance**: Minimum space of X around logo (X = height of logo mark)

### Logo Color Rules
- **White/light backgrounds**: Use full color positive or mono positive
- **Grey 10 backgrounds**: Use full color positive or mono positive
- **Blue backgrounds**: Use white or mono negative
- **Navy backgrounds**: Use white or mono negative
- **Do NOT use**: Blue logo on blue background, poor contrast combinations

## Document Layout

### Page Structure
- **Margins**: Generous whitespace, approximately 15-20% of page width/height
- **Content width**: Max 70-80% of page width for optimal readability
- **Alignment**: Left-aligned text for body, centered or left for headings

### Spacing Principles
- More whitespace is better than cramped layouts
- Consistent spacing between elements (use multiples of 8px: 8, 16, 24, 32)
- Breathing room around headings, tables, and sections

## Tables

### Table Styling
- **Headers**: Blue background (#0066FF), white text, bold
- **Rows**: Alternating white and Grey 20 (#E2E8EC) or subtle borders
- **Borders**: Use Grey 30 (#D2D9E0) for subtle borders if needed
- **Cell padding**: 12-16px for comfortable spacing
- **Text**: Left-aligned for text, right-aligned for numbers

## Brand Voice (for content, not styling)

- **Straightforward**: Direct, clear, unambiguous language
- **Compelling**: Positive, encouraging, thought-provoking
- **Curious**: Inquisitive, analytical, questioning
- **Concise**: Focused, succinct, every word matters
- **Authoritative**: Knowledgeable, confident, fact-based

## Grammar & Mechanics

- **Spelling**: English (Australian)
- **Numbers**: Spell out one-nine, numerals for 10+
- **Capitalization**: Sentence case for body, Title Case for headings
- **Punctuation**: Single quotes, no Oxford commas (unless clarity requires)
- **Contractions**: Use them (we'd, isn't, etc.)

## Document-Specific Notes

### Proposals and Reports
- Include metadata table on cover: Document Version, Services, Prepared For, Prepared By, Created Date, Status
- Blue header rows in metadata tables
- Consistent heading hierarchy (don't skip levels)
- Page numbers bottom right (Grey 70)

### Cover Pages
- Logo top left
- Main title: Large, Moderat Regular, Navy or Grey 90
- Subtitle: Moderat Regular, Grey 70
- Metadata table: Blue headers, clean rows

### Content Pages
- Logo smaller in top left corner
- Section numbers optional (use if document is long/complex)
- Generous line-height for readability
- Break long sections with subheadings

## Accessibility Considerations

- Maintain sufficient contrast ratios (WCAG AA minimum):
  - Text on white: Use Grey 80 or darker
  - Text on Blue: Use White
  - Text on Navy: Use White or Hawkes Blue
- Don't rely on color alone to convey information
- Use semantic HTML structure (h1, h2, etc.)

## Print/PDF Specific

- Ensure backgrounds and colors are enabled for print
- Test page breaks don't split tables or sections awkwardly
- Logo should be high resolution (at least 300 DPI for print)
- Colors should be RGB (not CMYK) for screen viewing, but look professional
