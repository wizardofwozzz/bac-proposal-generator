# Content Density Guidelines

## BAC Presentation Generator - Opinionated Content Fitting Rules

This document provides prescriptive, opinionated guidelines for fitting content into presentation slides based on industry best practices from Nancy Duarte, Garr Reynolds (Presentation Zen), and McKinsey/BCG consulting standards.

**Philosophy**: Less is more. Each slide should communicate ONE main idea that the audience can grasp in 3 seconds or less.

---

## Core Principles

### The 6x6 Rule (Maximum Limits)
- **Maximum 6 bullet points per slide**
- **Maximum 6 words per bullet point**
- **Total slide text: 30 words maximum**

### The 3-Second Rule
- Audience should grasp the slide meaning in **3 seconds or less**
- If it takes longer, split the content across multiple slides

### One Idea Per Slide
- Each slide focuses on a single message or concept
- Slide title should state the key takeaway (action-oriented)

---

## Slide Type Patterns

### 1. Bullet List Slides

**COMPLIANT Example:**
```markdown
## Key Benefits

- Cost reduction: 35%
- Faster deployments: 10x improvement
- Enhanced security posture
- Improved uptime: 99.99% SLA
- Global expansion capability
```

**Analysis:** ✅ PASS
- 5 bullets (within 6 maximum)
- Each bullet ~3-5 words
- Clear, scannable content
- Total: ~25 words

**NON-COMPLIANT Example:**
```markdown
## Key Benefits

- Significant cost reduction of approximately 35% through optimization of infrastructure spending and elimination of redundant systems
- Much faster deployment velocity allowing teams to ship features in hours rather than the previous 4-6 week timeline
- Enhanced security posture with enterprise-grade compliance certifications
- Improved application uptime with 99.99% SLA guarantee
- Global expansion capabilities enabling presence in multiple regions
- Better disaster recovery with sub-4-hour RTO
- Automated scaling to handle traffic spikes
- Integration with 200+ managed services
```

**Problems:** ❌ FAIL
- 8 bullets (exceeds 6 maximum)
- Bullets are full sentences (15-20 words each)
- Total: ~120 words (4x over limit)
- Cognitive overload

**FIX:** Split into 2 slides:

**Slide 1: Cost & Performance Benefits**
```markdown
## Cost & Performance Benefits

- Cost reduction: 35%
- Faster deployments: 10x improvement
- Automated scaling capabilities
```

**Slide 2: Security & Reliability**
```markdown
## Security & Reliability

- 99.99% uptime SLA
- Enterprise compliance certifications
- Sub-4-hour disaster recovery
```

---

### 2. Table-Dominant Slides

**COMPLIANT Example:**
```markdown
## Cost Comparison

| Category | Current | AWS | Savings |
|----------|---------|-----|---------|
| Compute | $1.4M | $960K | 31% |
| Network | $380K | $240K | 37% |
| Maintenance | $420K | $180K | 57% |
| **Total** | **$2.4M** | **$1.6M** | **33%** |
```

**Analysis:** ✅ PASS
- Table is the primary content (60-70% of slide)
- Clear headers and alignment
- Maximum 5 data rows (including header and total)
- No competing text elements

**NON-COMPLIANT Example:**
```markdown
## Infrastructure Cost Analysis & Comparison

**Current State Assessment:**
Our existing on-premises infrastructure has become increasingly expensive to maintain. Legacy systems require specialized skills and hardware refresh cycles are costly.

| Category | Current State | AWS Cloud | Savings Percentage | Notes |
|----------|--------------|-----------|-------------------|-------|
| Compute & Storage Infrastructure | $1,400,000 annually | $960,000 annually | 31% reduction | Includes EC2, EBS, S3 costs |
| Networking & Connectivity | $380,000 annually | $240,000 annually | 37% reduction | Direct Connect + VPC costs |
| Maintenance & Support Contracts | $420,000 annually | $180,000 annually | 57% reduction | Reduced by managed services |
| Staffing & Operations | $200,000 annually | $220,000 annually | -10% increase | Additional cloud skills |
| Software Licensing | $150,000 annually | $120,000 annually | 20% reduction | BYOL on AWS |
| Security & Compliance Tools | $100,000 annually | $80,000 annually | 20% reduction | Native AWS services |
| **Total Annual Cost** | **$2,650,000** | **$1,800,000** | **32% overall savings** | 3-year reserved instances |

**Key Takeaways:**
The migration delivers significant cost savings while improving operational efficiency and security posture. The payback period is estimated at 18 months.
```

**Problems:** ❌ FAIL
- Too much supplementary text competing with table
- Table has 7 data rows (too many - max 5 recommended)
- Table has 5 columns (too wide - max 4 recommended)
- Total word count: ~150 words
- Audience will not know where to focus

**FIX:** Split into 2 slides:

**Slide 1: Cost Comparison (Table Focus)**
```markdown
## Annual Cost Comparison

| Category | Current | AWS | Savings |
|----------|---------|-----|---------|
| Compute & Storage | $1.4M | $960K | 31% |
| Networking | $380K | $240K | 37% |
| Maintenance | $420K | $180K | 57% |
| **Total** | **$2.4M** | **$1.6M** | **33%** |

*Based on 3-year reserved instances*
```

**Slide 2: Key Takeaways**
```markdown
## Financial Impact

**Return on Investment:**

- **$800K annual savings**
- **18-month payback period**
- **$2.4M total 3-year savings**
```

---

### 3. Mixed Content Slides (H3 + H4 Sections)

**COMPLIANT Example:**
```markdown
## Migration Approach

### Week 1-2:
1. Executive approval
2. Team resourcing
3. AWS account setup

### Week 3-4:
1. Discovery and mapping
2. Wave planning
3. Security review
```

**Analysis:** ✅ PASS
- 2 H3 sections (not too many)
- 3 items per section (manageable)
- Parallel structure
- Total: ~20 words

**NON-COMPLIANT Example:**
```markdown
## Comprehensive Migration Approach & Timeline

### Foundation Phase (Week 1-2):
- Secure executive steering committee approval and establish governance framework
- Finalize migration team resourcing including cloud architects and engineers
- Engage BAC for comprehensive detailed design workshop sessions
- Initiate AWS account procurement through enterprise agreement
- Establish cost allocation tags and budgeting framework

### Discovery Phase (Week 3-4):
- Complete comprehensive application discovery and dependency mapping across all environments
- Develop detailed migration wave planning with risk assessment
- Conduct thorough security and compliance review with stakeholders
- Finalize vendor contract negotiations and SLA agreements
- Set up monitoring and observability frameworks

### Preparation Phase (Week 5-6):
- Deploy migration tools and automation scripts
- Set up landing zone and network connectivity
- Configure security controls and identity management
- Establish backup and disaster recovery procedures
- Create runbooks and documentation

### Migration Phase (Week 7-12):
- Execute migration waves according to plan
- Perform application validation and testing
- Optimize performance and right-size instances
- Implement cost optimization strategies
- Provide hypercare support
```

**Problems:** ❌ FAIL
- 4 major sections (too many - max 2-3)
- Each section has 4-5 bullets
- Bullets are full sentences (10-15 words each)
- Total: ~180 words (6x over limit)
- Will overflow slide boundaries

**FIX:** Create a slide per phase:

**Slide 1: Foundation Phase**
```markdown
## Foundation Phase

**Week 1-2:**

1. Executive approval
2. Team resourcing
3. AWS account setup
4. Cost framework
```

**Slide 2: Discovery Phase**
```markdown
## Discovery Phase

**Week 3-4:**

1. Application discovery
2. Wave planning
3. Security review
4. Contract finalization
```

---

## Content Type Limits

### Bullet Points
- **Maximum per slide: 6 bullets**
- **Optimal: 3-5 bullets**
- **Word per bullet: 6 words maximum**
- **Bullet depth: 1 level (avoid nested bullets)**

### Headings
- **H2 (Slide Title): 1 per slide** (15 words max, 2 lines max)
- **H3 (Sections): 2-3 per slide** (action-oriented, 5 words max)
- **H4 (Subsections): Use sparingly** (labels only, 3-4 words max)

### Tables
- **Maximum rows: 5 data rows** (plus header = 6 total rows)
- **Maximum columns: 4** (for readability at distance)
- **Supporting text: 1-2 sentences maximum** (below table)

### Paragraphs
- **Maximum: 3 short paragraphs per slide**
- **Words per paragraph: 10-15 words**
- **Prefer bullets over paragraphs for scannability**

---

## Typography Hierarchy Ratios

Our template implements these font size ratios for clear visual hierarchy:

```
H2 (Slide Title):    4.0rem (64px)  - Primary slide title
H3 (Section):        2.4rem (38px)  - 60% of H2
H4 (Subsection):     1.9rem (30px)  - 79% of H3
Body Text (p, li):   1.6-1.7rem (26-27px)
```

**Ratio: H2 → H3 → H4 = 1.67 → 1.26**

This creates clear distinction between hierarchy levels while maintaining readability.

---

## Safe Content Patterns

Based on the 820px maximum content height, these patterns are guaranteed to fit:

| Pattern | Estimated Height | Status |
|---------|------------------|--------|
| H2 + 5 bullets | ~320px | ✅ Safe |
| H2 + Table (4 rows) | ~390px | ✅ Safe |
| H2 + 3 H3 sections (3 bullets each) | ~685px | ✅ Safe |
| H2 + Table + H3 + 4 bullets | ~720px | ✅ Safe |
| H2 + 2 H4 + 8 items + paragraph | ~643px | ✅ Safe |
| H2 + 4 paragraphs + blockquote | ~780px | ⚠️ Tight |
| H2 + 4 H3 sections with content | ~850px | ❌ Overflow |
| H2 + Table (6+ rows) + bullets | ~900px | ❌ Overflow |

---

## Content Overflow Prevention

### Height Calculation Formula

```
Total Height = H2 (94px)
             + (n_H3 × 72px)
             + (n_H4 × 59px)
             + (n_bullets × 41px)
             + (n_paragraphs × 44px)
             + (n_table_rows × 43px + 60px header)

MUST BE ≤ 820px
```

### Warning Signs of Overflow

- ❌ More than 6 bullet points
- ❌ More than 3 H3 sections
- ❌ Table with more than 5 data rows
- ❌ Mixing large table + multiple sections
- ❌ Long paragraphs (>15 words)

### Solutions

1. **Split the slide**: Create 2 slides instead of 1
2. **Use two-column layout**: Available via CSS (requires manual application)
3. **Reduce bullet depth**: Flatten nested lists
4. **Simplify table**: Remove columns or combine rows
5. **Use icons/visuals**: Replace text with visual elements

---

## Two-Column Layout Option

For information-dense content, use the two-column CSS class:

```html
<div class="slide-content two-columns">
    <!-- Content here will automatically flow into 2 columns -->
</div>
```

**When to use:**
- Comparing two options side-by-side
- 6+ bullets that can be split into 2 groups
- Table + supporting bullets that would otherwise overflow

**Limits for two-column:**
- Maximum 10 total bullets (5 per column)
- Maximum 2 H3 sections per column
- Font sizes auto-reduce for better fit

---

## Validation Checklist

Before finalizing any slide, verify:

- [ ] Slide title ≤ 15 words, ≤ 2 lines
- [ ] Total slide text ≤ 30 words (for text slides)
- [ ] Maximum 6 bullet points
- [ ] Maximum 6 words per bullet
- [ ] Tables have ≤ 5 data rows, ≤ 4 columns
- [ ] Maximum 3 H3 sections per slide
- [ ] No nested bullets (single level only)
- [ ] Estimated height ≤ 820px
- [ ] One main idea per slide
- [ ] Audience can grasp meaning in 3 seconds

---

## Common Violations & Fixes

### ❌ Violation: "Wall of Text"

```markdown
## Project Overview

This project aims to modernize our entire infrastructure by migrating to AWS cloud.
We will be moving 150+ servers across 3 data centres to a fully managed cloud environment.
The migration will take 6 months and involves rehosting 60% of workloads, replatforming 25%,
refactoring 10%, and retiring 5% of legacy applications. The total investment is $850K
with expected annual savings of $800K starting in year 2.
```

**Problems:** 65 words in 5 sentences

### ✅ Fix: Bullet Points

```markdown
## Project Overview

- Migrate 150+ servers to AWS
- 6-month timeline
- $850K investment
- $800K annual savings
```

**Result:** 11 words, scannable

---

### ❌ Violation: "Too Many Sections"

```markdown
## Migration Phases

### Assessment:
- Current state analysis
- Dependency mapping

### Planning:
- Wave planning
- Risk assessment

### Execution:
- Workload migration
- Validation testing

### Optimization:
- Performance tuning
- Cost optimization

### Closure:
- Documentation
- Handover
```

**Problems:** 5 H3 sections, too dense

### ✅ Fix: Split Across Slides

**Slide 1:**
```markdown
## Migration Phases 1-2

### Assessment:
- Current state analysis
- Dependency mapping

### Planning:
- Wave planning
- Risk assessment
```

**Slide 2:**
```markdown
## Migration Phases 3-5

### Execution:
- Workload migration
- Validation testing

### Optimization & Closure:
- Performance & cost tuning
- Documentation & handover
```

---

### ❌ Violation: "Table Overload"

```markdown
## Detailed Cost Breakdown

| Cost Category | Q1 | Q2 | Q3 | Q4 | Annual | Notes |
|--------------|----|----|----|----|--------|-------|
| Compute | $95K | $98K | $102K | $105K | $400K | EC2, Lambda |
| Storage | $45K | $47K | $49K | $51K | $192K | S3, EBS |
| Database | $38K | $39K | $41K | $42K | $160K | RDS |
| Network | $22K | $23K | $24K | $25K | $94K | VPC, Direct Connect |
| Security | $15K | $16K | $16K | $17K | $64K | WAF, Shield |
| Support | $10K | $10K | $11K | $11K | $42K | Enterprise support |
| **Total** | **$225K** | **$233K** | **$243K** | **$251K** | **$952K** | |
```

**Problems:** 7 rows, 7 columns, impossible to read

### ✅ Fix: Simplify

```markdown
## Annual Cost Summary

| Category | Annual Cost | % of Total |
|----------|-------------|------------|
| Compute | $400K | 42% |
| Storage | $192K | 20% |
| Database | $160K | 17% |
| **Total** | **$952K** | **100%** |
```

---

## Summary

### Golden Rules

1. **6x6 Rule**: Max 6 bullets, 6 words each
2. **30 Words Max**: Total text per slide
3. **3-Second Rule**: Audience grasps in 3 seconds
4. **One Idea**: Each slide = one main message
5. **Split Don't Cram**: Better to have 3 clear slides than 1 overloaded slide

### When in Doubt

- **Ask**: Can the audience read this in 3 seconds?
- **Ask**: Is there ONE clear message?
- **Ask**: Can I split this into 2 slides?

**Remember**: Professional presentations prioritize clarity over comprehensiveness. Leave detailed content for appendices or handouts.

---

## References

- Nancy Duarte - *slide:ology* (2008)
- Garr Reynolds - *Presentation Zen* (2011)
- McKinsey & Company - Presentation Standards
- Boston Consulting Group - Slide Design Methodology
- Typography Standards - Perfect Fifth (1.5) ratio system

**Document Version**: 1.0
**Last Updated**: 2025-10-25
**Maintained by**: Business Cloud Holdings Pty Ltd
