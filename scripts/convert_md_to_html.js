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
 * Improved markdown to HTML converter
 * Adapted from document generator for inline content within slides
 */
function convertMarkdownToHTML(markdown) {
    let html = markdown;

    // PHASE 1: Block-level elements

    // Convert headers (must be done first)
    html = html.replace(/^######\s+(.+)$/gm, '<h6>$1</h6>');
    html = html.replace(/^#####\s+(.+)$/gm, '<h5>$1</h5>');
    html = html.replace(/^####\s+(.+)$/gm, '<h4>$1</h4>');
    html = html.replace(/^###\s+(.+)$/gm, '<h3>$1</h3>');
    html = html.replace(/^##\s+(.+)$/gm, '<h2>$1</h2>');
    html = html.replace(/^#\s+(.+)$/gm, '<h1>$1</h1>');

    // Convert horizontal rules
    html = html.replace(/^---\s*$/gm, '<hr>');
    html = html.replace(/^\*\*\*\s*$/gm, '<hr>');

    // Convert code blocks
    html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, (match, lang, code) => {
        return `<pre><code class="language-${lang || 'plaintext'}">${escapeHtml(code)}</code></pre>`;
    });

    // Convert tables (basic GFM table support)
    html = html.replace(/^\|(.+)\|$/gm, (match, content) => {
        const cells = content.split('|').map(c => c.trim()).filter(c => c);
        const cellTags = cells.map(c => {
            // Check if this is a separator row
            if (c.match(/^:?-+:?$/)) {
                return null;
            }
            return `<td>${c}</td>`;
        });

        if (cellTags.every(c => c === null)) {
            return ''; // Skip separator rows
        }

        return '<tr>' + cellTags.join('') + '</tr>';
    });

    // Wrap table rows in table tags
    html = html.replace(/(<tr>.*?<\/tr>\s*)+/gs, (match) => {
        const rows = match.match(/<tr>.*?<\/tr>/gs);
        if (!rows || rows.length === 0) return match;

        const headerRow = rows[0].replace(/<td>/g, '<th>').replace(/<\/td>/g, '</th>');
        const bodyRows = rows.slice(1).join('\n');

        return `<table>\n<thead>\n${headerRow}\n</thead>\n<tbody>\n${bodyRows}\n</tbody>\n</table>`;
    });

    // Convert blockquotes
    html = html.replace(/^>\s+(.+)$/gm, (match, content) => {
        return `<blockquote-line>${content}</blockquote-line>`;
    });
    html = html.replace(/(<blockquote-line>.*?<\/blockquote-line>\s*)+/gs, (match) => {
        const content = match.replace(/<\/?blockquote-line>/g, ' ').trim();
        return `<blockquote>${content}</blockquote>`;
    });

    // Convert unordered lists
    html = html.replace(/^\s*[-*+]\s+(.+)$/gm, '<li>$1</li>');
    html = html.replace(/(<li>.*?<\/li>\s*)+/gs, '<ul>$&</ul>');

    // Convert ordered lists
    html = html.replace(/^\s*\d+\.\s+(.+)$/gm, (match, content) => {
        if (match.includes('<li>')) return match;
        return `<li-num>${content}</li-num>`;
    });
    html = html.replace(/(<li-num>.*?<\/li-num>\s*)+/gs, (match) => {
        const items = match.replace(/<li-num>/g, '<li>').replace(/<\/li-num>/g, '</li>');
        return `<ol>${items}</ol>`;
    });

    // PHASE 2: Inline elements

    // Convert inline code (before bold/italic to avoid conflicts)
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

    // Convert bold
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/__(.+?)__/g, '<strong>$1</strong>');

    // Convert italic (after bold to handle nested formatting)
    html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    html = html.replace(/_([^_]+)_/g, '<em>$1</em>');

    // Convert links
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

    // Auto-linkify email addresses
    html = html.replace(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g, (match) => {
        return `<a href="mailto:${match}">${match}</a>`;
    });

    // Auto-linkify phone numbers (Australian format)
    html = html.replace(/(\+61\s?\d{1}\s?\d{4}\s?\d{4})/g, (match) => {
        const cleanNumber = match.replace(/\s/g, '');
        return `<a href="tel:${cleanNumber}">${match}</a>`;
    });

    // PHASE 3: Paragraph wrapping
    const lines = html.split('\n');
    const processedLines = lines.map(line => {
        const trimmed = line.trim();

        // Skip empty lines
        if (!trimmed) return '';

        // Check if line is already wrapped in block-level HTML tags
        if (trimmed.match(/^<(h[1-6]|li|tr|td|th|blockquote|pre|code|table|thead|tbody|ul|ol|hr|div|section)/)) {
            return line;
        }

        // Check if line ends a block-level tag
        if (trimmed.match(/<\/(h[1-6]|li|tr|td|th|blockquote|pre|code|table|thead|tbody|ul|ol|div|section)>$/)) {
            return line;
        }

        // Check if line is just a closing tag
        if (trimmed.match(/^<\//)) {
            return line;
        }

        // Check if line is a self-closing tag
        if (trimmed === '<hr>') {
            return line;
        }

        // Otherwise, wrap in paragraph
        return `<p>${line}</p>`;
    });

    html = processedLines.join('\n');

    // PHASE 4: Cleanup

    // Remove empty paragraphs
    html = html.replace(/<p>\s*<\/p>/g, '');

    // Fix double-wrapped links
    html = html.replace(/<p>(<a href="mailto:[^"]+">.*?<\/a>)<\/p>/g, '$1');
    html = html.replace(/<p>(<a href="tel:[^"]+">.*?<\/a>)<\/p>/g, '$1');

    // Clean up multiple blank lines
    html = html.replace(/\n{3,}/g, '\n\n');

    // Remove paragraph tags from within list items
    html = html.replace(/<li><p>(.*?)<\/p><\/li>/gs, '<li>$1</li>');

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
