import { Question } from '../../types/curriculum';
import { generateUnit1to3ExamQuestion } from './unit1to3';
import { generateUnit4ExamQuestion } from './unit4geometry';
import { generateUnit5to8ExamQuestion } from './unit5to8';

export const EXAM_TEMPLATE_COUNTS: Record<number, number> = {
  1: 5, 2: 5, 3: 5, 4: 5, 5: 5, 6: 5, 7: 5, 8: 5,
  9: 5, 10: 5, 11: 5, 12: 5, 13: 5, 14: 4, 15: 5, 16: 5,
  17: 5, 18: 5, 19: 5, 20: 5, 21: 5, 22: 5, 23: 5, 24: 5, 25: 5,
};

export function generateExamQuestion(chapterId: number, seed?: number, slot?: number): Question {
  if (chapterId >= 1 && chapterId <= 8) {
    return generateUnit1to3ExamQuestion(chapterId, seed, slot);
  }
  if (chapterId >= 9 && chapterId <= 16) {
    return generateUnit4ExamQuestion(chapterId, seed, slot);
  }
  if (chapterId >= 17 && chapterId <= 25) {
    return generateUnit5to8ExamQuestion(chapterId, seed, slot);
  }
  throw new Error(`Invalid chapterId for generateExamQuestion: ${chapterId}`);
}
