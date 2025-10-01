# Fork Notes: presentation-creator

## Fork Relationship

**presentation-creator** is a fork of [googleworkspace/md2googleslides](https://github.com/googleworkspace/md2googleslides) v0.5.1.

### Why We Forked

The original md2googleslides is an excellent tool for converting markdown to Google Slides, but it uses a specific markdown format with `---` delimiters. We needed to support an additional structured outline format (using `## SLIDE X:` headers) for executive presentations and technical talks, while maintaining full backward compatibility with the original format.

Rather than building from scratch, forking md2googleslides allows us to:
1. **Leverage proven code**: Reuse the robust Google Slides API integration and authentication
2. **Maintain compatibility**: Keep all existing md2googleslides functionality working
3. **Build incrementally**: Add new features on top of a solid foundation
4. **Stay updated**: Ability to merge upstream improvements when needed

### Upstream Repository

- **Original Project**: https://github.com/googleworkspace/md2googleslides
- **Base Version**: v0.5.1
- **License**: Apache 2.0 (compatible with our modifications)
- **Upstream Remote**: Configured as `upstream` in git

## Completed Modifications

### Milestone 1.1: Foundation ✅
- ✅ Fork repository and set up development environment
- ✅ Configure upstream remote for tracking
- ✅ Verify existing functionality works
- ✅ Update package.json metadata
- ✅ Create feature branch for custom format

### Milestone 1.2: Parser Modifications for Outline Format Support ✅
- ✅ Add support for `## SLIDE X:` format detection
- ✅ Implement section parsers:
  - ✅ `**Title:**` extraction
  - ✅ `### Main Points:` with bullet lists (including nested bullets)
  - ✅ `### Visuals:` descriptions (stored as metadata)
  - ✅ `### Speaker Notes:` with timing indicators
- ✅ Maintain 100% backward compatibility with `---` delimiter format
- ✅ Auto-detect format based on content patterns
- ✅ Comprehensive unit tests (24 new tests, all passing)
- ✅ All existing tests still passing (64 tests)

## Planned Modifications

### Phase 2: Enhanced Features (Next)
- Add `--format` CLI option to manually override format detection
- Theme system for consistent visual styling
- Enhanced slide rendering for outline format
- Better progress indicators and error messages

## Differences from Upstream

### Current Differences

1. **Documentation**:
   - Added FORK_NOTES.md (this file)
   - Updated README.md with fork information
   - Added .nvmrc for Node.js version pinning

2. **Repository Metadata**:
   - Repository name: `presentation-creator` (vs `md2googleslides`)
   - Package name: Updated to `presentation-creator`
   - Author: Harry Mower

3. **Parser** (`src/parser/`):
   - **NEW FILE**: `src/parser/outline_format.ts` - Complete outline format parser
   - **MODIFIED**: `src/parser/extract_slides.ts` - Added format detection and routing
   - **MODIFIED**: `src/slides.ts` - Extended SlideDefinition interface with:
     - `visualDescriptions?: string[]` - Visual descriptions from ### Visuals: section
     - `speakerNotesTiming?: string` - Timing indicator from ### Speaker Notes (XX seconds):

4. **Tests** (`test/`):
   - **NEW FILE**: `test/outline_format.spec.ts` - 24 comprehensive tests for outline format
   - **NEW FILE**: `test/fixtures/outline_format_simple.md` - Test fixture for outline format
   - All existing tests still passing (100% backward compatibility)

### Technical Implementation Details

#### Outline Format Specification

The outline format uses the following structure:

```markdown
## SLIDE 1: Title Slide
**Title:** The Slide Title

### Main Points:
- First main point
  - Nested sub-point
- Second main point

### Visuals:
- Visual description one
- Visual description two

### Speaker Notes (45 seconds):
Speaker notes content here.
```

#### Parser Architecture

1. **Format Detection** (`isOutlineFormat`):
   - Scans for `## SLIDE \d+:` or `## SLIDE \d+ -` patterns
   - Returns boolean indicating format type
   - Used by main `extractSlides` function to route to appropriate parser

2. **Slide Extraction** (`splitIntoSlides`):
   - Uses regex to find all slide boundaries
   - Extracts content between slide headers
   - Handles non-sequential slide numbers
   - Preserves document order

3. **Section Parsing** (`parseSlideSections`):
   - Extracts `**Title:**` field
   - Parses `### Main Points:` section with nested bullets
   - Extracts `### Visuals:` descriptions as metadata
   - Parses `### Speaker Notes:` with optional timing indicators

4. **Conversion** (`convertToSlideDefinition`):
   - Converts outline format to internal SlideDefinition structure
   - Reuses existing token processing infrastructure
   - Maintains compatibility with slide generator

#### Backward Compatibility

- All existing `---` delimiter format tests pass (64 tests)
- Format auto-detection ensures no breaking changes
- Classic format processing unchanged
- New fields are optional and don't affect existing functionality

### Planned Differences

1. **CLI** (`bin/md2gslides.js`):
   - New `--format` option for manual format override
   - New `--theme` option
   - Enhanced progress indicators

2. **Theme System** (new):
   - Theme configuration files
   - Theme application logic

## Syncing with Upstream

### Tracking Upstream Changes

The upstream remote is configured to track the original md2googleslides repository:

```bash
git remote -v
# origin    https://github.com/harrymower/presentation-creator.git (fetch)
# origin    https://github.com/harrymower/presentation-creator.git (push)
# upstream  https://github.com/googleworkspace/md2googleslides.git (fetch)
# upstream  https://github.com/googleworkspace/md2googleslides.git (push)
```

### Fetching Upstream Updates

To check for upstream updates:

```bash
# Fetch latest from upstream
git fetch upstream

# View upstream changes
git log HEAD..upstream/main --oneline

# View detailed diff
git diff HEAD..upstream/main
```

### Merging Upstream Changes

When upstream has valuable updates (bug fixes, security patches, API improvements):

```bash
# Create a branch for the merge
git checkout -b merge-upstream-YYYY-MM-DD

# Merge upstream changes
git merge upstream/main

# Resolve any conflicts
# Test thoroughly
# Create PR for review
```

### Conflict Resolution Strategy

When merging upstream changes:
1. **Preserve our modifications**: Custom format parser, CLI options, themes
2. **Accept upstream improvements**: Bug fixes, API updates, security patches
3. **Test extensively**: Run full test suite after merge
4. **Document changes**: Update this file with merge details

## Maintenance Strategy

### Regular Checks
- **Monthly**: Check upstream for security updates
- **Quarterly**: Review upstream for feature improvements
- **As needed**: Monitor upstream issues for bug fixes

### Version Tracking
- **Base Version**: Track which upstream version we're based on
- **Our Version**: Semantic versioning for our additions
- **Format**: `<upstream-version>+<our-additions>`
  - Example: `0.5.1+outline.1.0.0`

### Testing Requirements
Before merging any upstream changes:
1. All existing tests must pass
2. New tests for custom format must pass
3. Manual testing of both markdown formats
4. Verify backward compatibility

## Attribution

This project is based on md2googleslides by Google Workspace:
- Original Authors: Steven Bazyl and contributors
- Original License: Apache 2.0
- Original Repository: https://github.com/googleworkspace/md2googleslides

All modifications are also licensed under Apache 2.0 and maintain attribution to the original project.

## Development Notes

### Build System
- **TypeScript**: Source files in `src/`
- **Babel**: Transpilation to `lib/`
- **Note**: `tsconfig.json` has `noEmit: true` - Babel handles actual compilation
- **Tests**: Run directly on TypeScript source via `test/register.js`

### Known Issues from Upstream
1. **Windows Test Failures**: 6 auth tests fail on Windows due to mock-fs path issues
   - These are test infrastructure issues, not functionality issues
   - 93 out of 99 tests pass successfully
   - Core functionality works correctly on Windows

2. **Line Ending Warnings**: Prettier expects LF line endings
   - Can be fixed with `npm run fix` but will revert on Windows
   - Does not affect functionality
   - Consider adding `.editorconfig` for consistency

### Development Workflow
1. Make changes in `src/` (TypeScript)
2. Run tests: `npm test` (tests run on TypeScript source)
3. For CLI testing: `npm run exec -- <args>`
4. Before publishing: `npm run compile` (creates `lib/` for distribution)

## Contact

For questions about this fork:
- **Maintainer**: Harry Mower
- **Email**: harry@harrymower.com
- **Repository**: https://github.com/harrymower/presentation-creator

For questions about the original md2googleslides:
- **Repository**: https://github.com/googleworkspace/md2googleslides
- **Issues**: https://github.com/googleworkspace/md2googleslides/issues

