# Product Requirements Document: presentation-creator

**Version:** 1.0  
**Last Updated:** 2025-10-01  
**Status:** Draft  
**Owner:** Harry Mower

---

## 1. Executive Summary

**presentation-creator** is a Python-based command-line tool that converts structured markdown files into Google Slides presentations. The tool automates the creation of professional presentations from markdown source files, enabling version-controlled, code-based presentation workflows.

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
- **Language:** Python 3.9+
- **Primary API:** Google Slides API
- **Repository:** https://github.com/harrymower/presentation-creator

### 2.2 Purpose
Convert markdown files with structured slide content into Google Slides presentations, supporting the specific markdown format used for executive presentations and technical talks.

### 2.3 Target Users
- Technical presenters who prefer markdown over PowerPoint
- Developers creating presentations from documentation
- Teams wanting version-controlled presentation workflows
- Content creators needing rapid presentation iteration

---

## 3. Technical Stack

### 3.1 Core Technologies
- **Language:** Python 3.9+
  - Educational focus: Code includes comprehensive comments and best practices
  - Type hints for clarity and IDE support
  - Follows PEP 8 style guidelines
  
- **Key Libraries:**
  - `google-api-python-client`: Google Slides API integration
  - `google-auth-oauthlib`: OAuth2 authentication
  - `google-auth-httplib2`: HTTP library for Google APIs
  - `markdown`: Markdown parsing (if needed for advanced features)
  - `click` or `argparse`: CLI framework
  - `pyyaml`: Configuration file support
  - `python-dotenv`: Environment variable management

### 3.2 Development Tools
- **Testing:** pytest, unittest
- **Linting:** pylint, flake8
- **Formatting:** black, isort
- **Type Checking:** mypy
- **Documentation:** Sphinx or mkdocs

### 3.3 Authentication
- Google Cloud credentials already configured
- OAuth2 flow for Google Slides API access
- Credentials stored securely in user's home directory

---

## 4. Input Format Specification

### 4.1 Markdown Structure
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

### 4.2 Supported Sections
1. **Slide Delimiter:** `## SLIDE X:` or `## SLIDE X -` (where X is slide number)
2. **Title:** `**Title:**` followed by slide title
3. **Main Points:** `### Main Points:` followed by bullet list
4. **Visuals:** `### Visuals:` followed by visual descriptions
5. **Speaker Notes:** `### Speaker Notes:` followed by notes text

### 4.3 Parsing Rules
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
presentation-creator [OPTIONS] INPUT_FILE
```

### 6.2 Arguments
- `INPUT_FILE`: Path to markdown file (required)

### 6.3 Options
```bash
--output-name TEXT          Name for the Google Slides presentation
--theme [simple|professional|dark]  Visual theme (default: simple)
--template FILE             Path to custom template configuration
--auth-credentials FILE     Path to Google OAuth credentials
--open                      Open presentation in browser after creation
--dry-run                   Parse markdown without creating slides
--verbose                   Enable detailed logging
--help                      Show help message
```

### 6.4 Usage Examples

**Basic usage:**
```bash
presentation-creator presentation.md
```

**With custom name and theme:**
```bash
presentation-creator presentation.md --output-name "Q4 Strategy" --theme professional
```

**Dry run to validate markdown:**
```bash
presentation-creator presentation.md --dry-run --verbose
```

**Open in browser after creation:**
```bash
presentation-creator presentation.md --open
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

### 7.2 Core Components

#### 7.2.1 Markdown Parser (`parser.py`)
- **Responsibility:** Parse markdown and extract slide data
- **Key Classes:**
  - `MarkdownParser`: Main parsing logic
  - `SlideSection`: Enum for section types (Title, MainPoints, Visuals, Notes)
- **Key Methods:**
  - `parse_file(filepath)`: Parse markdown file
  - `extract_slides()`: Extract slide objects
  - `parse_slide_section()`: Parse individual sections

#### 7.2.2 Data Models (`models.py`)
- **Responsibility:** Define slide data structures
- **Key Classes:**
  - `Presentation`: Container for all slides
  - `Slide`: Individual slide with title, content, notes
  - `BulletPoint`: Bullet point with text and nesting level
  - `SlideLayout`: Enum for layout types

#### 7.2.3 Google Slides Client (`slides_client.py`)
- **Responsibility:** Interface with Google Slides API
- **Key Classes:**
  - `SlidesClient`: API wrapper
  - `AuthManager`: Handle OAuth2 authentication
- **Key Methods:**
  - `create_presentation(title)`: Create new presentation
  - `add_slide(slide_data, layout)`: Add slide to presentation
  - `set_speaker_notes(slide_id, notes)`: Add speaker notes
  - `apply_theme(theme_name)`: Apply visual theme

#### 7.2.4 Theme Manager (`themes.py`)
- **Responsibility:** Manage visual themes and styling
- **Key Classes:**
  - `Theme`: Theme configuration
  - `ThemeManager`: Load and apply themes
- **Configuration:** YAML-based theme definitions

#### 7.2.5 CLI Interface (`cli.py`)
- **Responsibility:** Command-line interface
- **Framework:** Click or argparse
- **Key Functions:**
  - `main()`: Entry point
  - `validate_input()`: Input validation
  - `display_progress()`: Progress indicators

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

## 8. Development Phases

### Phase 1: Foundation (Week 1-2)
- **Milestone 1.1:** Project setup and structure
  - Initialize Python project with proper structure
  - Set up virtual environment and dependencies
  - Configure linting, formatting, type checking
  - Create basic README and documentation

- **Milestone 1.2:** Markdown parser implementation
  - Implement basic markdown parsing
  - Extract slide sections
  - Create data models
  - Unit tests for parser

- **Milestone 1.3:** Google Slides API integration
  - Set up OAuth2 authentication
  - Implement basic presentation creation
  - Test API connectivity
  - Handle authentication errors

### Phase 2: Core Features (Week 3-4)
- **Milestone 2.1:** Slide content population
  - Implement slide creation from parsed data
  - Add titles and bullet points
  - Handle text formatting
  - Support nested bullets

- **Milestone 2.2:** Speaker notes and styling
  - Add speaker notes functionality
  - Implement basic theme system
  - Apply consistent formatting
  - Create default theme

- **Milestone 2.3:** CLI interface
  - Implement command-line interface
  - Add argument parsing
  - Implement progress indicators
  - Error handling and user feedback

### Phase 3: Polish & Testing (Week 5)
- **Milestone 3.1:** Testing and validation
  - Comprehensive unit tests
  - Integration tests with Google API
  - Test with real presentation files
  - Edge case handling

- **Milestone 3.2:** Documentation and examples
  - Complete README with examples
  - API documentation
  - User guide
  - Troubleshooting guide

---

## 9. Technical Considerations

### 9.1 Google Slides API Limitations
- **Rate Limits:** 300 requests per minute per project
- **Batch Operations:** Use batch requests where possible
- **Quota Management:** Implement retry logic with exponential backoff
- **Presentation Size:** Max 100 MB per presentation

### 9.2 Authentication & Security
- OAuth2 credentials stored in `~/.presentation-creator/credentials.json`
- Token refresh handled automatically
- Scopes: `https://www.googleapis.com/auth/presentations`
- Never commit credentials to repository

### 9.3 Error Handling
- Graceful handling of malformed markdown
- Clear error messages for API failures
- Validation before API calls
- Rollback on partial failures

### 9.4 Performance Optimization
- Batch API requests where possible
- Cache authentication tokens
- Minimize API calls through efficient data structures
- Progress indicators for long operations

---

## 10. Success Metrics

### 10.1 Functional Metrics
- Successfully parse 100% of test markdown files
- Create presentations with <5% formatting errors
- Handle files up to 50 slides without issues
- Complete presentation creation in <30 seconds for 20-slide deck

### 10.2 Code Quality Metrics
- 80%+ test coverage
- Zero critical linting errors
- Type hints on all public functions
- Comprehensive docstrings

### 10.3 User Experience Metrics
- Clear error messages for all failure modes
- Intuitive CLI with helpful `--help` output
- Successful first-run experience for new users

---

## 11. Future Enhancements (Post-MVP)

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

## 12. Risks & Mitigations

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| Google API changes | High | Low | Pin API version, monitor deprecations |
| Rate limiting | Medium | Medium | Implement exponential backoff, batch requests |
| Complex markdown parsing | Medium | Medium | Start simple, iterate based on real usage |
| Authentication issues | High | Low | Clear documentation, error messages |
| User adoption | Medium | Medium | Excellent documentation, examples |

---

## 13. Appendix

### 13.1 References
- [Google Slides API Documentation](https://developers.google.com/slides/api)
- [Python Google API Client](https://github.com/googleapis/google-api-python-client)
- [Markdown Specification](https://spec.commonmark.org/)

### 13.2 Related Documents
- `README.md`: User-facing documentation
- `CONTRIBUTING.md`: Developer guidelines
- `xtreme-driving-event/Xtreme Driving Event Presentation Outline.md`: Example input file

### 13.3 Glossary
- **CLI:** Command-Line Interface
- **OAuth2:** Open Authorization 2.0 protocol
- **PRD:** Product Requirements Document
- **API:** Application Programming Interface
- **MVP:** Minimum Viable Product

