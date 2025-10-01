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

## Planned Modifications

### Phase 1: Foundation (Current)
- ✅ Fork repository and set up development environment
- ✅ Configure upstream remote for tracking
- ✅ Verify existing functionality works
- ⏳ Update package.json metadata
- ⏳ Create feature branch for custom format

### Phase 2: Parser Modifications
- Add support for `## SLIDE X:` format detection
- Implement section parsers:
  - `**Title:**` extraction
  - `### Main Points:` with bullet lists
  - `### Visuals:` descriptions (stored as metadata)
  - `### Speaker Notes:` with timing indicators
- Maintain backward compatibility with `---` delimiter format
- Add `--format` CLI option to switch between formats

### Phase 3: Enhanced Features
- Theme system for consistent visual styling
- Enhanced speaker notes with timing support
- Visual descriptions as slide metadata
- Better progress indicators and error messages

## Differences from Upstream

### Current Differences
1. **Documentation**:
   - Added FORK_NOTES.md (this file)
   - Updated README.md with fork information
   - Added .nvmrc for Node.js version pinning

2. **Repository Metadata**:
   - Repository name: `presentation-creator` (vs `md2googleslides`)
   - Package name: Will be updated to `presentation-creator`
   - Author: Harry Mower

### Planned Differences
1. **Parser** (`src/parser/`):
   - New outline format parser alongside existing parser
   - Format detection and switching logic
   - Enhanced section extraction

2. **CLI** (`bin/md2gslides.js`):
   - New `--format` option
   - New `--theme` option
   - Enhanced progress indicators

3. **Data Models** (`src/slide_generator.ts`):
   - Extended slide models for new sections
   - Visual description metadata

4. **Theme System** (new):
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

