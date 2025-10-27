#!/usr/bin/env node

/**
 * BAC Presentation Generator - Markdown to HTML Converter
 *
 * Converts markdown files to BAC-branded HTML presentations with proper styling,
 * typography, and brand compliance.
 *
 * Usage: node convert_md_to_html.js <input.md> <output.html>
 */

const fs = require('fs');
const path = require('path');
const { marked } = require('marked');

// Check for required arguments
if (process.argv.length < 4) {
    console.error('Usage: node convert_md_to_html.js <input.md> <output.html>');
    console.error('Example: node convert_md_to_html.js presentation.md output.html');
    process.exit(1);
}

const inputFile = process.argv[2];
const outputFile = process.argv[3];

// Verify input file exists
if (!fs.existsSync(inputFile)) {
    console.error(`Error: Input file "${inputFile}" not found.`);
    process.exit(1);
}

/**
 * Preprocess markdown before marked.js parsing
 * Handles BAC-specific patterns that need special treatment
 */
function preprocessMarkdown(markdown) {
    // Mark definition lists: **Term:** definition (NOT if followed by list marker)
    markdown = markdown.replace(/^\*\*([^*\n]+):\*\*\s+(?![-*+]\s)(.+)$/gm, (match, term, def) => {
        return `<!-- DL_ITEM|${term}|${def} -->`;
    });

    // Mark diagram blocks
    markdown = markdown.replace(/^```(diagram|ascii|plaintext)\n([\s\S]*?)```$/gm, (match, lang, content) => {
        if (lang === 'diagram' || lang === 'ascii') {
            return `<!-- DIAGRAM_START -->\n\`\`\`\n${content}\`\`\`\n<!-- DIAGRAM_END -->`;
        }
        return match;
    });

    return markdown;
}

/**
 * Postprocess HTML after marked.js conversion
 * Handles BAC-specific patterns and cleanup
 */
function postprocessHTML(html) {
    // Convert definition list markers
    html = html.replace(/<!-- DL_ITEM\|([^|]+)\|([^>]+) -->/g, '<dl class="definition-list"><dt>$1</dt><dd>$2</dd></dl>');

    // Merge consecutive definition lists
    html = html.replace(/<\/dl>\s*<dl class="definition-list">/g, '');

    // Wrap diagram code blocks
    html = html.replace(/<!-- DIAGRAM_START -->\s*<pre><code>([\s\S]*?)<\/code><\/pre>\s*<!-- DIAGRAM_END -->/g, '<div class="diagram"><pre>$1</pre></div>');

    // Auto-link emails
    html = html.replace(/(?<!href="|>)([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})(?![^<]*<\/a>)/g, '<a href="mailto:$1">$1</a>');

    // Auto-link Australian phone numbers
    html = html.replace(/(?<!href="|>)(\+61\s?\d{1}\s?\d{4}\s?\d{4})(?![^<]*<\/a>)/g, (match) => {
        const cleanNumber = match.replace(/\s/g, '');
        return `<a href="tel:${cleanNumber}">${match}</a>`;
    });

    return html;
}

/**
 * Convert markdown to HTML using marked.js
 * Applies preprocessing and postprocessing for BAC-specific patterns
 */
function convertMarkdownToHTML(markdown) {
    let processed = preprocessMarkdown(markdown);
    let html = marked.parse(processed);
    html = postprocessHTML(html);
    return html;
}

/**
 * Escape HTML special characters
 */
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

/**
 * Parse frontmatter from markdown
 * Returns { metadata, content }
 */
function parseFrontmatter(markdown) {
    const frontmatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/;
    const match = markdown.match(frontmatterRegex);

    if (!match) {
        return { metadata: {}, content: markdown };
    }

    const frontmatterText = match[1];
    const content = match[2];

    const metadata = {};
    const lines = frontmatterText.split('\n');

    lines.forEach(line => {
        const colonIndex = line.indexOf(':');
        if (colonIndex === -1) return;

        const key = line.substring(0, colonIndex).trim();
        const value = line.substring(colonIndex + 1).trim().replace(/^["']|["']$/g, '');
        metadata[key] = value;
    });

    return { metadata, content };
}

/**
 * Generate metadata table rows HTML
 */
function generateMetadataRows(metadata) {
    const excludeKeys = ['title', 'title_main', 'title_sub'];
    const rows = [];

    for (const [key, value] of Object.entries(metadata)) {
        if (excludeKeys.includes(key.toLowerCase())) continue;

        const displayKey = key
            .split('_')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');

        rows.push(`<tr><td>${displayKey}</td><td>${value}</td></tr>`);
    }

    return rows.join('\n');
}

/**
 * Detect slide type based on content
 */
function detectSlideType(markdown, isFirstSlide, isLastSlide, metadata) {
    const trimmed = markdown.trim();

    // First slide with H1 + H2 = title slide
    if (isFirstSlide && trimmed.match(/^#\s+.+/m) && trimmed.match(/^##\s+.+/m)) {
        return 'title';
    }

    // Last slide with "Thank You" or "Questions" = closing slide
    if (isLastSlide) {
        const lowerContent = trimmed.toLowerCase();
        if (lowerContent.includes('thank you') ||
            lowerContent.includes('questions?') ||
            lowerContent.match(/^#\s+(thank you|questions?)/im)) {
            return 'closing';
        }
    }

    // Only H1 (and maybe H2) = section slide
    const h1Match = trimmed.match(/^#\s+(.+)$/m);
    const hasOtherContent = trimmed.replace(/^#\s+.+$/gm, '').replace(/^##\s+.+$/gm, '').trim().length > 0;

    if (h1Match && !hasOtherContent) {
        return 'section';
    }

    // Otherwise, content slide
    return 'content';
}

/**
 * Generate slide HTML based on type
 */
function generateSlideHTML(slideMarkdown, slideType, slideNumber, totalSlides, metadata, logoPath, negativeLogoPath) {
    let slideHTML = '';

    if (slideType === 'title') {
        // Extract H1 and H2
        const h1Match = slideMarkdown.match(/^#\s+(.+)$/m);
        const h2Match = slideMarkdown.match(/^##\s+(.+)$/m);

        const mainTitle = h1Match ? h1Match[1].trim() : (metadata.title_main || 'Presentation');
        const subTitle = h2Match ? h2Match[1].trim() : (metadata.title_sub || '');

        // Generate metadata table if metadata exists
        const metadataRows = generateMetadataRows(metadata);
        let metadataTable = '';
        if (metadataRows) {
            metadataTable = `
        <div class="metadata-table">
            <table>
                <thead>
                    <tr>
                        <th>Property</th>
                        <th>Value</th>
                    </tr>
                </thead>
                <tbody>
                    ${metadataRows}
                </tbody>
            </table>
        </div>`;
        }

        slideHTML = `
    <div class="slide title-slide">
        <img src="${logoPath}" alt="BAC Logo" class="logo">
        <div class="title-slide-content">
            <h1>${mainTitle}</h1>
            <h2>${subTitle}</h2>
        </div>
        ${metadataTable}
    </div>`;
    } else if (slideType === 'section') {
        // Extract H1 and optional H2
        const h1Match = slideMarkdown.match(/^#\s+(.+)$/m);
        const h2Match = slideMarkdown.match(/^##\s+(.+)$/m);

        const heading = h1Match ? h1Match[1].trim() : '';
        const subheading = h2Match ? h2Match[1].trim() : '';

        slideHTML = `
    <div class="slide section-slide">
        <h1>${heading}</h1>
        ${subheading ? `<h2>${subheading}</h2>` : ''}
        <div class="slide-footer">
            <span class="company">© 2025 Business Cloud Holdings Pty Ltd</span>
            <span class="slide-number">${slideNumber} / ${totalSlides}</span>
        </div>
    </div>`;
    } else if (slideType === 'closing') {
        // Closing slide - negative logo on dark background
        slideHTML = `
    <div class="slide closing-slide">
        <img src="${negativeLogoPath}" alt="BAC Logo" class="logo-large">
        <div class="slide-footer">
            <span class="company">© 2025 Business Cloud Holdings Pty Ltd</span>
            <span class="slide-number">${slideNumber} / ${totalSlides}</span>
        </div>
    </div>`;
    } else {
        // Content slide
        const htmlContent = convertMarkdownToHTML(slideMarkdown);

        slideHTML = `
    <div class="slide content-slide">
        <img src="${logoPath}" alt="BAC Logo" class="logo-watermark">
        <div class="slide-content">
            ${htmlContent}
        </div>
        <div class="slide-footer">
            <span class="company">© 2025 Business Cloud Holdings Pty Ltd</span>
            <span class="slide-number">${slideNumber} / ${totalSlides}</span>
        </div>
    </div>`;
    }

    return slideHTML;
}

/**
 * Load logo as base64 data URI
 */
function getLogoPath() {
    const skillDir = path.dirname(path.dirname(__filename));
    const logoPath = path.join(skillDir, 'assets', 'HOR_Fullcolour_Positive_RGB.png');

    if (fs.existsSync(logoPath)) {
        const logoData = fs.readFileSync(logoPath);
        const base64Logo = logoData.toString('base64');
        return `data:image/png;base64,${base64Logo}`;
    }

    // Fallback if logo not found
    return '';
}

/**
 * Load negative logo (white on transparent) for dark backgrounds
 * Uses mono (single color) version for clean appearance
 */
function getNegativeLogoPath() {
    const skillDir = path.dirname(path.dirname(__filename));
    const logoPath = path.join(skillDir, 'assets', 'HOR_Mono_Negative_RGB.png');

    if (fs.existsSync(logoPath)) {
        const logoData = fs.readFileSync(logoPath);
        const base64Logo = logoData.toString('base64');
        return `data:image/png;base64,${base64Logo}`;
    }

    // Fallback to fullcolour negative if mono not found
    const fallbackPath = path.join(skillDir, 'assets', 'HOR_Fullcolour_Negative_RGB.png');
    if (fs.existsSync(fallbackPath)) {
        const logoData = fs.readFileSync(fallbackPath);
        const base64Logo = logoData.toString('base64');
        return `data:image/png;base64,${base64Logo}`;
    }

    // Final fallback to positive logo
    return getLogoPath();
}

/**
 * Main conversion function
 */
function convertPresentation(inputPath, outputPath) {
    console.log(`Reading markdown file: ${inputPath}`);
    const markdownContent = fs.readFileSync(inputPath, 'utf-8');

    console.log('Parsing frontmatter and content...');
    const { metadata, content } = parseFrontmatter(markdownContent);

    console.log('Splitting content into slides...');
    // Split by --- (slide delimiter)
    const slideDelimiter = /\n---\s*\n/;
    const slides = content.split(slideDelimiter);

    console.log(`Found ${slides.length} slide(s)`);

    console.log('Detecting slide types and generating HTML...');
    const logoPath = getLogoPath();
    const negativeLogoPath = getNegativeLogoPath();
    const totalSlides = slides.length;
    const slideHTMLArray = [];

    slides.forEach((slideMarkdown, index) => {
        const slideNumber = index + 1;
        const isFirstSlide = index === 0;
        const isLastSlide = index === totalSlides - 1;

        const slideType = detectSlideType(slideMarkdown, isFirstSlide, isLastSlide, metadata);
        console.log(`  Slide ${slideNumber}: ${slideType}`);

        const slideHTML = generateSlideHTML(
            slideMarkdown,
            slideType,
            slideNumber,
            totalSlides,
            metadata,
            logoPath,
            negativeLogoPath
        );

        slideHTMLArray.push(slideHTML);
    });

    console.log('Loading template...');
    const skillDir = path.dirname(path.dirname(__filename));
    const templatePath = path.join(skillDir, 'templates', 'bac-presentation-template.html');

    if (!fs.existsSync(templatePath)) {
        console.error(`Error: Template file not found at ${templatePath}`);
        process.exit(1);
    }

    let template = fs.readFileSync(templatePath, 'utf-8');

    console.log('Populating template with slides...');

    // Replace placeholders
    const presentationTitle = metadata.title || metadata.title_main || 'BAC Presentation';
    template = template.replace(/{{PRESENTATION_TITLE}}/g, presentationTitle);
    template = template.replace(/{{SLIDES}}/g, slideHTMLArray.join('\n'));

    // Clean up any remaining placeholders
    template = template.replace(/{{[^}]+}}/g, '');

    console.log(`Writing HTML to: ${outputPath}`);
    fs.writeFileSync(outputPath, template, 'utf-8');

    console.log('✓ HTML conversion completed successfully!');

    return outputPath;
}

// Run conversion
try {
    const htmlPath = convertPresentation(inputFile, outputFile);

    console.log(`\n✓ Conversion completed successfully!`);
    console.log(`\nOutput file: ${htmlPath}`);
    console.log('\n📄 To generate PDF:');
    console.log('   1. Open the HTML file in your browser');
    console.log('   2. Press Cmd+P (Mac) or Ctrl+P (Windows)');
    console.log('   3. Select "Save as PDF"');
    console.log('   4. IMPORTANT: Enable "Background graphics" in print settings');
    console.log('   5. Set paper size to "1920 x 1080" or use default');
    console.log('   6. Turn off headers/footers\n');
} catch (error) {
    console.error('Error during conversion:', error.message);
    console.error(error.stack);
    process.exit(1);
}
