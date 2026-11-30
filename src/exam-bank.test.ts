import { describe, it, expect } from 'vitest';
import katex from 'katex';
import { EXAM_TEMPLATE_COUNTS, generateExamQuestion } from './data/exam';
import {
  buildChapterMockQuestions,
  buildCustomMockQuestions,
  buildFullIcseMockQuestions,
} from './data/exam/mockBuilder';
import { CHAPTER_METADATA } from './data/syllabus';
import { loadPracticeQuestions } from './data/selina';
import { evaluateAnswer } from './engine/evaluator';

function validateTextAndKatex(str: string | undefined, label: string, allowEnglishUndefined = false) {
  if (!str) return;
  const badPattern = allowEnglishUndefined ? /\b(?:NaN|Infinity)\b/ : /\b(?:NaN|undefined|Infinity)\b/;
  expect(str, `${label} must not contain NaN/undefined/Infinity`).not.toMatch(badPattern);
  expect(str, `${label} must not contain uninterpolated \${}`).not.toMatch(/\$\{/);

  // Strip escaped \$ first, then check balanced $
  const cleaned = str.replace(/\\\$/g, '');
  // Check block math $$...$$
  let remaining = cleaned;
  const blockMatches = cleaned.match(/\$\$[\s\S]*?\$\$/g) || [];
  for (const bm of blockMatches) {
    const inner = bm.slice(2, -2).trim();
    if (inner) {
      katex.renderToString(inner, { displayMode: true, throwOnError: true, strict: 'ignore' });
    }
    remaining = remaining.replace(bm, ' ');
  }

  const inlineDollars = remaining.match(/\$/g) || [];
  expect(inlineDollars.length % 2, `${label} unbalanced '$' in: ${str}`).toBe(0);

  const inlineMatches = remaining.match(/\$[^$\n]+?\$/g) || [];
  for (const im of inlineMatches) {
    const inner = im.slice(1, -1).trim();
    if (inner) {
      katex.renderToString(inner, { displayMode: false, throwOnError: true, strict: 'ignore' });
    }
  }
}

describe('Unseen Exam Question Bank (Chapters 1-25)', () => {
  it('generates distinct Standard/Exam templates with valid KaTeX and passing self-evaluation across 20 seeds per slot', () => {
    for (let ch = 1; ch <= 25; ch++) {
      const slotCount = EXAM_TEMPLATE_COUNTS[ch];
      expect(slotCount).toBeGreaterThanOrEqual(4);
      const slotTitles = new Set<string>();

      for (let slot = 0; slot < slotCount; slot++) {
        for (let i = 0; i < 20; i++) {
          const seed = 10000 + ch * 1000 + slot * 100 + i * 7;
          const q = generateExamQuestion(ch, seed, slot);

          expect(q.chapterId).toBe(ch);
          expect((q.title ?? '').length).toBeGreaterThan(3);
          expect(['Standard', 'Exam']).toContain(q.difficulty);
          expect(q.solution.steps.length).toBeGreaterThan(0);

          if (i === 0) {
            const titleStr = q.title ?? q.id;
            expect(slotTitles.has(titleStr), `Duplicate title in ch${ch} slot ${slot}: ${titleStr}`).toBe(false);
            slotTitles.add(titleStr);
          }

          validateTextAndKatex(q.prompt, `ch${ch} slot${slot} prompt`);
          validateTextAndKatex(q.hintLadder.hint1Concept, `ch${ch} slot${slot} hint1`);
          validateTextAndKatex(q.hintLadder.hint2Formula, `ch${ch} slot${slot} hint2`);
          validateTextAndKatex(q.hintLadder.hint3Step, `ch${ch} slot${slot} hint3`);
          validateTextAndKatex(q.solution.finalAnswer, `ch${ch} slot${slot} finalAnswer`);
          for (const st of q.solution.steps) {
            validateTextAndKatex(st.step, `ch${ch} slot${slot} step`);
          }

          if (q.type === 'numerical' || q.type === 'expression') {
            expect(q.expectedAnswer, `Missing expectedAnswer ch${ch} slot${slot}`).toBeTruthy();
            const res = evaluateAnswer(q.expectedAnswer!, q.expectedAnswer!, {
              tolerance: q.tolerance,
              acceptableAnswers: q.acceptableAnswers,
            });
            expect(res.isCorrect, `Self-eval failed for ch${ch} slot${slot}: ${q.expectedAnswer}`).toBe(true);
          } else if (q.type === 'multi_part') {
            expect(q.subParts && q.subParts.length >= 2).toBe(true);
            for (const sp of q.subParts!) {
              validateTextAndKatex(sp.prompt, `ch${ch} slot${slot} subPart prompt`);
              const res = evaluateAnswer(sp.expectedAnswer, sp.expectedAnswer);
              expect(res.isCorrect, `Self-eval failed on subPart ${sp.id} ch${ch} slot${slot}: ${sp.expectedAnswer}`).toBe(true);
            }
          } else if (q.type === 'mcq' || q.type === 'assertion_reason') {
            expect(q.mcqOptions?.length).toBe(4);
            expect(q.correctOptionId).toBeTruthy();
          }
        }
      }
      expect(slotTitles.size).toBe(slotCount);
    }
  }, 60000);

  it('builds non-repeating Chapter Quick Tests and Custom Tests across all 25 chapters with Standard/Exam rigor', () => {
    for (let ch = 1; ch <= 25; ch++) {
      const qs = buildChapterMockQuestions(ch, 55000 + ch * 13);
      expect(qs.length).toBe(10);

      const prompts = new Set<string>();
      const titles = new Set<string>();
      let standardOrExamCount = 0;

      for (const q of qs) {
        expect(q.id).not.toMatch(/selina_/);
        const normPrompt = q.prompt.trim().toLowerCase().replace(/\s+/g, ' ');
        expect(prompts.has(normPrompt), `Duplicate prompt in ch${ch} quick test`).toBe(false);
        prompts.add(normPrompt);
        if (q.title) {
          expect(titles.has(q.title), `Duplicate title in ch${ch} quick test: ${q.title}`).toBe(false);
          titles.add(q.title);
        }
        if (q.difficulty === 'Standard' || q.difficulty === 'Exam') {
          standardOrExamCount++;
        }
      }
      expect(standardOrExamCount, `Too few Standard/Exam questions in ch${ch} quick test`).toBeGreaterThanOrEqual(7);
    }

    const custom = buildCustomMockQuestions([1, 5, 12, 19, 25], 88123);
    expect(custom.length).toBe(20);
    const customPrompts = new Set(custom.map((q) => q.prompt.trim().toLowerCase()));
    expect(customPrompts.size).toBe(20);
  });

  it('builds 80-mark Full ICSE Mock Tests with zero duplicate prompts, proper sections, and zero Selina IDs', () => {
    for (let run = 0; run < 5; run++) {
      const paper = buildFullIcseMockQuestions(77000 + run * 111);
      expect(paper.length).toBe(43);

      const prompts = new Set<string>();
      let secAMarks = 0;
      const secBGroups = new Map<number, number>();

      for (const q of paper) {
        expect(q.id).not.toMatch(/selina_/);
        const pNorm = q.prompt.trim().toLowerCase().replace(/\s+/g, ' ');
        expect(prompts.has(pNorm), `Duplicate prompt in Full ICSE run ${run}`).toBe(false);
        prompts.add(pNorm);

        if (q.section === 'A') {
          secAMarks += q.marks;
        } else if (q.section === 'B' && q.groupNumber) {
          secBGroups.set(q.groupNumber, (secBGroups.get(q.groupNumber) ?? 0) + q.marks);
        }
      }

      expect(secAMarks).toBe(40);
      expect(secBGroups.size).toBe(7);
      for (const [, m] of secBGroups) {
        expect(m).toBe(10);
      }
    }
  });

  it('validates KaTeX and syntax of all 25 Formula & Rules Sheets in syllabus.ts', () => {
    for (let ch = 1; ch <= 25; ch++) {
      const fs = CHAPTER_METADATA[ch]?.formulaSheet;
      expect(fs).toBeTruthy();
      expect(fs.keyRules.length).toBeGreaterThanOrEqual(3);
      expect(fs.formulas.length).toBeGreaterThanOrEqual(2);
      expect(fs.examTips.length).toBeGreaterThanOrEqual(2);

      fs.keyRules.forEach((rule, idx) => validateTextAndKatex(rule, `ch${ch} keyRule[${idx}]`, true));
      fs.examTips.forEach((tip, idx) => validateTextAndKatex(tip, `ch${ch} examTip[${idx}]`, true));
      fs.formulas.forEach((f, idx) => {
        katex.renderToString(f.latex, { displayMode: true, throwOnError: true, strict: 'ignore' });
        validateTextAndKatex(f.description, `ch${ch} formula[${idx}].description`, true);
      });
    }
  });

  it('ensures Practice Mode loads question-specific hints (not identical chapter-wide boilerplate)', async () => {
    for (let ch = 1; ch <= 25; ch++) {
      const qs = await loadPracticeQuestions(ch);
      expect(qs.length).toBeGreaterThan(20);
      const uniqueH1 = new Set<string>();
      const uniqueH2 = new Set<string>();
      const uniqueH3 = new Set<string>();

      for (const q of qs) {
        expect(q.hintLadder.hint1Concept).not.toMatch(/^Review the core definitions and rules for /i);
        uniqueH1.add(q.hintLadder.hint1Concept);
        uniqueH2.add(q.hintLadder.hint2Formula);
        uniqueH3.add(q.hintLadder.hint3Step);
      }

      expect(uniqueH1.size, `Ch ${ch} hint1 not updating per question`).toBeGreaterThan(Math.floor(qs.length * 0.7));
      expect(uniqueH2.size, `Ch ${ch} hint2 not updating per question`).toBeGreaterThan(Math.floor(qs.length * 0.7));
      expect(uniqueH3.size, `Ch ${ch} hint3 not updating per question`).toBeGreaterThan(Math.floor(qs.length * 0.7));
    }
  });
});
