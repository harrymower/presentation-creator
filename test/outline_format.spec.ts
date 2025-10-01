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

import chai from 'chai';
import chaiAsPromised from 'chai-as-promised';
import {
  isOutlineFormat,
  extractOutlineSlides,
} from '../src/parser/outline_format';
import extractSlides from '../src/parser/extract_slides';
import * as fs from 'fs';
import * as path from 'path';

const expect = chai.expect;
chai.use(chaiAsPromised);

describe('Outline Format Parser', () => {
  describe('isOutlineFormat', () => {
    it('should detect outline format with ## SLIDE X:', () => {
      const markdown = '## SLIDE 1: Title\n**Title:** Test';
      expect(isOutlineFormat(markdown)).to.be.true;
    });

    it('should detect outline format with ## SLIDE X -', () => {
      const markdown = '## SLIDE 1 - Title\n**Title:** Test';
      expect(isOutlineFormat(markdown)).to.be.true;
    });

    it('should not detect classic format with ---', () => {
      const markdown = '# Title\n---\n# Another Title';
      expect(isOutlineFormat(markdown)).to.be.false;
    });

    it('should not detect classic format without slide markers', () => {
      const markdown = '# Title\n## Subtitle\nSome content';
      expect(isOutlineFormat(markdown)).to.be.false;
    });

    it('should handle empty markdown', () => {
      const markdown = '';
      expect(isOutlineFormat(markdown)).to.be.false;
    });
  });

  describe('extractOutlineSlides', () => {
    describe('with simple outline format', () => {
      const markdown = `## SLIDE 1: Introduction
**Title:** Welcome

### Main Points:
- Point one
- Point two

### Speaker Notes:
These are the notes.`;

      const slides = extractOutlineSlides(markdown);

      it('should extract one slide', () => {
        expect(slides).to.have.length(1);
      });

      it('should extract the title', () => {
        expect(slides[0]).to.have.nested.property('title.rawText', 'Welcome');
      });

      it('should extract main points as body', () => {
        expect(slides[0].bodies).to.have.length(1);
        expect(slides[0].bodies[0].text?.rawText).to.include('Point one');
        expect(slides[0].bodies[0].text?.rawText).to.include('Point two');
      });

      it('should extract speaker notes', () => {
        expect(slides[0].notes?.rawText).to.include('These are the notes');
      });
    });

    describe('with multiple slides', () => {
      const markdown = `## SLIDE 1: First
**Title:** First Slide

### Main Points:
- First point

## SLIDE 2: Second
**Title:** Second Slide

### Main Points:
- Second point`;

      const slides = extractOutlineSlides(markdown);

      it('should extract two slides', () => {
        expect(slides).to.have.length(2);
      });

      it('should extract first slide title', () => {
        expect(slides[0]).to.have.nested.property(
          'title.rawText',
          'First Slide'
        );
      });

      it('should extract second slide title', () => {
        expect(slides[1]).to.have.nested.property(
          'title.rawText',
          'Second Slide'
        );
      });
    });

    describe('with visual descriptions', () => {
      const markdown = `## SLIDE 1: Test
**Title:** Test Slide

### Visuals:
- Background image
- Company logo
- Chart showing growth`;

      const slides = extractOutlineSlides(markdown);

      it('should extract visual descriptions', () => {
        expect(slides[0].visualDescriptions).to.be.an('array');
        expect(slides[0].visualDescriptions).to.have.length(3);
      });

      it('should extract visual description text', () => {
        expect(slides[0].visualDescriptions).to.include('Background image');
        expect(slides[0].visualDescriptions).to.include('Company logo');
        expect(slides[0].visualDescriptions).to.include('Chart showing growth');
      });
    });

    describe('with speaker notes timing', () => {
      const markdown = `## SLIDE 1: Test
**Title:** Test Slide

### Speaker Notes (45 seconds):
These are timed notes.`;

      const slides = extractOutlineSlides(markdown);

      it('should extract speaker notes timing', () => {
        expect(slides[0].speakerNotesTiming).to.equal('45 seconds');
      });

      it('should extract speaker notes content', () => {
        expect(slides[0].notes?.rawText).to.include('These are timed notes');
      });
    });

    describe('with nested bullet points', () => {
      const markdown = `## SLIDE 1: Test
**Title:** Test Slide

### Main Points:
- Main point one
  - Sub point one
  - Sub point two
- Main point two`;

      const slides = extractOutlineSlides(markdown);

      it('should preserve nested structure', () => {
        const bodyText = slides[0].bodies[0].text?.rawText || '';
        expect(bodyText).to.include('Main point one');
        expect(bodyText).to.include('Sub point one');
        expect(bodyText).to.include('Sub point two');
        expect(bodyText).to.include('Main point two');
      });
    });

    describe('with missing optional sections', () => {
      const markdown = `## SLIDE 1: Minimal
**Title:** Minimal Slide`;

      const slides = extractOutlineSlides(markdown);

      it('should handle missing Main Points', () => {
        expect(slides[0].bodies).to.have.length(0);
      });

      it('should handle missing Visuals', () => {
        expect(slides[0].visualDescriptions).to.be.undefined;
      });

      it('should handle missing Speaker Notes', () => {
        expect(slides[0].notes).to.be.undefined;
      });
    });

    describe('with non-sequential slide numbers', () => {
      const markdown = `## SLIDE 1: First
**Title:** First

## SLIDE 5: Fifth
**Title:** Fifth

## SLIDE 3: Third
**Title:** Third`;

      const slides = extractOutlineSlides(markdown);

      it('should extract all slides regardless of numbering', () => {
        expect(slides).to.have.length(3);
      });

      it('should preserve slide order from document', () => {
        expect(slides[0].title?.rawText).to.equal('First');
        expect(slides[1].title?.rawText).to.equal('Fifth');
        expect(slides[2].title?.rawText).to.equal('Third');
      });
    });
  });

  describe('Integration with extractSlides', () => {
    it('should auto-detect and use outline format', () => {
      const markdown = `## SLIDE 1: Test
**Title:** Auto-detected

### Main Points:
- Point one`;

      const slides = extractSlides(markdown);

      expect(slides).to.have.length(1);
      expect(slides[0].title?.rawText).to.equal('Auto-detected');
    });

    it('should use classic format when no outline markers', () => {
      const markdown = '# Classic Title\n## Subtitle\n\nBody text';

      const slides = extractSlides(markdown);

      expect(slides).to.have.length(1);
      expect(slides[0].title?.rawText).to.equal('Classic Title');
      expect(slides[0].subtitle?.rawText).to.equal('Subtitle');
    });

    it('should handle classic format with --- delimiters', () => {
      const markdown = '# First\n---\n# Second';

      const slides = extractSlides(markdown);

      expect(slides).to.have.length(2);
      expect(slides[0].title?.rawText).to.equal('First');
      expect(slides[1].title?.rawText).to.equal('Second');
    });
  });

  describe('Real-world example', () => {
    it('should parse the simple outline fixture', () => {
      const fixturePath = path.join(
        __dirname,
        'fixtures',
        'outline_format_simple.md'
      );
      const markdown = fs.readFileSync(fixturePath, 'utf-8');

      const slides = extractSlides(markdown);

      expect(slides).to.have.length(3);

      // Slide 1
      expect(slides[0].title?.rawText).to.equal('Welcome to the Presentation');
      expect(slides[0].speakerNotesTiming).to.equal('30 seconds');
      expect(slides[0].visualDescriptions).to.have.length(2);

      // Slide 2
      expect(slides[1].title?.rawText).to.equal('Our Amazing Features');
      expect(slides[1].bodies[0].text?.rawText).to.include('Feature one');

      // Slide 3
      expect(slides[2].title?.rawText).to.equal('Thank You');
      expect(slides[2].speakerNotesTiming).to.equal('45 seconds');
    });
  });
});
