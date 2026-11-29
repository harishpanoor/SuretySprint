import { Question } from '../../types/curriculum';
import { CHAPTER_METADATA } from '../syllabus';

export const SELINA_PRACTICE_COUNTS: Record<number, number> = {
  1: 71,
  2: 68,
  3: 99,
  4: 104,
  5: 118,
  6: 118,
  7: 91,
  8: 146,
  9: 49,
  10: 70,
  11: 47,
  12: 48,
  13: 66,
  14: 51,
  15: 49,
  16: 51,
  17: 31,
  18: 58,
  19: 113,
  20: 54,
  21: 179,
  22: 42,
  23: 97,
  24: 47,
  25: 46,
};

export const TOTAL_SELINA_QUESTIONS = Object.values(SELINA_PRACTICE_COUNTS).reduce((a, b) => a + b, 0);

const CHAPTER_LOADERS: Record<number, () => Promise<{ default: unknown }>> = {
  1: () => import('./ch01.json'),
  2: () => import('./ch02.json'),
  3: () => import('./ch03.json'),
  4: () => import('./ch04.json'),
  5: () => import('./ch05.json'),
  6: () => import('./ch06.json'),
  7: () => import('./ch07.json'),
  8: () => import('./ch08.json'),
  9: () => import('./ch09.json'),
  10: () => import('./ch10.json'),
  11: () => import('./ch11.json'),
  12: () => import('./ch12.json'),
  13: () => import('./ch13.json'),
  14: () => import('./ch14.json'),
  15: () => import('./ch15.json'),
  16: () => import('./ch16.json'),
  17: () => import('./ch17.json'),
  18: () => import('./ch18.json'),
  19: () => import('./ch19.json'),
  20: () => import('./ch20.json'),
  21: () => import('./ch21.json'),
  22: () => import('./ch22.json'),
  23: () => import('./ch23.json'),
  24: () => import('./ch24.json'),
  25: () => import('./ch25.json'),
};

function ensureQuestionHints(questions: Question[], chapterId: number): Question[] {
  const meta = CHAPTER_METADATA[chapterId];
  if (!meta?.formulaSheet) return questions;

  const { keyRules, formulas, examTips } = meta.formulaSheet;
  const fallbackRule = keyRules[0] || `Apply the fundamental concept of ${meta.name}.`;
  const fallbackFormula = formulas[0]
    ? `${formulas[0].title}: $${formulas[0].latex}$`
    : `Refer to the ${meta.shortName} Formula Sheet for exact identities.`;
  const fallbackTip = examTips[0] || 'Check signs, units, and simplification carefully before submitting.';

  return questions.map((q) => {
    const h = q.hintLadder;
    const isGenericBoilerplate = !h || /^Review the core definitions and rules for /i.test(h.hint1Concept || '');
    if (!isGenericBoilerplate && h.hint1Concept && h.hint2Formula && h.hint3Step) {
      return q;
    }
    return {
      ...q,
      hintLadder: {
        hint1Concept: h?.hint1Concept && !isGenericBoilerplate ? h.hint1Concept : fallbackRule,
        hint2Formula: h?.hint2Formula && !isGenericBoilerplate ? h.hint2Formula : fallbackFormula,
        hint3Step: h?.hint3Step && !isGenericBoilerplate ? h.hint3Step : fallbackTip,
      },
    };
  });
}

/**
 * Loads all Selina textbook questions for Practice Mode (code-split per chapter).
 * These textbook questions are strictly confined to Practice Mode and never reused in Exam Mode.
 */
export async function loadPracticeQuestions(chapterId: number): Promise<Question[]> {
  const loader = CHAPTER_LOADERS[chapterId];
  if (!loader) {
    throw new Error(`No practice bank loader found for Chapter ${chapterId}`);
  }
  const mod = await loader();
  const raw = mod.default as Question[];
  return ensureQuestionHints(raw, chapterId);
}
