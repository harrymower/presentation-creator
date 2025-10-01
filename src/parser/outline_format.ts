// Copyright 2024 Harry Mower (Fork)
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//    http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

import Debug from 'debug';
import {SlideDefinition} from '../slides';
import parseMarkdown from './parser';
import {Context} from './env';
import {Stylesheet} from './css';
import {processTokens, setRuleSet, getFullTokenRules} from './extract_slides';

const debug = Debug('md2gslides:outline');

/**
 * Regex pattern to detect outline format slide headers
 * Matches: ## SLIDE 1: or ## SLIDE 1 - or ## SLIDE 1-
 */
const SLIDE_HEADER_PATTERN = /^##\s+SLIDE\s+(\d+)\s*[:'-]/im;

/**
 * Regex to extract all slide boundaries
 * Matches: ## SLIDE X: or ## SLIDE X -
 */
const SLIDE_BOUNDARY_PATTERN = /^##\s+SLIDE\s+\d+\s*[:'-].*$/gim;

/**
 * Section header patterns for outline format
 */
const SECTION_PATTERNS = {
  title: /^\*\*Title:\*\*\s*(.+)$/im,
  mainPoints: /^###\s+Main\s+Points:/im,
  visuals: /^###\s+Visuals:/im,
  speakerNotes: /^###\s+Speaker\s+Notes(?:\s*\(([^)]+)\))?:/im,
};

/**
 * Interface for parsed outline slide sections
 */
interface OutlineSlide {
  slideNumber: number;
  rawContent: string;
  title?: string;
  mainPoints?: string;
  visuals?: string;
  speakerNotes?: string;
  speakerNotesTiming?: string;
}

/**
 * Detects if the markdown content uses the outline format
 * @param markdown The markdown content to check
 * @returns true if outline format is detected, false otherwise
 */
export function isOutlineFormat(markdown: string): boolean {
  const match = markdown.match(SLIDE_HEADER_PATTERN);
  debug('Format detection - found outline pattern: %s', !!match);
  return !!match;
}

/**
 * Splits markdown content into individual slides based on ## SLIDE X: headers
 * @param markdown The markdown content to split
 * @returns Array of outline slide objects with raw content
 */
function splitIntoSlides(markdown: string): OutlineSlide[] {
  const slides: OutlineSlide[] = [];

  // Find all slide header positions
  const headers: Array<{index: number; match: string; slideNumber: number}> =
    [];
  let match;
  const pattern = new RegExp(SLIDE_BOUNDARY_PATTERN.source, 'gim');

  while ((match = pattern.exec(markdown)) !== null) {
    const slideNumMatch = match[0].match(/SLIDE\s+(\d+)/i);
    if (slideNumMatch) {
      headers.push({
        index: match.index,
        match: match[0],
        slideNumber: parseInt(slideNumMatch[1], 10),
      });
    }
  }

  debug('Found %d slide headers', headers.length);

  // Extract content between headers
  for (let i = 0; i < headers.length; i++) {
    const startIndex = headers[i].index;
    const endIndex =
      i < headers.length - 1 ? headers[i + 1].index : markdown.length;
    const rawContent = markdown.substring(startIndex, endIndex).trim();

    slides.push({
      slideNumber: headers[i].slideNumber,
      rawContent,
    });
  }

  return slides;
}

/**
 * Extracts the title from a slide's raw content
 * @param content The slide's raw content
 * @returns The extracted title or undefined
 */
function extractTitle(content: string): string | undefined {
  const match = content.match(SECTION_PATTERNS.title);
  if (match && match[1]) {
    return match[1].trim();
  }
  return undefined;
}

/**
 * Extracts content between two section headers or from a header to the end
 * @param content The full slide content
 * @param startPattern The pattern marking the start of the section
 * @param endPatterns Optional patterns marking the end of the section
 * @returns The extracted section content or undefined
 */
function extractSection(
  content: string,
  startPattern: RegExp,
  endPatterns?: RegExp[]
): string | undefined {
  const startMatch = content.match(startPattern);
  if (!startMatch) {
    return undefined;
  }

  const startIndex = startMatch.index! + startMatch[0].length;
  let endIndex = content.length;

  // Find the earliest end pattern match
  if (endPatterns) {
    for (const endPattern of endPatterns) {
      const endMatch = content.substring(startIndex).match(endPattern);
      if (endMatch && endMatch.index !== undefined) {
        const potentialEndIndex = startIndex + endMatch.index;
        if (potentialEndIndex < endIndex) {
          endIndex = potentialEndIndex;
        }
      }
    }
  }

  const sectionContent = content.substring(startIndex, endIndex).trim();
  return sectionContent.length > 0 ? sectionContent : undefined;
}

/**
 * Parses the sections within a single outline slide
 * @param slide The outline slide to parse
 * @returns The slide with parsed sections
 */
function parseSlideSections(slide: OutlineSlide): OutlineSlide {
  const content = slide.rawContent;

  // Extract title
  slide.title = extractTitle(content);

  // Extract Main Points
  slide.mainPoints = extractSection(content, SECTION_PATTERNS.mainPoints, [
    SECTION_PATTERNS.visuals,
    SECTION_PATTERNS.speakerNotes,
  ]);

  // Extract Visuals
  slide.visuals = extractSection(content, SECTION_PATTERNS.visuals, [
    SECTION_PATTERNS.speakerNotes,
  ]);

  // Extract Speaker Notes and timing
  const speakerNotesMatch = content.match(SECTION_PATTERNS.speakerNotes);
  if (speakerNotesMatch) {
    slide.speakerNotesTiming = speakerNotesMatch[1]; // Capture timing if present
    slide.speakerNotes = extractSection(
      content,
      SECTION_PATTERNS.speakerNotes,
      [] // Speaker notes go to the end
    );
  }

  debug(
    'Parsed slide %d: title=%s, mainPoints=%s, visuals=%s, notes=%s',
    slide.slideNumber,
    !!slide.title,
    !!slide.mainPoints,
    !!slide.visuals,
    !!slide.speakerNotes
  );

  return slide;
}

/**
 * Converts an outline slide to a SlideDefinition using the existing parser
 * @param outlineSlide The parsed outline slide
 * @param css Optional stylesheet
 * @returns A SlideDefinition object
 */
function convertToSlideDefinition(
  outlineSlide: OutlineSlide,
  css?: Stylesheet
): SlideDefinition {
  // Build markdown content for the slide using classic format
  let slideMarkdown = '';

  // Add title as H1
  if (outlineSlide.title) {
    slideMarkdown += `# ${outlineSlide.title}\n\n`;
  }

  // Add main points as body content
  if (outlineSlide.mainPoints) {
    slideMarkdown += `${outlineSlide.mainPoints}\n\n`;
  }

  // Add speaker notes as HTML comment
  if (outlineSlide.speakerNotes) {
    slideMarkdown += `<!--\n${outlineSlide.speakerNotes}\n-->\n`;
  }

  debug('Converted slide markdown:\n%s', slideMarkdown);

  // Parse using existing token processor
  const tokens = parseMarkdown(slideMarkdown);
  const context = new Context(css);

  // Set the rule set to full token rules for complete document processing
  setRuleSet(getFullTokenRules());

  // Process tokens to build the slide
  processTokens(tokens, context);
  context.done();

  // Get the generated slide (should be exactly one)
  const slide = context.slides[0] || {
    bodies: [],
    tables: [],
  };

  // Store visual descriptions
  if (outlineSlide.visuals) {
    slide.visualDescriptions = outlineSlide.visuals
      .split('\n')
      .map(line => line.trim())
      .filter(
        line =>
          line.length > 0 && (line.startsWith('-') || line.startsWith('*'))
      )
      .map(line => line.replace(/^[-*]\s*/, ''));
  }

  // Store speaker notes timing
  if (outlineSlide.speakerNotesTiming) {
    slide.speakerNotesTiming = outlineSlide.speakerNotesTiming;
  }

  return slide;
}

/**
 * Extracts slides from markdown using the outline format
 * @param markdown The markdown content in outline format
 * @param css Optional stylesheet
 * @returns Array of SlideDefinition objects
 */
export function extractOutlineSlides(
  markdown: string,
  css?: Stylesheet
): SlideDefinition[] {
  debug('Extracting slides from outline format');

  // Split into individual slides
  const outlineSlides = splitIntoSlides(markdown);

  // Parse sections for each slide
  const parsedSlides = outlineSlides.map(parseSlideSections);

  // Convert to SlideDefinition objects
  const slides = parsedSlides.map(slide =>
    convertToSlideDefinition(slide, css)
  );

  debug('Extracted %d slides from outline format', slides.length);

  return slides;
}
