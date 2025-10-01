# Product Requirements Document: presentation-creator

**Version:** 1.0  
**Last Updated:** 2025-10-01  
**Status:** Draft  
**Owner:** Harry Mower

---

## 1. Executive Summary

**presentation-creator** is a Node.js-based command-line tool that converts structured markdown files into Google Slides presentations. Built as an enhanced fork of Google's official md2googleslides, the tool automates the creation of professional presentations from markdown source files, enabling version-controlled, code-based presentation workflows.

### Key Benefits
- **Version Control**: Presentations as code in Git repositories
- **Automation**: Eliminate manual slide creation and formatting
- **Consistency**: Standardized formatting across all presentations
- **Efficiency**: Rapid iteration and updates through markdown editing
- **Reusability**: Template-based approach for recurring presentation types

---

## 2. Project Overview

### 2.1 Application Details
- **Name:** presentation-creator
- **Type:** Command-line interface (CLI) tool  
- **Language:** Node.js (JavaScript/TypeScript)
- **Base:** Fork of md2googleslides v0.5.1
- **Primary API:** Google Slides API
- **Repository:** https://github.com/harrymower/presentation-creator (fork of googleworkspace/md2googleslides)

### 2.2 Purpose
Extend md2googleslides to support an additional structured markdown format (outline format) while maintaining backward compatibility. The tool converts markdown files with structured slide content into Google Slides presentations, supporting both the original `---` delimiter format and a new outline format used for executive presentations and technical talks.

### 2.3 Target Users
- Technical presenters who prefer markdown over PowerPoint
- Developers creating presentations from documentation
- Teams wanting version-controlled presentation workflows
- Content creators needing rapid presentation iteration

---

## 3. Technical Stack

### 3.1 Core Technologies
- **Language:** Node.js (JavaScript/TypeScript)
  - Based on fork of md2googleslides
  - Educational focus: Code includes comprehensive comments and best practices
  - TypeScript for type safety and better IDE support
  - Follows ESLint/Prettier guidelines
  
- **Key Libraries:**
  - `googleapis`: Google Slides API integration (already in md2googleslides)
  - `google-auth-library`: OAuth2 authentication (already in md2googleslides)
  - `marked`: Markdown parsing (already in md2googleslides)
  - `commander` or `yargs`: CLI framework (commander already in md2googleslides)
  - `yaml`: Configuration file support
  - `dotenv`: Environment variable management
  - `chalk`: Terminal styling for better CLI output

### 3.2 Development Tools
- **Testing:** Mocha, Chai (already in md2googleslides)
- **Linting:** ESLint
- **Formatting:** Prettier
- **Type Checking:** TypeScript compiler
- **Documentation:** JSDoc or TypeDoc
- **Build Tool:** npm scripts

### 3.3 Installation & Distribution
- **npm Package:** Published as `presentation-creator` on npm
- **Global Installation:** `npm install -g presentation-creator`
- **Maintains Compatibility:** Can also be used as `md2gslides` command

### 3.4 Authentication
- Google Cloud credentials already configured
- OAuth2 flow for Google Slides API access (reuses md2googleslides implementation)
- Credentials stored securely in `~/.md2googleslides/` directory

---

## 4. Input Format Specification

### 4.1 Supported Formats
The tool supports two markdown formats:
1. **Classic Format** (original md2googleslides): Uses `---` as slide delimiters
2. **Outline Format** (new): Structured format with `## SLIDE X:` headers

### 4.2 Outline Format Structure (New)
Based on the existing format in `xtreme-driving-event/Xtreme Driving Event Presentation Outline.md`:

```markdown
## SLIDE 1: Title Slide
**Title:** The 1000X Developer Problem

### Main Points:
- Subtitle: When AI Agents Scale Development Beyond Recognition
- Speaker: Harry Mower, Field CTO, Postman
- Event: Executive Driving Experience

### Visuals:
- Clean, data-driven design with minimal automotive elements
- Background: Simple exponential curve visualization (1x → 10x → 1000x)

### Speaker Notes (45 seconds):
"Good afternoon. My name is Harry Mower..."
```

### 4.3 Supported Sections (Outline Format)
1. **Slide Delimiter:** `## SLIDE X:` or `## SLIDE X -` (where X is slide number)
2. **Title:** `**Title:**` followed by slide title
3. **Main Points:** `### Main Points:` followed by bullet list
4. **Visuals:** `### Visuals:` followed by visual descriptions
5. **Speaker Notes:** `### Speaker Notes:` followed by notes text

### 4.4 Parsing Rules
- Slide numbers can be sequential or non-sequential
- Sections are optional (e.g., slides may omit Visuals)
- Bullet points use `-` or `*` markdown syntax
- Nested bullets supported for sub-points
- Horizontal rules (`---`) separate slides (optional)

---

## 5. MVP Feature Set (Phase 1)

### 5.1 Core Features

#### F1: Markdown Parsing
- **Description:** Parse markdown files and extract slide structure
- **Acceptance Criteria:**
  - Correctly identify slide boundaries using `## SLIDE X:` pattern
  - Extract title, main points, visuals, and speaker notes sections
  - Handle missing sections gracefully
  - Support nested bullet points (up to 2 levels)
  - Preserve text formatting (bold, italic)

#### F2: Google Slides Creation
- **Description:** Create new Google Slides presentation via API
- **Acceptance Criteria:**
  - Authenticate with Google Slides API using OAuth2
  - Create new presentation with user-specified title
  - Generate unique presentation ID
  - Return shareable link to created presentation

#### F3: Slide Content Population
- **Description:** Populate slides with titles and bullet points
- **Acceptance Criteria:**
  - Create one slide per markdown slide section
  - Set slide title from `**Title:**` field
  - Add bullet points from `### Main Points:` section
  - Support nested bullets (indentation)
  - Apply basic text formatting (bold, italic)

#### F4: Speaker Notes Integration
- **Description:** Add speaker notes to slides
- **Acceptance Criteria:**
  - Extract text from `### Speaker Notes:` sections
  - Add notes to corresponding slide's notes section
  - Preserve paragraph breaks and formatting
  - Handle timing indicators (e.g., "45 seconds")

#### F5: Basic Visual Styling
- **Description:** Apply consistent visual theme to presentation
- **Acceptance Criteria:**
  - Support predefined themes (e.g., "Simple", "Professional", "Dark")
  - Apply consistent fonts across slides
  - Set appropriate font sizes (title: 44pt, body: 28pt)
  - Use consistent color scheme
  - Apply slide layouts (title slide, content slide)

---

## 6. CLI Interface Design

### 6.1 Command Structure
```bash
md2gslides [OPTIONS] INPUT_FILE
# or after global installation:
presentation-creator [OPTIONS] INPUT_FILE
```

### 6.2 Arguments
- `INPUT_FILE`: Path to markdown file (required)

### 6.3 Options (Enhanced from Original)
```bash
# Existing md2googleslides options (maintained):
--title TEXT                Presentation title
--append ID                 Append to existing presentation
--erase                     Erase existing slides when appending
--no-browser                Don't open browser after creation
--copy-from ID              Copy theme from existing presentation

# New options for enhanced functionality:
--format [classic|outline]  Markdown format (default: outline)
--theme [simple|professional|dark]  Visual theme (default: simple)
--template FILE             Path to custom template configuration
--speaker-notes-timing      Include timing in speaker notes
--visuals-as-comments       Add visual descriptions as slide comments
--dry-run                   Parse markdown without creating slides
--verbose                   Enable detailed logging
--help                      Show help message
```

### 6.4 Usage Examples

**Basic usage (outline format by default):**
```bash
md2gslides presentation.md
```

**Using classic md2googleslides format:**
```bash
md2gslides presentation.md --format classic
```

**With custom title and theme:**
```bash
md2gslides presentation.md --title "Q4 Strategy" --theme professional
```

**Dry run to validate markdown:**
```bash
md2gslides presentation.md --dry-run --verbose
```

**Append to existing presentation:**
```bash
md2gslides presentation.md --append PRESENTATION_ID --erase
```

---

## 7. Architecture & Design

### 7.1 High-Level Architecture
```
┌─────────────────┐
│  Markdown File  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Markdown       │
│  Parser         │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Slide          │
│  Data Model     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Google Slides  │
│  API Client     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Google Slides  │
│  Presentation   │
└─────────────────┘
```

### 7.2 Core Components (Fork Modifications)

#### 7.2.1 Markdown Parser (`lib/parser.js` - MODIFIED)
- **Responsibility:** Parse markdown with custom slide format
- **Modifications Required:**
  - Adapt to parse `## SLIDE X:` format instead of `---` delimiters
  - Extract sections: Title, Main Points, Visuals, Speaker Notes
  - Handle nested bullet points properly
- **Key Classes:**
  - `MarkdownParser`: Extended from md2googleslides
  - `SlideSection`: New enum for section types
- **Key Methods:**
  - `parseFile(filepath)`: Parse markdown file
  - `extractSlides()`: Extract slide objects with new format
  - `parseSlideSection()`: New method for section parsing

#### 7.2.2 Data Models (`lib/slide.js` - EXTENDED)
- **Responsibility:** Define slide data structures
- **Modifications Required:**
  - Add support for Visuals section
  - Enhanced speaker notes handling
  - Better nested bullet support
- **Key Classes:**
  - `Presentation`: Reuse existing
  - `Slide`: Extended with new fields
  - `BulletPoint`: Enhanced for better nesting
  - `SlideLayout`: Reuse existing

#### 7.2.3 Google Slides Client (`lib/api.js` - REUSE)
- **Responsibility:** Interface with Google Slides API
- **Minimal Modifications:** Mostly reuse existing implementation
- **Key Classes:**
  - `SlidesAPI`: Existing API wrapper
  - `AuthManager`: Existing OAuth2 authentication
- **Key Methods:**
  - `createPresentation(title)`: Reuse existing
  - `addSlide(slideData, layout)`: Reuse existing
  - `setSpeakerNotes(slideId, notes)`: Reuse existing
  - `applyTheme(themeName)`: Enhance existing

#### 7.2.4 Theme Manager (`lib/themes.js` - NEW)
- **Responsibility:** Manage visual themes and styling
- **New Component:** Not in original md2googleslides
- **Key Classes:**
  - `Theme`: Theme configuration
  - `ThemeManager`: Load and apply themes
- **Configuration:** YAML-based theme definitions

#### 7.2.5 CLI Interface (`bin/md2gslides.js` - MODIFIED)
- **Responsibility:** Command-line interface
- **Framework:** Commander (existing)
- **Modifications Required:**
  - Add new options for custom format
  - Add theme selection
  - Better progress indicators
- **Key Functions:**
  - `main()`: Modified entry point
  - `validateInput()`: Enhanced validation
  - `displayProgress()`: New progress indicators

### 7.3 Data Flow
1. CLI receives markdown file path and options
2. MarkdownParser reads and parses file into Slide objects
3. SlidesClient authenticates with Google API
4. SlidesClient creates new presentation
5. For each Slide object:
   - Create slide with appropriate layout
   - Add title and content
   - Add speaker notes
   - Apply formatting
6. ThemeManager applies selected theme
7. Return presentation URL to user

---

## 8. Fork Strategy & Modifications

### 8.1 Forking md2googleslides
- **Source:** https://github.com/googleworkspace/md2googleslides
- **Fork Name:** presentation-creator
- **Base Version:** Latest stable (v0.5.1)

### 8.2 Key Modifications Required

#### Parser Modifications
1. **Slide Detection:** Change from `---` delimiter to `## SLIDE X:` pattern
2. **Section Parsing:** Add parsers for:
   - `**Title:**` extraction
   - `### Main Points:` with bullet lists
   - `### Visuals:` descriptions (store as metadata)
   - `### Speaker Notes:` with timing indicators
3. **Maintain Compatibility:** Keep existing parser for backward compatibility with flag

#### CLI Enhancements
1. **New Options:**
   - `--format [classic|outline]`: Choose markdown format (default: outline)
   - `--theme [simple|professional|dark]`: Theme selection
   - `--template FILE`: Custom template support
2. **Keep Existing:** All current md2googleslides options remain

#### New Features
1. **Theme System:** Add theme configuration system
2. **Visual Descriptions:** Store visual descriptions as slide metadata
3. **Enhanced Speaker Notes:** Better formatting and timing support

### 8.3 Migration Path
1. Fork repository
2. Create feature branch for custom format
3. Implement parser modifications
4. Add theme system
5. Update CLI options
6. Maintain test coverage
7. Update documentation

## 9. Development Phases

### Phase 1: Foundation (Week 1)
- **Milestone 1.1:** Fork and setup
  - Fork md2googleslides repository
  - Set up development environment
  - Install dependencies and run existing tests
  - Understand existing codebase structure
  - Create feature branch for modifications

- **Milestone 1.2:** Parser modifications
  - Implement `## SLIDE X:` detection
  - Add section parsers (Title, Main Points, Visuals, Notes)
  - Maintain backward compatibility with flag
  - Create data models for new sections
  - Unit tests for new parser logic

- **Milestone 1.3:** Verify API integration
  - Test existing OAuth2 authentication
  - Verify presentation creation works
  - Test with sample markdown files
  - Document any API limitations found

### Phase 2: Core Features (Week 2)
- **Milestone 2.1:** Enhanced slide handling
  - Map new markdown format to slide creation
  - Implement section-to-slide mapping
  - Handle text formatting for all sections
  - Support nested bullets in Main Points

- **Milestone 2.2:** Speaker notes and visuals
  - Enhanced speaker notes with timing
  - Store visual descriptions as metadata
  - Implement theme system foundation
  - Create default themes (simple, professional, dark)

- **Milestone 2.3:** CLI enhancements
  - Add --format option for markdown style
  - Add --theme option
  - Implement better progress indicators
  - Enhanced error handling for new format

### Phase 3: Polish & Testing (Week 3)
- **Milestone 3.1:** Testing and validation
  - Update existing tests for new features
  - Add tests for custom markdown format
  - Integration tests with sample presentations
  - Edge case handling for both formats

- **Milestone 3.2:** Documentation and migration
  - Update README with new features
  - Create migration guide for users of original md2googleslides
  - Document both markdown format specifications
  - Add example presentations in both formats
  - Create troubleshooting guide

---

## 10. Technical Considerations

### 10.1 Google Slides API Limitations
- **Rate Limits:** 300 requests per minute per project
- **Batch Operations:** Use batch requests where possible (already implemented in md2googleslides)
- **Quota Management:** Implement retry logic with exponential backoff
- **Presentation Size:** Max 100 MB per presentation

### 10.2 Authentication & Security
- OAuth2 credentials stored in `~/.md2googleslides/credentials.json` (existing)
- Token refresh handled automatically (existing)
- Scopes: `https://www.googleapis.com/auth/presentations`
- Never commit credentials to repository

### 10.3 Error Handling
- Graceful handling of both markdown formats
- Clear error messages for format-specific issues
- Validation before API calls
- Rollback on partial failures

### 10.4 Performance Optimization
- Batch API requests where possible (existing)
- Cache authentication tokens (existing)
- Minimize API calls through efficient data structures
- Progress indicators for long operations

### 10.5 Backward Compatibility
- Maintain support for original `---` delimiter format
- Use `--format` flag to switch between formats
- Ensure existing md2googleslides users can continue using tool
- Document migration path for users

---

## 11. Success Metrics

### 11.1 Functional Metrics
- Successfully parse 100% of test markdown files in both formats
- Create presentations with <5% formatting errors
- Handle files up to 50 slides without issues
- Complete presentation creation in <30 seconds for 20-slide deck
- Maintain backward compatibility with existing md2googleslides files

### 11.2 Code Quality Metrics
- Maintain existing test coverage (>80%)
- Zero critical linting errors
- TypeScript types for all new functions
- Comprehensive JSDoc comments

### 11.3 User Experience Metrics
- Clear error messages for all failure modes
- Intuitive CLI with helpful `--help` output
- Successful first-run experience for new users
- Smooth migration from original md2googleslides

---

## 12. Future Enhancements (Post-MVP)

### Phase 2 Features
- **Image Support:** Insert images from URLs or local files
- **Custom Templates:** User-defined slide templates
- **Batch Processing:** Convert multiple markdown files
- **Update Existing:** Update existing presentations instead of creating new

### Phase 3 Features
- **Advanced Formatting:** Tables, code blocks, diagrams
- **Mermaid Diagrams:** Convert Mermaid syntax to images
- **Collaboration:** Share with specific users/groups
- **Export Options:** Export to PDF, PPTX
- **Web Interface:** Simple web UI for non-CLI users

### Integration Features
- **GitHub Actions:** Auto-generate presentations on commit
- **CI/CD Integration:** Presentation validation in pipelines
- **Slack/Teams:** Share presentations directly
- **Analytics:** Track presentation views and engagement

---

## 13. Risks & Mitigations

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| Google API changes | High | Low | Pin API version, monitor deprecations |
| Rate limiting | Medium | Medium | Already handled in md2googleslides, maintain |
| Complex markdown parsing | Medium | Medium | Start simple, iterate based on real usage |
| Authentication issues | High | Low | Use existing md2googleslides auth flow |
| Breaking existing users | High | Low | Maintain backward compatibility with flags |
| Fork maintenance burden | Medium | Medium | Document changes clearly, automate merges |

---

## 14. Appendix

### 14.1 References
- [Google Slides API Documentation](https://developers.google.com/slides/api)
- [md2googleslides Repository](https://github.com/googleworkspace/md2googleslides)
- [Node.js Google API Client](https://github.com/googleapis/google-api-nodejs-client)
- [Markdown Specification](https://spec.commonmark.org/)
- [Commander.js Documentation](https://github.com/tj/commander.js/)

### 14.2 Related Documents
- `README.md`: User-facing documentation
- `CONTRIBUTING.md`: Developer guidelines
- `xtreme-driving-event/Xtreme Driving Event Presentation Outline.md`: Example input file
- `MIGRATION.md`: Guide for migrating from original md2googleslides

### 14.3 Glossary
- **CLI:** Command-Line Interface
- **OAuth2:** Open Authorization 2.0 protocol
- **PRD:** Product Requirements Document
- **API:** Application Programming Interface
- **MVP:** Minimum Viable Product

