import { describe, it, expect } from 'vitest';
import katex from 'katex';
import { evaluateAnswer } from './engine/evaluator';
import { CHAPTER_MODULES } from './data/chapters';
import { loadPracticeQuestions, SELINA_PRACTICE_COUNTS, TOTAL_SELINA_QUESTIONS } from './data/selina';

describe('Selina Practice Bank Comprehensive Verification (All 25 Chapters)', () => {
  it('tracks exact textbook counts per chapter and keeps Practice and Exam Mode strictly disjoint', async () => {
    let total = 0;
    for (let ch = 1; ch <= 25; ch++) {
      const practiceQs = await loadPracticeQuestions(ch);
      expect(practiceQs.length).toBe(SELINA_PRACTICE_COUNTS[ch]);
      total += practiceQs.length;

      const practiceIds = new Set(practiceQs.map((q) => q.id));
      const examQs = CHAPTER_MODULES[ch].curatedQuestions;
      for (const eq of examQs) {
        expect(practiceIds.has(eq.id)).toBe(false);
        expect(eq.id).not.toMatch(/^selina_/);
      }
    }
    expect(total).toBe(TOTAL_SELINA_QUESTIONS);
    expect(TOTAL_SELINA_QUESTIONS).toBe(1913);
  }, 15000);

  for (let ch = 1; ch <= 25; ch++) {
    it(`Ch ${ch}: loads cleanly via loadPracticeQuestions, valid KaTeX, syllabus hints, and 100% self-eval on auto-graded items`, async () => {
      const questions = await loadPracticeQuestions(ch);
      expect(questions.length).toBeGreaterThanOrEqual(30);

      for (const q of questions) {
        expect(q.id).toBeTruthy();
        expect(q.chapterId).toBe(ch);
        expect(q.prompt).toBeTruthy();
        expect(q.exerciseName).toBeTruthy();
        expect(q.hintLadder.hint1Concept).toBeTruthy();
        expect(q.hintLadder.hint2Formula).toBeTruthy();
        expect(q.hintLadder.hint3Step).toBeTruthy();

        // No raw HTML tag leakage
        expect(q.prompt).not.toMatch(/<(?:span|div|p|table|tr|td|th|sup|sub|ol|li|img|picture)\b/i);

        // Balanced unescaped $ delimiters across prompt, enriched hints, AND full solution steps
        const textsToCheck = [
          q.prompt,
          q.hintLadder.hint1Concept,
          q.hintLadder.hint2Formula,
          q.hintLadder.hint3Step,
          q.solution.finalAnswer,
          ...q.solution.steps.map((s) => s.step),
        ];
        expect(q.solution.steps.length).toBeGreaterThanOrEqual(1);
        for (const str of textsToCheck) {
          const dollars = str.match(/(?<!\\)\$/g) || [];
          expect(dollars.length % 2).toBe(0);
          for (const m of str.matchAll(/\$[^$\n]+?\$/g)) {
            expect(() =>
              katex.renderToString(m[0].slice(1, -1), { displayMode: false, throwOnError: true, strict: 'ignore' })
            ).not.toThrow();
          }
        }

        // Diagram URL format check
        if (q.diagramImageUrl) {
          expect(q.diagramImageUrl).toMatch(/^\/diagrams\/selina\/.+\.(?:webp|png|jpg)$/);
        }

        // Auto-graded integrity checks
        if (q.type === 'mcq') {
          expect(q.mcqOptions?.length).toBe(4);
          expect(q.correctOptionId).toMatch(/^[ABCD]$/);
          for (const opt of q.mcqOptions!) {
            expect(opt.text).toBeTruthy();
            const optDollars = opt.text.match(/(?<!\\)\$/g) || [];
            expect(optDollars.length % 2).toBe(0);
          }
        } else if (q.type === 'numerical' || q.type === 'expression') {
          expect(q.expectedAnswer).toBeTruthy();
          const res = evaluateAnswer(q.expectedAnswer!, q.expectedAnswer!, {
            tolerance: q.tolerance,
            acceptableAnswers: q.acceptableAnswers,
          });
          if (!res.isCorrect) {
            throw new Error(`Ch ${ch} ${q.id} failed self-eval: expected="${q.expectedAnswer}" norm="${res.normalizedExpectedAnswer}"`);
          }
          expect(res.isCorrect).toBe(true);
        } else if (q.type === 'multi_part') {
          expect(q.subParts?.length).toBeGreaterThanOrEqual(2);
          for (const sp of q.subParts!) {
            const res = evaluateAnswer(sp.expectedAnswer, sp.expectedAnswer, {
              tolerance: sp.tolerance,
              acceptableAnswers: sp.acceptableAnswers,
            });
            if (!res.isCorrect) {
              throw new Error(`Ch ${ch} ${q.id} subpart ${sp.id} failed self-eval: expected="${sp.expectedAnswer}"`);
            }
            expect(res.isCorrect).toBe(true);
          }
        } else if (q.type === 'notebook') {
          expect(q.answerKeyText).toBeTruthy();
        }
      }
    }, 15000);
  }
});
