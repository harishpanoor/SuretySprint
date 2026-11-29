import { Question } from '../../types/curriculum';
import { createRNG, SeededRNG } from '../../engine/rng';
import { CHAPTER_MODULES } from '../chapters';
import { EXAM_TEMPLATE_COUNTS, generateExamQuestion } from './index';

function normalizeKey(text: string | undefined): string {
  return (text || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

function getInteractiveCuratedPool(chapterId: number, rng: SeededRNG, prioritizeHard: boolean): Question[] {
  const mod = CHAPTER_MODULES[chapterId];
  if (!mod) return [];
  const eligible = mod.curatedQuestions.filter((q) => q.type !== 'notebook');
  if (!prioritizeHard) {
    return rng.shuffle(eligible);
  }
  const exam = rng.shuffle(eligible.filter((q) => q.difficulty === 'Exam'));
  const standard = rng.shuffle(eligible.filter((q) => q.difficulty === 'Standard'));
  const easy = rng.shuffle(eligible.filter((q) => q.difficulty === 'Easy'));
  return [...exam, ...standard, ...easy];
}

function tryClaim(
  q: Question,
  usedTitles: Set<string>,
  usedPrompts: Set<string>
): boolean {
  const tKey = `${q.chapterId}::${normalizeKey(q.title)}`;
  const pKey = normalizeKey(q.prompt);
  if (usedPrompts.has(pKey) || (q.title && usedTitles.has(tKey))) {
    return false;
  }
  if (q.title) usedTitles.add(tKey);
  usedPrompts.add(pKey);
  return true;
}

/**
 * Generates 10 unseen, non-repeating Chapter Quick Test questions:
 * - Draws all 4-5 distinct Standard/Exam templates from the unseen exam generator
 * - Fills remaining slots with Standard/Exam curated unseen problems (max 2 Easy warmups)
 */
export function buildChapterMockQuestions(chapterId: number, baseSeed: number = Date.now()): Question[] {
  const rng = createRNG(baseSeed);
  const mod = CHAPTER_MODULES[chapterId];
  if (!mod) return [];

  const usedTitles = new Set<string>();
  const usedPrompts = new Set<string>();
  const picked: Question[] = [];

  // 1) Draw all distinct procedural Exam templates for this chapter
  const slotCount = EXAM_TEMPLATE_COUNTS[chapterId] ?? 0;
  const slots = rng.shuffle(Array.from({ length: slotCount }, (_, i) => i));
  for (let i = 0; i < slots.length && picked.length < 10; i++) {
    const q = generateExamQuestion(chapterId, baseSeed + i * 97 + 13, slots[i]);
    if (tryClaim(q, usedTitles, usedPrompts)) {
      picked.push(q);
    }
  }

  // 2) Draw Standard/Exam curated questions first (up to 10 total, capping Easy at 2 unless needed)
  const curatedPool = getInteractiveCuratedPool(chapterId, rng, true);
  let easyCount = 0;
  for (const q of curatedPool) {
    if (picked.length >= 10) break;
    if (q.difficulty === 'Easy' && easyCount >= 2) continue;
    if (tryClaim(q, usedTitles, usedPrompts)) {
      picked.push(q);
      if (q.difficulty === 'Easy') easyCount++;
    }
  }

  // 3) Top up if fewer than 10 (e.g. Ch 14 with 4 generator slots + 6 curated where >2 Easy existed)
  for (const q of curatedPool) {
    if (picked.length >= 10) break;
    if (tryClaim(q, usedTitles, usedPrompts)) {
      picked.push(q);
    }
  }

  // 4) Fallback only if combined unseen pool was below 10
  for (let attempt = 0; picked.length < 10 && attempt < 15; attempt++) {
    const g = mod.generator(baseSeed + 700 + attempt * 131);
    if (tryClaim(g, usedTitles, usedPrompts)) {
      picked.push(g);
    }
  }

  // Order progression nicely: MCQs/Easy -> Standard -> Exam
  const rank = (q: Question) => (q.difficulty === 'Easy' ? 0 : q.difficulty === 'Standard' ? 1 : 2);
  picked.sort((a, b) => rank(a) - rank(b));

  return picked.map((q, idx) => ({
    ...q,
    id: `exam_ch${chapterId}_${baseSeed}_${idx}_${q.id}`,
  }));
}

/**
 * Generates Custom Multi-Chapter Test (4 distinct Standard/Exam questions per chosen chapter)
 */
export function buildCustomMockQuestions(chapterIds: number[], baseSeed: number = Date.now()): Question[] {
  const rng = createRNG(baseSeed);
  const usedTitles = new Set<string>();
  const usedPrompts = new Set<string>();
  const questions: Question[] = [];

  chapterIds.forEach((chId, chIdx) => {
    const slotCount = EXAM_TEMPLATE_COUNTS[chId] ?? 0;
    const slots = rng.shuffle(Array.from({ length: slotCount }, (_, i) => i));
    let addedForChapter = 0;

    // 2 distinct procedural Exam templates
    for (let sIdx = 0; sIdx < slots.length && addedForChapter < 2; sIdx++) {
      const q = generateExamQuestion(chId, baseSeed + chIdx * 173 + sIdx * 61 + 19, slots[sIdx]);
      if (tryClaim(q, usedTitles, usedPrompts)) {
        questions.push({
          ...q,
          id: `exam_cust_gen${sIdx}_ch${chId}_${baseSeed}`,
        });
        addedForChapter++;
      }
    }

    // 2 unseen Standard/Exam curated questions
    const curated = getInteractiveCuratedPool(chId, rng, true);
    let curatedAdded = 0;
    for (const q of curated) {
      if (curatedAdded >= 2) break;
      if (tryClaim(q, usedTitles, usedPrompts)) {
        questions.push({
          ...q,
          id: `exam_cust_ch${chId}_${baseSeed}_${curatedAdded}_${q.id}`,
        });
        curatedAdded++;
      }
    }
  });

  return questions;
}

export type MockPaperQuestion = Question & {
  section?: 'A' | 'B';
  groupNumber?: number;
  questionLabel?: string;
};

/**
 * Generates Full CISCE Class 9 Mock Test (80 Marks, 3 Hours):
 * - Section A (40 Marks Compulsory): Q1 (16 MCQs x 1m from 16 distinct chapters), Q2 (3x4m Exam), Q3 (3x4m Exam)
 * - Section B (Attempt 4 of 7, 40 Marks): 7 groups x [3m, 3m, 4m], all distinct Standard/Exam questions
 */
export function buildFullIcseMockQuestions(baseSeed: number = Date.now()): MockPaperQuestion[] {
  const rng = createRNG(baseSeed);
  const usedTitles = new Set<string>();
  const usedPrompts = new Set<string>();

  // Prepare per-chapter shuffled queues of unused Exam slots and Curated pools
  const chapterSlots: Record<number, number[]> = {};
  const chapterCurated: Record<number, Question[]> = {};
  for (let ch = 1; ch <= 25; ch++) {
    const cnt = EXAM_TEMPLATE_COUNTS[ch] ?? 0;
    chapterSlots[ch] = rng.shuffle(Array.from({ length: cnt }, (_, i) => i));
    chapterCurated[ch] = getInteractiveCuratedPool(ch, rng, true);
  }

  let genCounter = 0;
  const pullExamTemplate = (chId: number, preferExamTier: boolean): Question | null => {
    const slots = chapterSlots[chId] || [];
    const candidates: { idx: number; q: Question }[] = [];
    for (let i = 0; i < slots.length; i++) {
      genCounter++;
      const q = generateExamQuestion(chId, baseSeed + genCounter * 109 + 7, slots[i]);
      candidates.push({ idx: i, q });
    }
    if (preferExamTier) {
      candidates.sort((a, b) => (b.q.difficulty === 'Exam' ? 1 : 0) - (a.q.difficulty === 'Exam' ? 1 : 0));
    }
    for (const item of candidates) {
      if (tryClaim(item.q, usedTitles, usedPrompts)) {
        slots.splice(item.idx, 1);
        return item.q;
      }
    }
    return null;
  };

  const pullCurated = (chId: number, mcqOnly: boolean): Question | null => {
    const pool = chapterCurated[chId] || [];
    for (let i = 0; i < pool.length; i++) {
      const q = pool[i];
      if (mcqOnly && q.type !== 'mcq' && q.type !== 'assertion_reason') continue;
      if (!mcqOnly && (q.type === 'mcq' || q.type === 'assertion_reason')) continue;
      if (tryClaim(q, usedTitles, usedPrompts)) {
        pool.splice(i, 1);
        return q;
      }
    }
    return null;
  };

  const questions: MockPaperQuestion[] = [];

  // Section A - Q1: 16 MCQs from 16 distinct shuffled chapters (16 marks)
  const q1Chapters = rng.shuffle(Array.from({ length: 25 }, (_, i) => i + 1));
  const q1Picked: Question[] = [];
  for (const ch of q1Chapters) {
    if (q1Picked.length >= 16) break;
    const mcq = pullCurated(ch, true);
    if (mcq) q1Picked.push(mcq);
  }
  // Top up from remaining chapters if needed
  for (let ch = 1; ch <= 25 && q1Picked.length < 16; ch++) {
    const mcq = pullCurated(ch, true);
    if (mcq) q1Picked.push(mcq);
  }
  q1Picked.forEach((q, idx) => {
    questions.push({
      ...q,
      marks: 1,
      id: `icse_secA_q1_${idx + 1}_${baseSeed}`,
      section: 'A',
      questionLabel: `Q1(${idx + 1})`,
    });
  });

  // Section A - Q2 & Q3: 6 distinct Exam-tier 4-mark challenges spanning balanced units (24 marks)
  const secABuckets = [
    rng.choice([1, 2, 3]),                   // Arithmetic / Commercial
    rng.choice([4, 5, 6, 7, 8]),             // Algebra
    rng.choice([9, 10, 11, 12, 13, 15, 16]), // Geometry
    rng.choice([17, 18]),                    // Statistics
    rng.choice([19, 20]),                    // Mensuration
    rng.choice([21, 22, 23, 24, 25]),        // Trig / Coord
  ];

  const roman = ['i', 'ii', 'iii'];
  secABuckets.forEach((chId, idx) => {
    const qNum = idx < 3 ? 2 : 3;
    const subIdx = idx % 3;
    const q = pullExamTemplate(chId, true) || pullCurated(chId, false) || CHAPTER_MODULES[chId].generator(baseSeed + idx * 59);
    questions.push({
      ...q,
      marks: 4,
      id: `icse_secA_q${qNum}_${subIdx + 1}_${baseSeed}`,
      section: 'A',
      questionLabel: `Q${qNum}(${roman[subIdx]})`,
    });
  });

  // Section B - Q4..Q10: 7 groups of [3m, 3m, 4m], balanced across all units, zero repeating chapters per group
  const unitGroups: number[][] = [
    [rng.choice([1, 2]), 3, 4],                    // Q4: Arithmetic / CI / Expansions
    [5, 6, 8],                                     // Q5: Factorisation / Simul Eq / Logs
    [7, 9, rng.choice([10, 14])],                  // Q6: Indices / Congruency / Isosceles or Construction
    [11, 12, 13],                                  // Q7: Mid-point / Pythagoras / Rectilinear
    [15, 16, 19],                                  // Q8: Area Theorems / Circle / Mensuration Plane
    [17, 18, 20],                                  // Q9: Statistics / Mean-Median / 3D Solids
    [rng.choice([21, 22]), rng.choice([23, 24]), 25], // Q10: Trig / Coord Lines / Distance
  ];
  const shuffledGroups = rng.shuffle(unitGroups);

  shuffledGroups.forEach((chs, gIdx) => {
    const qNum = 4 + gIdx;
    const marksPattern = [3, 3, 4];
    chs.forEach((ch, pIdx) => {
      const m = marksPattern[pIdx];
      const preferExam = m === 4;
      // Alternate procedural Exam bank & Curated unseen non-MCQ problems cleanly
      const q =
        (pIdx !== 1
          ? pullExamTemplate(ch, preferExam) || pullCurated(ch, false)
          : pullCurated(ch, false) || pullExamTemplate(ch, preferExam)) ||
        generateExamQuestion(ch, baseSeed + 9000 + gIdx * 17 + pIdx * 5);

      questions.push({
        ...q,
        marks: m,
        id: `icse_secB_q${qNum}_${pIdx + 1}_${baseSeed}`,
        section: 'B',
        groupNumber: qNum,
        questionLabel: `Q${qNum}(${roman[pIdx]})`,
      });
    });
  });

  return questions;
}
