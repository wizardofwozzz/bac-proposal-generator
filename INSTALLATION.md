# Installation & Setup Guide

Complete setup instructions for the BAC Presentation Generator skill.

## Prerequisites

- Node.js 14.0.0 or higher
- npm (included with Node.js)

## Installation Steps

### Step 1: Install Node.js Dependencies

The BAC Presentation Generator requires the `marked` library for robust markdown parsing.

```bash
cd .claude/skills/bac-presentation-generator/scripts
npm install
```

This will install:
- `marked` (v12.0.0) - Markdown parser (~50KB)
- Dependencies: ~1.5MB total

**Why marked.js?**
Version 2.0 replaces custom regex-based parsing with the industry-standard marked.js parser to properly handle complex nested structures, definition lists, and edge cases in slide content.

**First time only**: You only need to run `npm install` once. The node_modules directory will persist.

### Step 2: Verify Installation

Test that the conversion script works:

```bash
node convert_md_to_html.js --help
```

You should see usage instructions without errors.

### Step 3: Run Your First Conversion

Try converting the sample presentation:

```bash
node convert_md_to_html.js ../examples/sample-presentation.md test-output.html
```

If successful, you should see:
```
✓ Conversion completed successfully!
```

## Alternative Installation Methods

### Option A: Clone from GitHub

```bash
# Navigate to your Claude skills directory
cd ~/.claude/skills

# Clone the repository
git clone https://github.com/[your-org]/bac-presentation-generator.git

# Navigate to scripts directory and install dependencies
cd bac-presentation-generator/scripts
npm install
```

### Option B: Manual Installation

1. Download the skill package
2. Extract to your Claude skills directory:
   ```bash
   # Create the directory
   mkdir -p ~/.claude/skills/bac-presentation-generator

   # Extract the package
   unzip bac-presentation-generator.zip -d ~/.claude/skills/bac-presentation-generator
   ```
3. Install dependencies:
   ```bash
   cd ~/.claude/skills/bac-presentation-generator/scripts
   npm install
   ```

## Usage

### Basic Conversion

```bash
cd ~/.claude/skills/bac-presentation-generator/scripts
node convert_md_to_html.js <input.md> <output.html>
```

Example:
```bash
node convert_md_to_html.js my-presentation.md output.html
```

### Creating Your First Presentation

1. Create a markdown file with proper structure:

```markdown
---
title: My Presentation
title_main: Cloud Strategy
title_sub: Digital Transformation
client: Acme Corp
prepared_by: Business Cloud Holdings Pty Ltd
date: 2025-01-25
version: 1.0
---

# Cloud Strategy
## Digital Transformation

---

## Agenda

- Current state
- Strategy overview
- Next steps

---
```

2. Run the conversion:
```bash
node convert_md_to_html.js my-presentation.md my-presentation.html
```

3. Open the HTML file in your browser

## PDF Export Guide

### Overview

The BAC Presentation Generator creates HTML slides that can be exported to PDF using your browser's print functionality. This gives you full control over the PDF output settings.

### Why Manual PDF Generation?

- **Minimal dependencies**: Only marked.js (~1.5MB) instead of Puppeteer and Chromium (~300MB)
- **Smaller package size**: Skill is ~1.5MB instead of 77MB
- **User control**: Full control over PDF settings and quality
- **Compatibility**: Works with any modern browser

### Step-by-Step PDF Export

#### 1. Open the HTML Presentation

Double-click the generated `.html` file, or:
- Right-click → "Open with" → [Your preferred browser]

Recommended browsers:
- Google Chrome (best print-to-PDF support)
- Microsoft Edge
- Safari (Mac)
- Firefox

#### 2. Open Print Dialog

- **Mac**: Press `Cmd+P`
- **Windows**: Press `Ctrl+P`
- **Linux**: Press `Ctrl+P`

#### 3. Configure Print Settings

**CRITICAL SETTINGS** (must be configured correctly):

##### Destination
Select: **"Save as PDF"** or **"Microsoft Print to PDF"**

##### Paper Size
Best option: **Custom size** - 1920px × 1080px (16:9)

If custom size not available:
- **A4 Landscape** (recommended)
- **Letter Landscape**
- **Tabloid Landscape** (closest to 16:9)

##### Background Graphics
**MUST BE ENABLED** ✓

This setting is CRITICAL. Without it:
- ❌ All brand colors will be missing
- ❌ Blue gradient backgrounds on section slides will be white
- ❌ Blue table headers will be grey
- ❌ Logo may not appear
- ❌ Footer styling will be lost

How to enable:
- **Chrome/Edge**: Click "More settings" → Check "Background graphics"
- **Safari**: Click "Show Details" → Check "Print backgrounds"
- **Firefox**: Click "More settings" → Check "Print backgrounds"

##### Headers and Footers
**MUST BE DISABLED** ✗

Turn off browser-generated headers and footers:
- Uncheck "Headers and footers"
- Slide footers are built into the slides themselves

##### Margins
Select: **None** or **Minimum**

This ensures slides fill the entire page without extra whitespace.

##### Scale
Select: **100%** or **Default**

Do not shrink or enlarge the content.

#### 4. Preview and Verify

Before saving, check the print preview:
- ✅ All slides visible with colors
- ✅ One slide per page
- ✅ Logo appears on title slide
- ✅ Section slides have blue gradient background
- ✅ Tables have blue headers
- ✅ Footer on content slides
- ✅ No browser-generated page numbers

If colors are missing → Go back and enable "Background graphics"

#### 5. Save the PDF

1. Click **"Save"** or **"Print"** button
2. Choose a descriptive filename
   - Example: `Cloud-Strategy-Presentation-v1.0.pdf`
3. Select save location
4. Click **"Save"**

#### 6. Verify PDF Output

Open the saved PDF and verify:
- All slides present and in correct order
- Colors are accurate and vibrant
- Logo is high quality
- Text is crisp and readable
- One slide per page
- No cut-off content

### Browser-Specific Instructions

#### Google Chrome / Microsoft Edge

1. Press `Cmd+P` (Mac) or `Ctrl+P` (Windows)
2. Destination: "Save as PDF"
3. Click "More settings"
4. Paper size: Select "Custom" → Enter 1920 x 1080 (or select "A4 Landscape")
5. **Background graphics: ✓ ENABLE**
6. Headers and footers: ✗ Disable
7. Margins: None
8. Scale: Default
9. Click "Save"

#### Safari (Mac)

1. Press `Cmd+P`
2. PDF dropdown (bottom-left) → "Save as PDF"
3. Click "Show Details"
4. Paper Size: "A4" (Landscape)
5. **Print backgrounds: ✓ ENABLE**
6. Scale: 100%
7. Click "Save"

#### Firefox

1. Press `Cmd+P` (Mac) or `Ctrl+P` (Windows)
2. Destination: "Save to PDF"
3. Click "More settings"
4. Paper size: "A4" (Landscape orientation)
5. **Print backgrounds: ✓ ENABLE**
6. Headers and footers: ✗ Disable
7. Margins: None
8. Click "Save"

### Troubleshooting PDF Export

#### Colors are missing in PDF
**Cause**: "Background graphics" not enabled
**Solution**: Re-export PDF with "Background graphics" enabled

#### Slides are cut off
**Cause**: Wrong paper size or margins
**Solution**: Use landscape orientation and set margins to "None"

#### Browser headers/footers appear
**Cause**: Headers and footers not disabled
**Solution**: Turn off "Headers and footers" in print settings

#### Multiple slides per page
**Cause**: Page scaling or zoom
**Solution**: Set scale to 100% or Default

#### PDF file size is too large
**Cause**: High-resolution images or unoptimized settings
**Solution**: This is normal for presentations with images. Typical size: 1-5MB

#### Fonts look different
**Cause**: System font fallbacks
**Solution**: This is expected. The template uses web-safe fonts that render consistently.

## Advanced Usage

### Custom Logo

Replace the logo file:
```bash
# Backup original
cp assets/HOR_Fullcolour_Positive_RGB.png assets/HOR_Fullcolour_Positive_RGB.png.backup

# Add your custom logo (must be PNG)
cp /path/to/your/logo.png assets/HOR_Fullcolour_Positive_RGB.png
```

### Batch Conversion

Convert multiple presentations:
```bash
#!/bin/bash
for file in presentations/*.md; do
    output="${file%.md}.html"
    node convert_md_to_html.js "$file" "$output"
done
```

### Integration with CI/CD

```yaml
# Example GitHub Action
name: Generate Presentations
on: [push]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '14'
      - name: Convert presentations
        run: |
          cd scripts
          node convert_md_to_html.js ../presentations/input.md ../presentations/output.html
```

## Updating the Skill

To update to the latest version:

```bash
cd ~/.claude/skills/bac-presentation-generator
git pull origin main

# If package.json changed, reinstall dependencies
cd scripts
npm install
```

Or download the latest release, replace the files, and run `npm install` in the scripts directory.

## Uninstallation

To remove the skill:

```bash
rm -rf ~/.claude/skills/bac-presentation-generator
```

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review **README.md** for usage guidance
3. Examine `examples/sample-presentation-output.pdf` for reference quality
4. Check `reference/BRAND_GUIDELINES.md` for brand specifications

## Next Steps

1. Try converting the sample presentation
2. Create your first custom presentation
3. Export to PDF following the guide above
4. Review brand compliance checklist in `reference/VALIDATION_CHECKLIST.md`
