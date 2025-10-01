# Competitive Analysis: Markdown to Google Slides Tools

**Date:** 2025-10-01  
**Analyst:** Research conducted via GitHub API and web analysis  
**Purpose:** Evaluate existing open-source solutions before building presentation-creator

---

## Executive Summary

**Key Finding:** There are NO mature, actively-maintained Python-based solutions for converting markdown to Google Slides presentations. The two most prominent projects use TypeScript (Node.js) and Go respectively.

**Recommendation:** **Build from scratch in Python** - This fills a clear gap in the ecosystem and aligns with your learning goals.

---

## Top Projects Found

### 1. md2googleslides (Official Google Project) ⭐ MOST POPULAR

**Repository:** https://github.com/googleworkspace/md2googleslides  
**Language:** TypeScript (Node.js)  
**Stars:** 4,665 ⭐  
**Forks:** 319  
**License:** Apache 2.0  
**Last Updated:** September 30, 2025  
**Status:** ✅ Actively maintained (recent commits in Sept 2025)

#### Features
- ✅ Markdown parsing with CommonMark + GFM support
- ✅ Google Slides API integration
- ✅ Multiple slide layouts (title, section, title+body, two-column)
- ✅ Speaker notes support (via HTML comments)
- ✅ Image support (inline, background, local files)
- ✅ Video embedding (YouTube)
- ✅ Code blocks with syntax highlighting
- ✅ Tables (GFM tables)
- ✅ Basic formatting (bold, italic, strikethrough, links, lists)
- ✅ Emoji support
- ✅ Math expressions (TeX, MathML) and SVG rendering
- ✅ CLI interface
- ✅ Theme support (via highlight.js themes)
- ✅ Horizontal rules as slide separators (`---`)

#### Comparison to Our PRD

| Feature | md2googleslides | Our PRD | Match |
|---------|----------------|---------|-------|
| Markdown parsing | ✅ | ✅ | ✅ |
| Google Slides API | ✅ | ✅ | ✅ |
| Speaker notes | ✅ | ✅ | ✅ |
| Visual theming | Partial | ✅ | ⚠️ |
| CLI interface | ✅ | ✅ | ✅ |
| Python-based | ❌ (Node.js) | ✅ | ❌ |
| Slide delimiters | `---` | `## SLIDE X:` | ⚠️ |
| Structured sections | ❌ | ✅ (Main Points, Visuals, Notes) | ❌ |
| Educational code | ❌ | ✅ | ❌ |

#### Pros
- Official Google project (trusted, well-documented)
- Mature codebase (since 2016)
- Comprehensive feature set
- Active community (81 open issues, regular updates)
- Good documentation with examples

#### Cons
- **Not Python** - TypeScript/Node.js based
- Different markdown format than our target (uses `---` for slides, not `## SLIDE X:`)
- No structured section parsing (Main Points, Visuals, Speaker Notes as separate sections)
- Requires Node.js ecosystem knowledge
- Not designed for educational purposes

#### Could We Use It?
- **As-is:** ❌ No - Different language, different markdown format
- **Fork/Extend:** ⚠️ Difficult - Would require TypeScript knowledge, doesn't match your Python learning goals
- **Inspiration:** ✅ Yes - Excellent reference for feature ideas and API usage patterns

---

### 2. deck (k1LoW) ⭐ MOST ACTIVE

**Repository:** https://github.com/k1LoW/deck  
**Language:** Go  
**Stars:** 885 ⭐  
**Forks:** 30  
**License:** MIT  
**Created:** March 14, 2025 (very recent!)  
**Last Updated:** October 1, 2025  
**Status:** ✅ Extremely active (125 releases, last commit Sept 28, 2025)

#### Features
- ✅ Markdown parsing (CommonMark + GFM)
- ✅ Google Slides API integration
- ✅ **Continuous deck building** (iterative updates to same presentation)
- ✅ Speaker notes (via HTML comments)
- ✅ Multiple slide layouts with auto-detection
- ✅ Image support (local, URLs, auto-upload to Google Drive)
- ✅ Code blocks with syntax highlighting
- ✅ **Code blocks to images** (via external commands)
- ✅ Tables (GFM tables)
- ✅ CLI interface with watch mode
- ✅ YAML frontmatter support
- ✅ Page configuration (freeze, ignore, skip)
- ✅ **CEL expressions for conditional layouts**
- ✅ Profile support (multiple Google accounts)
- ✅ Style customization via special "style" layout

#### Unique Features (Not in md2googleslides)
- **Watch mode** - Auto-apply changes on file save
- **Iterative updates** - Modify existing presentations instead of always creating new ones
- **Advanced layout control** - CEL expressions for conditional page configs
- **Code block to image conversion** - Extensible via external commands
- **Profile management** - Multiple Google account support
- **Freeze/ignore pages** - Fine-grained control over which slides to update

#### Comparison to Our PRD

| Feature | deck | Our PRD | Match |
|---------|------|---------|-------|
| Markdown parsing | ✅ | ✅ | ✅ |
| Google Slides API | ✅ | ✅ | ✅ |
| Speaker notes | ✅ | ✅ | ✅ |
| Visual theming | ✅ (advanced) | ✅ | ✅ |
| CLI interface | ✅ | ✅ | ✅ |
| Python-based | ❌ (Go) | ✅ | ❌ |
| Slide delimiters | `---` | `## SLIDE X:` | ⚠️ |
| Structured sections | Partial | ✅ | ⚠️ |
| Educational code | ❌ | ✅ | ❌ |
| Watch mode | ✅ | ❌ | ➕ Bonus |
| Iterative updates | ✅ | ❌ | ➕ Bonus |

#### Pros
- **Very active development** (created in March 2025, already 125 releases!)
- Modern, feature-rich implementation
- Excellent documentation
- Advanced features (watch mode, CEL expressions, profiles)
- MIT license (permissive)
- Continuous improvement philosophy

#### Cons
- **Not Python** - Go-based
- Different markdown format (uses `---` for slides)
- Requires Go ecosystem knowledge
- Not designed for educational purposes
- More complex than needed for MVP

#### Could We Use It?
- **As-is:** ❌ No - Different language, different markdown format
- **Fork/Extend:** ⚠️ Difficult - Would require Go knowledge, doesn't match your Python learning goals
- **Inspiration:** ✅ Yes - Excellent reference for advanced features (watch mode, iterative updates, CEL expressions)

---

## Other Notable Projects

### 3. GfmToSlides (ejball)
- **Language:** C#
- **Stars:** Low activity
- **Status:** ⚠️ Last updated 2023
- **Verdict:** Not relevant (C#, inactive)

### 4. slidedown (alex-bellon)
- **Language:** Python ⭐
- **Stars:** Very low
- **Status:** ❌ Abandoned (last update 2020)
- **Verdict:** Abandoned, no recent activity

### 5. Various md2slides projects
- Multiple small projects with "md2slides" name
- **Languages:** Various (Go, Ruby, JavaScript)
- **Status:** ❌ All inactive or minimal functionality
- **Verdict:** Not production-ready

---

## Python-Specific Findings

**Critical Discovery:** There are NO mature, actively-maintained Python projects that:
1. Convert markdown to Google Slides
2. Use the Google Slides API
3. Support structured markdown formats
4. Have active development/community

**Python projects found:**
- `slidedown` - Abandoned (2020)
- A few tutorial/example projects - Not production-ready
- Several projects that convert TO markdown FROM slides (opposite direction)

---

## Gap Analysis: Why Build Our Own?

### Market Gap
1. **No Python solution exists** - All major tools use TypeScript or Go
2. **No structured section support** - Existing tools don't parse "Main Points", "Visuals", "Speaker Notes" as distinct sections
3. **No educational focus** - Existing tools are production-focused, not learning-oriented
4. **Different markdown formats** - Our target format (`## SLIDE X:`) is not supported

### Advantages of Building from Scratch

#### 1. Perfect Alignment with Requirements
- ✅ Python-based (matches your learning goals)
- ✅ Custom markdown format (`## SLIDE X:` with structured sections)
- ✅ Educational code with comments and best practices
- ✅ Exactly the features we need, no bloat

#### 2. Learning Opportunity
- Deep understanding of Google Slides API
- Python best practices and patterns
- OAuth2 authentication implementation
- CLI tool development
- Markdown parsing techniques

#### 3. Unique Value Proposition
- First mature Python solution for markdown → Google Slides
- Structured section parsing (Main Points, Visuals, Notes)
- Educational codebase for other learners
- Tailored to presentation workflow (not just generic conversion)

#### 4. Flexibility
- Full control over features and roadmap
- Can incorporate best ideas from existing tools
- Easy to extend and customize
- No dependency on external project maintenance

---

## Recommendations

### Primary Recommendation: **Build from Scratch** ✅

**Rationale:**
1. **No suitable Python alternative exists** - This is a genuine gap in the ecosystem
2. **Learning goals alignment** - Perfect opportunity to learn Python, Google APIs, and software design
3. **Custom requirements** - Our markdown format and structured sections are unique
4. **Educational value** - Can create a well-documented, learning-focused codebase
5. **Market opportunity** - First mature Python solution could attract users

### Implementation Strategy

#### Phase 1: Core MVP (Weeks 1-2)
- Basic markdown parsing for `## SLIDE X:` format
- Google Slides API authentication and basic slide creation
- Simple title and bullet point rendering
- CLI interface

#### Phase 2: Enhanced Features (Weeks 3-4)
- Speaker notes support
- Structured section parsing (Main Points, Visuals, Notes)
- Basic theming
- Image support

#### Phase 3: Polish (Week 5)
- Testing and documentation
- Error handling
- Examples and tutorials

### Features to Borrow from Existing Tools

From **md2googleslides:**
- OAuth2 authentication flow pattern
- Image upload and handling approach
- Code block syntax highlighting
- Table rendering logic

From **deck:**
- Watch mode for iterative development
- YAML frontmatter for configuration
- Iterative update capability (modify existing presentations)
- Profile management for multiple accounts

### What NOT to Borrow
- Complex CEL expression systems (too advanced for MVP)
- Math/SVG rendering (out of scope)
- Video embedding (future enhancement)

---

## Competitive Positioning

### Our Unique Selling Points
1. **Only Python solution** - Fills ecosystem gap
2. **Structured markdown format** - Purpose-built for presentations
3. **Educational codebase** - Learning resource for others
4. **Presentation-focused** - Not generic conversion tool

### Target Users
1. **Python developers** creating presentations
2. **Technical presenters** who prefer markdown
3. **Students/learners** wanting to understand Google APIs
4. **Teams** wanting version-controlled presentations

---

## Conclusion

**Decision: Build presentation-creator from scratch in Python**

**Justification:**
- ✅ No competing Python solution exists
- ✅ Aligns with learning goals
- ✅ Unique value proposition
- ✅ Fills genuine market gap
- ✅ Full control over features and quality

**Next Steps:**
1. ✅ PRD completed
2. ✅ Competitive analysis completed
3. ⏭️ Begin project structure and setup
4. ⏭️ Implement Phase 1 MVP features

**Risk Mitigation:**
- Reference md2googleslides for API patterns
- Reference deck for advanced feature ideas
- Start simple, iterate based on real usage
- Focus on educational code quality

---

## Appendix: Full Project List

### Projects Evaluated
1. googleworkspace/md2googleslides (TypeScript) - 4.7k stars
2. k1LoW/deck (Go) - 885 stars
3. ejball/GfmToSlides (C#) - Inactive
4. alex-bellon/slidedown (Python) - Abandoned
5. Multiple md2slides variants - Various languages, all inactive

### Search Terms Used
- "markdown to google slides"
- "markdown slides converter"
- "google slides api python"
- "presentation generator markdown"
- "md2slides"

### Resources for Implementation
- [Google Slides API Documentation](https://developers.google.com/slides/api)
- [Python Google API Client](https://github.com/googleapis/google-api-python-client)
- [md2googleslides source](https://github.com/googleworkspace/md2googleslides) - Reference
- [deck source](https://github.com/k1LoW/deck) - Reference

