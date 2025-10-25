# Brand Compliance Validation Checklist - Presentations

Use this checklist to validate generated HTML presentations for BAC brand compliance before delivery.

## Pre-Export Validation (HTML Review)

### Visual Inspection

Open the HTML file in a browser and verify:

#### Colors
- [ ] Primary blue (#0066FF) used for links, table headers, accents
- [ ] Navy (#042A4C) used for slide headings and section slide backgrounds
- [ ] Text colors are from BAC grey palette (Grey 90, 80, 70, 60)
- [ ] No unauthorized colors present (check backgrounds, borders, text)
- [ ] Section slides have blue gradient background (navy → blue)
- [ ] Content slides have white background
- [ ] Title slide has subtle gradient background

#### Logo
- [ ] Logo appears on title slide (top-left)
- [ ] Logo is full-color positive variant (HOR_Fullcolour_Positive_RGB)
- [ ] Logo has adequate clearance/whitespace around it
- [ ] Logo is not distorted or pixelated
- [ ] Logo size is appropriate (visible but not overwhelming)

#### Typography
- [ ] Title slide H1 is very large (6rem), light weight
- [ ] Title slide H2 is large (3.5rem), subtitle styling
- [ ] Content slide H2 headings are large (4rem), navy blue
- [ ] Section slide H1 is very large (7rem), white text
- [ ] Body text is readable size (2rem)
- [ ] Line height provides adequate spacing
- [ ] No font mismatches or inconsistent sizing
- [ ] Headings use proper hierarchy (H2, H3, H4)

#### Slide Layout & Spacing
- [ ] All slides are 16:9 aspect ratio (1920×1080px)
- [ ] Generous whitespace around all slide content
- [ ] Consistent padding on all slides (100-140px)
- [ ] Slides are visually balanced
- [ ] No cramped or crowded slides
- [ ] Content is properly aligned (left for content, center for sections)

#### Slide Types
- [ ] Title slide detected correctly (H1 + H2, logo, metadata)
- [ ] Section slides detected correctly (H1 only, gradient background)
- [ ] Content slides detected correctly (H2 + content, white background)
- [ ] First slide is title slide
- [ ] Section slides have centered text
- [ ] Content slides have top-aligned content

#### Tables
- [ ] Headers have blue background (#0066FF)
- [ ] Header text is white and bold
- [ ] Rows alternate between white and grey 10 (#F6F8F8)
- [ ] Cell padding is comfortable (18-24px)
- [ ] Table text size is appropriate (1.6rem)
- [ ] Tables fit within slide width
- [ ] Text alignment is appropriate (left for text, right for numbers)

#### Lists
- [ ] Bullet points are properly styled
- [ ] List items use blue color for markers
- [ ] List item text is large enough (2.2rem)
- [ ] Nested lists are properly indented
- [ ] Line spacing is adequate
- [ ] No overly long list items

#### Content Elements
- [ ] Code blocks have grey background
- [ ] Blockquotes have blue left border and light blue background
- [ ] Links are blue and properly styled
- [ ] Horizontal rules are subtle grey (if used)
- [ ] All formatting is consistent throughout

### Slide Footers

- [ ] Title slide has NO footer (by design)
- [ ] Section slides have footer with company name and slide number
- [ ] Content slides have footer with company name and slide number
- [ ] Footer text is legible (1.3rem)
- [ ] Footer is positioned at bottom of slide
- [ ] Footer has border-top separator
- [ ] Slide numbers are correct (e.g., "2 / 19")
- [ ] Company name is "Business Cloud Holdings Pty Ltd"

### Title Slide

- [ ] Logo positioned top-left
- [ ] Main title (title_main) is large and prominent
- [ ] Subtitle (title_sub) is visible below main title
- [ ] Metadata table is present (if metadata provided)
- [ ] Metadata table has blue header row
- [ ] Metadata values are accurate and up-to-date
- [ ] Title slide has professional appearance
- [ ] Adequate whitespace on title slide
- [ ] Gradient background is subtle and professional

### Section Slides

- [ ] Section slides use H1 for main heading
- [ ] Heading is centered on slide
- [ ] Background is blue gradient (navy to blue)
- [ ] Text color is white (high contrast)
- [ ] Optional H2 subtitle appears below H1
- [ ] No other content on section slides
- [ ] Footer is visible with white text

### Content Slides

- [ ] Each content slide has H2 heading at top
- [ ] H2 heading has blue bottom border
- [ ] Content is properly formatted (lists, tables, text)
- [ ] All markdown elements converted correctly
- [ ] No raw markdown syntax visible (e.g., `#`, `**`, `|`, `---`)
- [ ] Images (if any) are displayed correctly
- [ ] Code blocks preserve formatting
- [ ] Lists are properly nested

## Print Preview Validation

Press Cmd/Ctrl + P to open print preview:

### Print Settings Check
- [ ] "Background graphics" option is ENABLED
- [ ] Paper size is landscape (A4 Landscape or custom 1920×1080)
- [ ] Margins are set to "None" or "Minimum"
- [ ] Headers/footers are OFF (browser-generated)
- [ ] Destination is "Save as PDF"
- [ ] Scale is 100% or Default

### Print Preview Inspection
- [ ] All colors visible in preview (blue, navy, gradients, greys)
- [ ] Logo appears on title slide in preview
- [ ] Section slides show blue gradient backgrounds
- [ ] One slide per page (exactly)
- [ ] No slides split across multiple pages
- [ ] All slides render correctly
- [ ] Text is not cut off at slide edges
- [ ] Footer areas show company name and slide numbers
- [ ] No browser-generated headers/footers visible

### Page Breaks
- [ ] Each slide is a separate page
- [ ] Title slide is page 1
- [ ] No blank pages between slides
- [ ] Total page count matches slide count
- [ ] Content does not overflow slide boundaries

## Post-Export Validation (PDF Review)

After saving as PDF, open the PDF file:

### PDF Quality
- [ ] All slides present and in correct order
- [ ] Colors are accurate and vibrant
- [ ] Text is crisp and readable (not blurry or pixelated)
- [ ] Logo is high quality on title slide
- [ ] Gradients are smooth (no banding)
- [ ] No rendering artifacts or glitches
- [ ] File size is reasonable (typically 1-5MB)

### PDF Functionality
- [ ] Links are clickable (if internal/external links present)
- [ ] Document can be printed from PDF
- [ ] Text is selectable (not rendered as image)
- [ ] PDF opens correctly in different viewers (Preview, Acrobat, Chrome)
- [ ] Metadata (title, author) is correct in PDF properties
- [ ] Page count matches slide count

### PDF Content
- [ ] All content from HTML is present in PDF
- [ ] No missing slides or truncated text
- [ ] Tables are complete and formatted correctly
- [ ] Images (if any) are sharp and correctly positioned
- [ ] Slide numbers are sequential and correct
- [ ] Footer content is accurate on all slides

### PDF Slide-by-Slide Check
- [ ] Slide 1 (Title): Logo, titles, metadata visible
- [ ] Section slides: Gradient backgrounds, white text, centered
- [ ] Content slides: White backgrounds, proper formatting
- [ ] Last slide: Complete and properly formatted
- [ ] All slide footers: Company name and numbers correct

## Brand Voice & Content (Manual Review)

While not automated, review content for:

### Voice Compliance
- [ ] Tone is straightforward and direct
- [ ] Language is compelling and positive
- [ ] Content is concise (minimal text per slide)
- [ ] Writing is authoritative and fact-based
- [ ] Bullet points are action-oriented

### Grammar & Mechanics
- [ ] Spelling: English (Australian) - "organisation," "analyse," etc.
- [ ] Numbers: One-nine spelled out, 10+ as numerals
- [ ] Capitalization: Title Case for headings, Sentence case for bullets
- [ ] Punctuation: Single quotes, minimal Oxford commas
- [ ] Contractions used naturally (we'd, isn't, etc.)

### Presentation Best Practices
- [ ] Each slide has a clear purpose
- [ ] Text is minimal and scannable
- [ ] Key points are highlighted
- [ ] Data is presented visually (tables, not long paragraphs)
- [ ] Slide sequence flows logically
- [ ] No overly text-heavy slides
- [ ] Call-to-action slides are clear

## Common Issues to Watch For

### Immediate Fails
❌ Wrong colors (non-BAC palette)
❌ Missing or incorrect logo
❌ Table headers not blue
❌ Inconsistent typography
❌ Raw markdown syntax visible
❌ Slides not separated (multiple slides on one page in PDF)
❌ Wrong aspect ratio (not 16:9)
❌ Missing slide footers on content slides

### Warnings (Fix if Possible)
⚠️ Slightly inconsistent spacing between slides
⚠️ Minor font size inconsistencies
⚠️ Suboptimal heading hierarchy
⚠️ Very long tables that don't fit on one slide
⚠️ Overly text-heavy content slides
⚠️ Missing section dividers between major topics

### Nice to Have (Optional Improvements)
✨ Agenda slide near the beginning
✨ Section dividers for major topics
✨ Consistent use of bold for emphasis
✨ Parallel structure in bullet points
✨ Thank you / Q&A slide at the end
✨ Contact information on final slide

## Sign-Off

Once all critical items are checked:

**Reviewed by**: _________________
**Date**: _________________
**Presentation**: _________________
**Status**: ☐ Approved  ☐ Needs Revision  ☐ Rejected

**Notes**:
_______________________________________________
_______________________________________________
_______________________________________________

## Quick Reference: Must-Pass Criteria

For a presentation to pass validation, it MUST have:

1. ✅ Only BAC brand colors (blue, navy, greys)
2. ✅ Correct logo on title slide
3. ✅ 16:9 aspect ratio (1920×1080px)
4. ✅ Three slide types correctly detected
5. ✅ Blue table headers with white text
6. ✅ Professional spacing and layout
7. ✅ Correct typography hierarchy
8. ✅ Footer on content/section slides
9. ✅ One slide per page in PDF
10. ✅ Colors visible in PDF export (background graphics enabled)

If any of these fail, the presentation is **NOT COMPLIANT** and must be regenerated or fixed.

## Slide Type Validation

Use this reference to verify slide types are correctly detected:

### Title Slide
- First slide only
- Contains H1 + H2
- Logo present
- Metadata table present
- Light gradient background
- NO footer

### Section Slide
- Contains ONLY H1 (or H1 + H2)
- No bullet points, paragraphs, or tables
- Blue gradient background
- Centered text, white color
- Footer present

### Content Slide
- Contains H2 + content (lists, tables, paragraphs)
- White background
- Top-aligned layout
- Footer present
- Navy H2 heading with blue bottom border
