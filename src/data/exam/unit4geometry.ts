import { Question } from '../../types/curriculum';
import { createRNG } from '../../engine/rng';

export function generateUnit4ExamQuestion(chapterId: number, seed?: number, slot?: number): Question {
  const rng = createRNG(seed);
  const pick = (n: number) => (slot !== undefined ? ((slot % n) + n) % n : rng.int(0, n - 1));

  switch (chapterId) {
    case 9: {
      const k = pick(5);
      if (k === 0) {
        const x = rng.int(4, 10);
        const y = rng.int(3, 9);
        const a = rng.choice([2, 3]);
        const b = rng.choice([2, 3, 4]);
        const s1 = a * x + 1;
        const s2 = b * y - 2;
        return {
          id: `exam_gen_ch09_${rng.int(10000, 99999)}`,
          chapterId: 9,
          unitId: 4,
          title: 'Congruent Triangles Algebraic Side System (CPCTC)',
          type: 'multi_part',
          difficulty: 'Exam',
          marks: 4,
          prompt: `Given $\\triangle ABC \\cong \\triangle PQR$ with $AB = ${a}x + 1$ cm, $PQ = ${s1}$ cm, $BC = ${b}y - 2$ cm, and $QR = ${s2}$ cm. Using CPCTC, determine $x$ and $y$.`,
          subParts: [
            { id: 'x', partLabel: 'x =', prompt: 'Value of x', expectedAnswer: `${x}`, marks: 2 },
            { id: 'y', partLabel: 'y =', prompt: 'Value of y', expectedAnswer: `${y}`, marks: 2 },
          ],
          hintLadder: {
            hint1Concept: 'Corresponding Parts of Congruent Triangles are Congruent (CPCTC).',
            hint2Formula: '$AB = PQ$ and $BC = QR$.',
            hint3Step: `Equate $${a}x + 1 = ${s1}$ and $${b}y - 2 = ${s2}$.`,
          },
          solution: {
            steps: [
              { step: `By CPCTC, $AB = PQ \\implies ${a}x + 1 = ${s1} \\implies x = ${x}$.`, markTag: '[2m]' },
              { step: `Similarly, $BC = QR \\implies ${b}y - 2 = ${s2} \\implies y = ${y}$.`, markTag: '[2m]' },
            ],
            finalAnswer: `x = ${x}, y = ${y}`,
          },
          isGenerated: true,
        };
      }
      if (k === 1) {
        const A = rng.choice([36, 40, 50, 64, 70]);
        const B = (180 - A) / 2;
        const ext = 180 - B;
        return {
          id: `exam_gen_ch09_${rng.int(10000, 99999)}`,
          chapterId: 9,
          unitId: 4,
          title: 'Exterior Angle in Congruent Armed Triangle',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `In $\\triangle ABC$, $AB = AC$ and $\\angle A = ${A}^\\circ$. If side $BC$ is produced to $D$, find the exterior angle $\\angle ACD$ (in degrees).`,
          expectedAnswer: `${ext}`,
          hintLadder: {
            hint1Concept: 'In an isosceles triangle, angles opposite equal sides are equal.',
            hint2Formula: `$\\angle B = \\angle C = \\frac{180^\\circ - \\angle A}{2}$; Exterior angle $= 180^\\circ - \\angle C$.`,
            hint3Step: `$\\angle B = ${B}^\\circ$, so $\\angle ACD = \\angle A + \\angle B = ${A} + ${B}$.`,
          },
          solution: {
            steps: [
              { step: `Since $AB = AC$, $\\angle B = \\angle C = \\frac{180^\\circ - ${A}^\\circ}{2} = ${B}^\\circ$.`, markTag: '[1.5m]' },
              { step: `Exterior $\\angle ACD = \\angle A + \\angle B = ${A}^\\circ + ${B}^\\circ = ${ext}^\\circ$.`, markTag: '[1.5m]' },
            ],
            finalAnswer: `${ext}°`,
          },
          isGenerated: true,
        };
      }
      if (k === 2) {
        const triple = rng.choice([
          { a: 5, b: 12, c: 13 },
          { a: 6, b: 8, c: 10 },
          { a: 8, b: 15, c: 17 },
        ]);
        const perim = triple.a + triple.b + triple.c;
        return {
          id: `exam_gen_ch09_${rng.int(10000, 99999)}`,
          chapterId: 9,
          unitId: 4,
          title: 'RHS Congruency Perimeter Deduction',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `Two right-angled triangles $\\triangle ABC$ ($\\angle B = 90^\\circ$) and $\\triangle DEF$ ($\\angle E = 90^\\circ$) have equal hypotenuses $AC = DF = ${triple.c}$ cm and side $AB = DE = ${triple.a}$ cm. Find the **perimeter of $\\triangle DEF$** (in cm).`,
          expectedAnswer: `${perim}`,
          hintLadder: {
            hint1Concept: 'By RHS congruency, $\\triangle ABC \\cong \\triangle DEF$. Use Pythagoras to find $EF$.',
            hint2Formula: `$EF = \\sqrt{DF^2 - DE^2} = \\sqrt{${triple.c}^2 - ${triple.a}^2}$.`,
            hint3Step: `$EF = ${triple.b}$ cm, so perimeter $= ${triple.a} + ${triple.b} + ${triple.c}$.`,
          },
          solution: {
            steps: [
              { step: `$EF = \\sqrt{${triple.c}^2 - ${triple.a}^2} = ${triple.b}$ cm.`, markTag: '[1.5m]' },
              { step: `Perimeter $= ${triple.a} + ${triple.b} + ${triple.c} = ${perim}$ cm.`, markTag: '[1.5m]' },
            ],
            finalAnswer: `${perim} cm`,
          },
          isGenerated: true,
        };
      }
      if (k === 3) {
        const B = rng.choice([48, 54, 62, 68]);
        const C = rng.choice([32, 38, 44]);
        const A = 180 - B - C;
        const halfA = A / 2;
        const angleADC = 180 - halfA - C;
        return {
          id: `exam_gen_ch09_${rng.int(10000, 99999)}`,
          chapterId: 9,
          unitId: 4,
          title: 'Angle Bisector Sub-Triangle Angle Chase',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `In $\\triangle ABC$, $\\angle B = ${B}^\\circ$ and $\\angle C = ${C}^\\circ$. The internal bisector of $\\angle A$ meets side $BC$ at $D$. Calculate $\\angle ADC$ (in degrees).`,
          expectedAnswer: `${angleADC}`,
          hintLadder: {
            hint1Concept: 'Find $\\angle A = 180^\\circ - (\\angle B + \\angle C)$, then halve it for $\\angle DAC$.',
            hint2Formula: `Notice also that $\\angle ADC = \\angle B + \\frac{1}{2}\\angle A$ (exterior angle of $\\triangle ABD$).`,
            hint3Step: `$\\angle A = ${A}^\\circ \\implies \\angle DAC = ${halfA}^\\circ$.`,
          },
          solution: {
            steps: [
              { step: `$\\angle A = 180^\\circ - (${B}^\\circ + ${C}^\\circ) = ${A}^\\circ$. Since $AD$ bisects $\\angle A$, $\\angle DAC = ${halfA}^\\circ$.`, markTag: '[2m]' },
              { step: `In $\\triangle ADC$: $\\angle ADC = 180^\\circ - ${halfA}^\\circ - ${C}^\\circ = ${angleADC}^\\circ$.`, markTag: '[2m]' },
            ],
            finalAnswer: `${angleADC}°`,
          },
          isGenerated: true,
        };
      }
      const x = rng.int(15, 35);
      const ang1 = 2 * x + 10;
      return {
        id: `exam_gen_ch09_${rng.int(10000, 99999)}`,
        chapterId: 9,
        unitId: 4,
        title: 'SAS Congruency Angle Solver',
        type: 'numerical',
        difficulty: 'Standard',
        marks: 3,
        prompt: `In quadrilaterals divided by diagonal $AC$, $\\triangle ABC \\cong \\triangle ADC$ by SAS congruency. If $\\angle BCA = (2x + 10)^\\circ$ and $\\angle DCA = ${ang1}^\\circ$, find the value of $x$.`,
        expectedAnswer: `${x}`,
        hintLadder: {
          hint1Concept: 'Use CPCTC: congruent triangles have equal corresponding angles.',
          hint2Formula: `$\\angle BCA = \\angle DCA$.`,
          hint3Step: `$2x + 10 = ${ang1}$.`,
        },
        solution: {
          steps: [
            { step: `By CPCTC, $2x + 10 = ${ang1} \\implies 2x = ${ang1 - 10} \\implies x = ${x}$.`, markTag: '[3m]' },
          ],
          finalAnswer: `${x}`,
        },
        isGenerated: true,
      };
    }

    case 10: {
      const k = pick(5);
      if (k === 0) {
        const validA = rng.choice([36, 40, 44, 52]);
        const validBase = (180 - validA) / 2;
        const diff = validBase - 60;
        return {
          id: `exam_gen_ch10_${rng.int(10000, 99999)}`,
          chapterId: 10,
          unitId: 4,
          title: 'Equilateral Triangle Inside Isosceles Triangle',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `In an isosceles triangle $ABC$ ($AB = AC$) with $\\angle A = ${validA}^\\circ$, an equilateral triangle $DBC$ is drawn inside $\\triangle ABC$ on base $BC$. Calculate $\\angle ABD$ (in degrees).`,
          expectedAnswer: `${diff}`,
          hintLadder: {
            hint1Concept: 'Find $\\angle ABC$ in isosceles $\\triangle ABC$ and subtract $\\angle DBC = 60^\\circ$ of the equilateral triangle.',
            hint2Formula: `$\\angle ABC = \\frac{180^\\circ - ${validA}^\\circ}{2} = ${validBase}^\\circ$.`,
            hint3Step: `$\\angle ABD = \\angle ABC - \\angle DBC = ${validBase}^\\circ - 60^\\circ$.`,
          },
          solution: {
            steps: [
              { step: `In $\\triangle ABC$, $\\angle ABC = \\frac{180^\\circ - ${validA}^\\circ}{2} = ${validBase}^\\circ$.`, markTag: '[2m]' },
              { step: `In equilateral $\\triangle DBC$, $\\angle DBC = 60^\\circ$. Thus $\\angle ABD = ${validBase}^\\circ - 60^\\circ = ${diff}^\\circ$.`, markTag: '[2m]' },
            ],
            finalAnswer: `${diff}°`,
          },
          isGenerated: true,
        };
      }
      if (k === 1) {
        const a = rng.choice([5, 7, 9, 11]);
        const b = a + rng.choice([3, 4, 6]);
        // a + b > c and c > b - a => b - a < c < a + b => number of integers = (a + b - 1) - (b - a) = 2a - 1
        const count = 2 * a - 1;
        return {
          id: `exam_gen_ch10_${rng.int(10000, 99999)}`,
          chapterId: 10,
          unitId: 4,
          title: 'Counting Integer Triangles via Triangle Inequality',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `Two sides of a triangle have lengths $${a}$ cm and $${b}$ cm.\nHow many **integer values** (in cm) are possible for the length of the third side?`,
          expectedAnswer: `${count}`,
          hintLadder: {
            hint1Concept: 'Third side must be greater than the difference of the two sides and strictly less than their sum.',
            hint2Formula: `$${b - a} < c < ${a + b}$.`,
            hint3Step: `Count integers from $${b - a + 1}$ to $${a + b - 1}$ inclusive.`,
          },
          solution: {
            steps: [
              { step: `By triangle inequality: $|${b} - ${a}| < c < ${a} + ${b} \\implies ${b - a} < c < ${a + b}$.`, markTag: '[2m]' },
              { step: `Number of integers $= (${a + b - 1}) - (${b - a + 1}) + 1 = ${count}$.`, markTag: '[2m]' },
            ],
            finalAnswer: `${count}`,
          },
          isGenerated: true,
        };
      }
      if (k === 2) {
        const pair = rng.choice([
          { p: 8, q: 5 }, // 8 + 5 + 5 = 18 => A = 80
          { p: 4, q: 7 }, // 4 + 7 + 7 = 18 => A = 40
          { p: 2, q: 5 }, // 2 + 5 + 5 = 12 => A = 30
        ]);
        const totalRatio = pair.p + 2 * pair.q;
        const angA = (pair.p / totalRatio) * 180;
        return {
          id: `exam_gen_ch10_${rng.int(10000, 99999)}`,
          chapterId: 10,
          unitId: 4,
          title: 'Isosceles Triangle Angle Ratio Solver',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `In an isosceles $\\triangle ABC$, $AB = AC$ and $\\angle A : \\angle B = ${pair.p} : ${pair.q}$. Calculate $\\angle A$ (in degrees).`,
          expectedAnswer: `${angA}`,
          hintLadder: {
            hint1Concept: `Since $AB = AC$, $\\angle B = \\angle C$. Thus ratio of all three angles is $\\angle A : \\angle B : \\angle C = ${pair.p} : ${pair.q} : ${pair.q}$.`,
            hint2Formula: `$(${pair.p} + ${pair.q} + ${pair.q})x = 180^\\circ$.`,
            hint3Step: `$${totalRatio}x = 180^\\circ \\implies x = ${180 / totalRatio}^\\circ$, so $\\angle A = ${pair.p}x$.`,
          },
          solution: {
            steps: [
              { step: `$\\angle B = \\angle C$. Let $\\angle A = ${pair.p}x, \\angle B = \\angle C = ${pair.q}x$.`, markTag: '[1m]' },
              { step: `$${totalRatio}x = 180^\\circ \\implies x = ${180 / totalRatio}^\\circ \\implies \\angle A = ${angA}^\\circ$.`, markTag: '[2m]' },
            ],
            finalAnswer: `${angA}°`,
          },
          isGenerated: true,
        };
      }
      if (k === 3) {
        const B = rng.choice([32, 36, 40, 44]);
        // In triangle ABC, D on BC with AD = BD => angle BAD = B => exterior angle ADC = 2B!
        return {
          id: `exam_gen_ch10_${rng.int(10000, 99999)}`,
          chapterId: 10,
          unitId: 4,
          title: 'Isosceles Exterior Angle Theorem Deduction',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `In $\\triangle ABC$, $D$ is a point on side $BC$ such that $AD = BD$. If $\\angle B = ${B}^\\circ$, find the measure of $\\angle ADC$ (in degrees).`,
          expectedAnswer: `${2 * B}`,
          hintLadder: {
            hint1Concept: 'In $\\triangle ABD$, since $AD = BD$, angles opposite them are equal.',
            hint2Formula: `$\\angle BAD = \\angle B = ${B}^\\circ$, and exterior $\\angle ADC = \\angle B + \\angle BAD$.`,
            hint3Step: `$\\angle ADC = ${B}^\\circ + ${B}^\\circ = ${2 * B}^\\circ$.`,
          },
          solution: {
            steps: [
              { step: `Since $AD = BD$, $\\angle BAD = \\angle B = ${B}^\\circ$.`, markTag: '[1.5m]' },
              { step: `Exterior angle $\\angle ADC = \\angle B + \\angle BAD = ${2 * B}^\\circ$.`, markTag: '[1.5m]' },
            ],
            finalAnswer: `${2 * B}°`,
          },
          isGenerated: true,
        };
      }
      const b1 = rng.choice([45, 52, 65]);
      const b2 = rng.choice([35, 48, 55]);
      const third = 180 - b1 - b2;
      return {
        id: `exam_gen_ch10_${rng.int(10000, 99999)}`,
        chapterId: 10,
        unitId: 4,
        title: 'Base & Vertex Angle Inequality Identification',
        type: 'numerical',
        difficulty: 'Standard',
        marks: 3,
        prompt: `In $\\triangle ABC$, $\\angle A = ${b1}^\\circ$ and $\\angle B = ${b2}^\\circ$. Find the largest angle (in degrees) opposite the longest side of $\\triangle ABC$.`,
        expectedAnswer: `${Math.max(b1, b2, third)}`,
        hintLadder: {
          hint1Concept: 'In a triangle, the side opposite the greatest angle is the longest.',
          hint2Formula: `Calculate $\\angle C = 180^\\circ - (${b1}^\\circ + ${b2}^\\circ) = ${third}^\\circ$.`,
          hint3Step: `Take the maximum of ${b1}°, ${b2}°, and ${third}°.`,
        },
        solution: {
          steps: [
            { step: `$\\angle C = 180^\\circ - (${b1}^\\circ + ${b2}^\\circ) = ${third}^\\circ$.`, markTag: '[1.5m]' },
            { step: `Comparing ${b1}°, ${b2}°, ${third}°, the largest angle opposite the longest side is ${Math.max(b1, b2, third)}°.`, markTag: '[1.5m]' },
          ],
          finalAnswer: `${Math.max(b1, b2, third)}°`,
        },
        isGenerated: true,
      };
    }

    case 11: {
      const k = pick(5);
      if (k === 0) {
        const d1 = rng.choice([14, 16, 18, 20, 24]);
        const d2 = rng.choice([10, 12, 14, 16]);
        const perim = d1 + d2;
        return {
          id: `exam_gen_ch11_${rng.int(10000, 99999)}`,
          chapterId: 11,
          unitId: 4,
          title: 'Varignon Parallelogram Perimeter via Mid-Point Theorem',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `$P, Q, R, S$ are the mid-points of the four sides $AB, BC, CD, DA$ of a quadrilateral $ABCD$. If the diagonals are $AC = ${d1}$ cm and $BD = ${d2}$ cm, calculate the **perimeter of quadrilateral $PQRS$** (in cm).`,
          expectedAnswer: `${perim}`,
          hintLadder: {
            hint1Concept: 'Apply the Mid-Point Theorem to $\\triangle ABC, \\triangle ADC, \\triangle ABD$, and $\\triangle CBD$.',
            hint2Formula: `$PQ = SR = \\frac{1}{2}AC = ${d1 / 2}$ cm, and $QR = PS = \\frac{1}{2}BD = ${d2 / 2}$ cm.`,
            hint3Step: `Perimeter $= 2(${d1 / 2} + ${d2 / 2}) = ${d1} + ${d2}$.`,
          },
          solution: {
            steps: [
              { step: `By Mid-Point Theorem, $PQ = SR = \\frac{1}{2}AC = ${d1 / 2}$ cm and $QR = PS = \\frac{1}{2}BD = ${d2 / 2}$ cm.`, markTag: '[2m]' },
              { step: `Perimeter of $PQRS = 2(${d1 / 2} + ${d2 / 2}) = ${perim}$ cm.`, markTag: '[2m]' },
            ],
            finalAnswer: `${perim} cm`,
          },
          isGenerated: true,
        };
      }
      if (k === 1) {
        const a = rng.choice([12, 16, 20, 24]);
        const b = rng.choice([6, 8, 10]);
        const midSides = (a + b) / 2;
        const midDiags = Math.abs(a - b) / 2;
        return {
          id: `exam_gen_ch11_${rng.int(10000, 99999)}`,
          chapterId: 11,
          unitId: 4,
          title: 'Trapezium Mid-Point Segment & Diagonal Segment',
          type: 'multi_part',
          difficulty: 'Exam',
          marks: 4,
          prompt: `In trapezium $ABCD$ with $AB \\parallel DC$, $AB = ${a}$ cm and $DC = ${b}$ cm.\nFind:\n**(i)** the length of the segment joining the mid-points of the non-parallel sides $AD$ and $BC$,\n**(ii)** the length of the segment joining the mid-points of its diagonals $AC$ and $BD$.`,
          subParts: [
            { id: 'i', partLabel: '(i)', prompt: 'Mid-point of non-parallel sides (cm)', expectedAnswer: `${midSides}`, marks: 2 },
            { id: 'ii', partLabel: '(ii)', prompt: 'Mid-point of diagonals (cm)', expectedAnswer: `${midDiags}`, marks: 2 },
          ],
          hintLadder: {
            hint1Concept: 'Both segments are parallel to the parallel bases of the trapezium.',
            hint2Formula: `(i) $\\frac{AB + DC}{2}$ and (ii) $\\frac{|AB - DC|}{2}$.`,
            hint3Step: `(i) $\\frac{${a} + ${b}}{2} = ${midSides}$; (ii) $\\frac{${a} - ${b}}{2} = ${midDiags}$.`,
          },
          solution: {
            steps: [
              { step: `Segment joining mid-points of non-parallel sides $= \\frac{${a} + ${b}}{2} = ${midSides}$ cm.`, markTag: '[2m]' },
              { step: `Segment joining mid-points of diagonals $= \\frac{${a} - ${b}}{2} = ${midDiags}$ cm.`, markTag: '[2m]' },
            ],
            finalAnswer: `(i) ${midSides} cm, (ii) ${midDiags} cm`,
          },
          isGenerated: true,
        };
      }
      if (k === 2) {
        const seg = rng.choice([4.5, 5.5, 6.5, 7.5, 9]);
        const ac = 3 * seg;
        return {
          id: `exam_gen_ch11_${rng.int(10000, 99999)}`,
          chapterId: 11,
          unitId: 4,
          title: 'Equal Intercept Theorem Across Parallel Lines',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `Four parallel lines $l, m, n, p$ cut equal intercepts on a transversal $t_1$. If another transversal $t_2$ intersects them at $A, B, C, D$ such that $AB = ${seg}$ cm, calculate the total length **$AD$** (in cm).`,
          expectedAnswer: `${ac}`,
          hintLadder: {
            hint1Concept: 'Apply the Equal Intercept Theorem.',
            hint2Formula: 'If parallel lines make equal intercepts on one transversal, they make equal intercepts on every transversal: $AB = BC = CD$.',
            hint3Step: `$AD = AB + BC + CD = 3 \\times ${seg}$.`,
          },
          solution: {
            steps: [
              { step: `By Equal Intercept Theorem, $AB = BC = CD = ${seg}$ cm.`, markTag: '[1.5m]' },
              { step: `$AD = 3 \\times ${seg} = ${ac}$ cm.`, markTag: '[1.5m]' },
            ],
            finalAnswer: `${ac} cm`,
          },
          isGenerated: true,
        };
      }
      if (k === 3) {
        const p = rng.choice([24, 30, 36, 42, 48]);
        const medP = p / 2;
        return {
          id: `exam_gen_ch11_${rng.int(10000, 99999)}`,
          chapterId: 11,
          unitId: 4,
          title: 'Perimeter of Medial Triangle via Mid-Point Theorem',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `The perimeter of $\\triangle ABC$ is ${p} cm. If $D, E, F$ are the mid-points of sides $BC, CA, AB$ respectively, find the **perimeter of $\\triangle DEF$** (in cm).`,
          expectedAnswer: `${medP}`,
          hintLadder: {
            hint1Concept: 'Each side of $\\triangle DEF$ is half the opposite side of $\\triangle ABC$.',
            hint2Formula: '$DE = \\frac{1}{2}AB$, $EF = \\frac{1}{2}BC$, $FD = \\frac{1}{2}CA$.',
            hint3Step: `$\\text{Perimeter}(\\triangle DEF) = \\frac{1}{2}\\text{Perimeter}(\\triangle ABC) = \\frac{${p}}{2}$.`,
          },
          solution: {
            steps: [
              { step: `By Mid-Point Theorem, $DE + EF + FD = \\frac{1}{2}(AB + BC + CA)$.`, markTag: '[1.5m]' },
              { step: `$\\text{Perimeter}(\\triangle DEF) = \\frac{1}{2} \\times ${p} = ${medP}$ cm.`, markTag: '[1.5m]' },
            ],
            finalAnswer: `${medP} cm`,
          },
          isGenerated: true,
        };
      }
      const x = rng.choice([3, 4, 5]);
      // DE = 2x + 1, BC = 5x - 3 => 2(2x+1) = 5x - 3 => 4x + 2 = 5x - 3 => x = 5! Let generalize cleanly: DE = x+k => BC = 3x - 2 => 2x+2k = 3x-2 => x = 2k+2
      const valX = 2 * x + 2;
      const deLen = valX + x;
      const bcLen = 2 * deLen;
      return {
        id: `exam_gen_ch11_${rng.int(10000, 99999)}`,
        chapterId: 11,
        unitId: 4,
        title: 'Algebraic Side Solving Using Mid-Point Theorem',
        type: 'numerical',
        difficulty: 'Exam',
        marks: 4,
        prompt: `In $\\triangle ABC$, $D$ and $E$ are the mid-points of sides $AB$ and $AC$ respectively. If $DE = x + ${x}$ cm and $BC = 3x - 2$ cm, calculate the actual length of **$BC$** (in cm).`,
        expectedAnswer: `${bcLen}`,
        hintLadder: {
          hint1Concept: 'Use $BC = 2 \\times DE$ to solve for $x$ first.',
          hint2Formula: `$2(x + ${x}) = 3x - 2$.`,
          hint3Step: `Solving gives $x = ${valX}$, then substitute into $3x - 2$.`,
        },
        solution: {
          steps: [
            { step: `By Mid-Point Theorem, $2(x + ${x}) = 3x - 2 \\implies x = ${valX}$.`, markTag: '[2m]' },
            { step: `$BC = 3(${valX}) - 2 = ${bcLen}$ cm.`, markTag: '[2m]' },
          ],
          finalAnswer: `${bcLen} cm`,
        },
        isGenerated: true,
      };
    }

    case 12: {
      const k = pick(5);
      if (k === 0) {
        const triple = rng.choice([
          { half1: 6, half2: 8, side: 10 },
          { half1: 5, half2: 12, side: 13 },
          { half1: 8, half2: 15, side: 17 },
          { half1: 9, half2: 12, side: 15 },
        ]);
        const d1 = 2 * triple.half1;
        const d2 = 2 * triple.half2;
        const perim = 4 * triple.side;
        return {
          id: `exam_gen_ch12_${rng.int(10000, 99999)}`,
          chapterId: 12,
          unitId: 4,
          title: 'Perimeter of Rhombus from Diagonals',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `The diagonals of a rhombus measure ${d1} cm and ${d2} cm. Calculate the **perimeter of the rhombus** (in cm).`,
          expectedAnswer: `${perim}`,
          hintLadder: {
            hint1Concept: 'Diagonals of a rhombus bisect each other at $90^\\circ$.',
            hint2Formula: `Half-diagonals are ${triple.half1} cm and ${triple.half2} cm; $\\text{side}^2 = ${triple.half1}^2 + ${triple.half2}^2$.`,
            hint3Step: `$\\text{side} = ${triple.side}$ cm, so perimeter $= 4 \\times ${triple.side}$.`,
          },
          solution: {
            steps: [
              { step: `Half-diagonals $= ${triple.half1}$ cm and $${triple.half2}$ cm (meet at $90^\\circ$).`, markTag: '[1m]' },
              { step: `Side $= \\sqrt{${triple.half1}^2 + ${triple.half2}^2} = ${triple.side}$ cm.`, markTag: '[2m]' },
              { step: `Perimeter $= 4 \\times ${triple.side} = ${perim}$ cm.`, markTag: '[1m]' },
            ],
            finalAnswer: `${perim} cm`,
          },
          isGenerated: true,
        };
      }
      if (k === 1) {
        const triple = rng.choice([
          { a: 6, b: 8, c: 10 },
          { a: 5, b: 12, c: 13 },
          { a: 9, b: 12, c: 15 },
        ]);
        const h1 = rng.choice([8, 10, 14]);
        const h2 = h1 + triple.a;
        const dist = triple.b;
        return {
          id: `exam_gen_ch12_${rng.int(10000, 99999)}`,
          chapterId: 12,
          unitId: 4,
          title: 'Distance Between Tops of Two Vertical Poles',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `Two vertical poles of heights ${h1} m and ${h2} m stand on flat ground at a distance of ${dist} m apart. Find the **distance between their tops** (in m).`,
          expectedAnswer: `${triple.c}`,
          hintLadder: {
            hint1Concept: 'Draw a horizontal line from the top of the shorter pole to the taller pole to form a right triangle.',
            hint2Formula: `Vertical difference $= ${h2} - ${h1} = ${triple.a}$ m; horizontal base $= ${dist}$ m.`,
            hint3Step: `$d = \\sqrt{${triple.a}^2 + ${dist}^2}$.`,
          },
          solution: {
            steps: [
              { step: `Difference in heights $= ${h2} - ${h1} = ${triple.a}$ m.`, markTag: '[1m]' },
              { step: `Distance between tops $= \\sqrt{${triple.a}^2 + ${dist}^2} = ${triple.c}$ m.`, markTag: '[2m]' },
            ],
            finalAnswer: `${triple.c} m`,
          },
          isGenerated: true,
        };
      }
      if (k === 2) {
        // Shifted ladder across street (e.g. L = 13, h1 = 5 -> b1 = 12, h2 = 12 -> b2 = 5 => width = 17! Or L = 25, h1 = 7 -> 24, h2 = 15 -> 20 => 44!)
        const cfg = rng.choice([
          { L: 13, h1: 5, b1: 12, h2: 12, b2: 5 },
          { L: 17, h1: 8, b1: 15, h2: 15, b2: 8 },
          { L: 25, h1: 7, b1: 24, h2: 15, b2: 20 },
        ]);
        const width = cfg.b1 + cfg.b2;
        return {
          id: `exam_gen_ch12_${rng.int(10000, 99999)}`,
          chapterId: 12,
          unitId: 4,
          title: 'Width of Street from Shifted Ladder Problem',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `A ${cfg.L} m long ladder reaches a window ${cfg.h1} m above the ground on one side of a street. Keeping its foot at the same point, the ladder is turned to reach a window ${cfg.h2} m high on the opposite side.\nFind the **width of the street** (in m).`,
          expectedAnswer: `${width}`,
          hintLadder: {
            hint1Concept: 'Apply Pythagoras theorem twice — once for each side of the street.',
            hint2Formula: `$b_1 = \\sqrt{${cfg.L}^2 - ${cfg.h1}^2}$ and $b_2 = \\sqrt{${cfg.L}^2 - ${cfg.h2}^2}$.`,
            hint3Step: `Total width $= b_1 + b_2 = ${cfg.b1} + ${cfg.b2}$.`,
          },
          solution: {
            steps: [
              { step: `Side 1 base $= \\sqrt{${cfg.L}^2 - ${cfg.h1}^2} = ${cfg.b1}$ m.`, markTag: '[1.5m]' },
              { step: `Side 2 base $= \\sqrt{${cfg.L}^2 - ${cfg.h2}^2} = ${cfg.b2}$ m.`, markTag: '[1.5m]' },
              { step: `Width of street $= ${cfg.b1} + ${cfg.b2} = ${width}$ m.`, markTag: '[1m]' },
            ],
            finalAnswer: `${width} m`,
          },
          isGenerated: true,
        };
      }
      if (k === 3) {
        const l = rng.choice([12, 15, 24]);
        const b = l === 12 ? 5 : l === 15 ? 8 : 7;
        const d = l === 12 ? 13 : l === 15 ? 17 : 25;
        return {
          id: `exam_gen_ch12_${rng.int(10000, 99999)}`,
          chapterId: 12,
          unitId: 4,
          title: 'Diagonal and Area of Rectangle via Pythagoras',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `The length of a rectangle is ${l} cm and its diagonal is ${d} cm. Calculate the **area of the rectangle** (in $\\text{cm}^2$).`,
          expectedAnswer: `${l * b}`,
          hintLadder: {
            hint1Concept: 'Use Pythagoras on length and diagonal to obtain breadth first.',
            hint2Formula: `$b = \\sqrt{d^2 - l^2} = \\sqrt{${d}^2 - ${l}^2}$.`,
            hint3Step: `$b = ${b}$ cm, then $\\text{Area} = ${l} \\times ${b}$.`,
          },
          solution: {
            steps: [
              { step: `Breadth $= \\sqrt{${d}^2 - ${l}^2} = ${b}$ cm.`, markTag: '[2m]' },
              { step: `Area $= ${l} \\times ${b} = ${l * b}\\text{ cm}^2$.`, markTag: '[1m]' },
            ],
            finalAnswer: `${l * b} cm²`,
          },
          isGenerated: true,
        };
      }
      const x = rng.choice([5, 7, 9]);
      // Right triangle with sides x, x+2? No, use 3-4-5 multiple: 3m, 4m, 5m => area = 6 m^2
      const scale = rng.choice([2, 3, 4, 5]);
      const sideA = 3 * scale, sideB = 4 * scale, hyp = 5 * scale;
      return {
        id: `exam_gen_ch12_${rng.int(10000, 99999)}`,
        chapterId: 12,
        unitId: 4,
        title: 'Right-Angled Trapezium Slant Side Perimeter',
        type: 'numerical',
        difficulty: 'Exam',
        marks: 4,
        prompt: `In a right-angled trapezium $ABCD$ ($\\angle A = \\angle D = 90^\\circ$), $AB = ${sideB + x}$ cm, $DC = ${x}$ cm, and height $AD = ${sideA}$ cm. Find the **total perimeter of trapezium $ABCD$** (in cm).`,
        expectedAnswer: `${sideB + x + x + sideA + hyp}`,
        hintLadder: {
          hint1Concept: `Drop perpendicular $CE \\perp AB$. Then $AE = DC$ and $EB = AB - DC = ${sideB}$ cm.`,
          hint2Formula: `Apply Pythagoras in $\\triangle CEB$: $BC = \\sqrt{${sideA}^2 + ${sideB}^2} = ${hyp}$ cm.`,
          hint3Step: `Add $AB + BC + CD + DA$.`,
        },
        solution: {
          steps: [
            { step: `$EB = ${sideB + x} - ${x} = ${sideB}$ cm; $CE = ${sideA}$ cm.`, markTag: '[1.5m]' },
            { step: `$BC = \\sqrt{${sideA}^2 + ${sideB}^2} = ${hyp}$ cm. Perimeter $= ${sideB + x + x + sideA + hyp}$ cm.`, markTag: '[2.5m]' },
          ],
          finalAnswer: `${sideB + x + x + sideA + hyp} cm`,
        },
        isGenerated: true,
      };
    }

    case 13: {
      const k = pick(5);
      if (k === 0) {
        const n = rng.choice([6, 8, 9, 10, 12]);
        const ext = 360 / n;
        const intr = 180 - ext;
        const diff = intr - ext;
        return {
          id: `exam_gen_ch13_${rng.int(10000, 99999)}`,
          chapterId: 13,
          unitId: 4,
          title: 'Finding Sides from Difference Between Interior and Exterior Angles',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `In a regular polygon, each interior angle exceeds its exterior angle by $${diff}^\\circ$.\nFind the **number of sides** of the polygon.`,
          expectedAnswer: `${n}`,
          hintLadder: {
            hint1Concept: 'Interior angle + Exterior angle = $180^\\circ$. Let exterior angle $= e$.',
            hint2Formula: `$(e + ${diff}) + e = 180^\\circ$, and $n = \\frac{360^\\circ}{e}$.`,
            hint3Step: `$2e = ${180 - diff} \\implies e = ${ext}^\\circ$. Now divide $360$ by ${ext}.`,
          },
          solution: {
            steps: [
              { step: `Let exterior angle $= e$. Then $(e + ${diff}) + e = 180^\\circ \\implies e = ${ext}^\\circ$.`, markTag: '[2m]' },
              { step: `Number of sides $n = \\frac{360^\\circ}{${ext}^\\circ} = ${n}$.`, markTag: '[2m]' },
            ],
            finalAnswer: `${n} sides`,
          },
          isGenerated: true,
        };
      }
      if (k === 1) {
        const n = rng.choice([5, 6, 8, 9, 10, 12]);
        const diags = (n * (n - 3)) / 2;
        return {
          id: `exam_gen_ch13_${rng.int(10000, 99999)}`,
          chapterId: 13,
          unitId: 4,
          title: 'Finding Number of Sides from Total Polygon Diagonals',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `A convex polygon has exactly **${diags} diagonals**.\nFind the **number of sides** of the polygon.`,
          expectedAnswer: `${n}`,
          hintLadder: {
            hint1Concept: 'Use the formula for total diagonals in an $n$-sided polygon.',
            hint2Formula: `$\\frac{n(n - 3)}{2} = ${diags}$.`,
            hint3Step: `$n(n - 3) = ${2 * diags}$. Solve for positive integer $n$.`,
          },
          solution: {
            steps: [
              { step: `$\\frac{n(n-3)}{2} = ${diags} \\implies n^2 - 3n - ${2 * diags} = 0$.`, markTag: '[2m]' },
              { step: `Factorising: $(n - ${n})(n + ${n - 3}) = 0 \\implies n = ${n}$.`, markTag: '[2m]' },
            ],
            finalAnswer: `${n}`,
          },
          isGenerated: true,
        };
      }
      if (k === 2) {
        // Pentagon angles x, x+20, x+40, x+60, x+80 -> 5x + 200 = 540 => 5x = 340 => x = 68!
        const step = rng.choice([10, 15, 20]);
        const x = (540 - 10 * step) / 5;
        return {
          id: `exam_gen_ch13_${rng.int(10000, 99999)}`,
          chapterId: 13,
          unitId: 4,
          title: 'Pentagon Interior Angle Progression Solver',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `The five interior angles of a pentagon are $x^\\circ, (x + ${step})^\\circ, (x + ${2 * step})^\\circ, (x + ${3 * step})^\\circ$, and $(x + ${4 * step})^\\circ$.\nFind the **largest angle** of the pentagon (in degrees).`,
          expectedAnswer: `${x + 4 * step}`,
          hintLadder: {
            hint1Concept: 'The sum of interior angles of a pentagon ($n = 5$) is $(2n - 4) \\times 90^\\circ = 540^\\circ$.',
            hint2Formula: `$5x + ${10 * step} = 540$.`,
            hint3Step: `$x = ${x}^\\circ$; largest angle is $x + ${4 * step}^\\circ$.`,
          },
          solution: {
            steps: [
              { step: `Sum $= (2(5)-4)\\times 90^\\circ = 540^\\circ$. $5x + ${10 * step} = 540 \\implies x = ${x}^\\circ$.`, markTag: '[2m]' },
              { step: `Largest angle $= ${x} + ${4 * step} = ${x + 4 * step}^\\circ$.`, markTag: '[1m]' },
            ],
            finalAnswer: `${x + 4 * step}°`,
          },
          isGenerated: true,
        };
      }
      if (k === 3) {
        const theta = rng.choice([28, 32, 36, 40]);
        const ang = 90 - theta;
        return {
          id: `exam_gen_ch13_${rng.int(10000, 99999)}`,
          chapterId: 13,
          unitId: 4,
          title: 'Rectangle Diagonals Intersection Angle Problem',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `Diagonals $AC$ and $BD$ of rectangle $ABCD$ intersect at $O$. If $\\angle OAB = ${theta}^\\circ$, find the measure of $\\angle OBC$ (in degrees).`,
          expectedAnswer: `${ang}`,
          hintLadder: {
            hint1Concept: 'Each corner angle of a rectangle is $90^\\circ$ and diagonals are equal and bisect each other.',
            hint2Formula: '$OA = OB \\implies \\angle OBA = \\angle OAB$, and $\\angle ABC = 90^\\circ$.',
            hint3Step: `$\\angle OBC = 90^\\circ - ${theta}^\\circ = ${ang}^\\circ$.`,
          },
          solution: {
            steps: [
              { step: `Since $OA = OB$, $\\angle OBA = ${theta}^\\circ$.`, markTag: '[1.5m]' },
              { step: `$\\angle OBC = 90^\\circ - ${theta}^\\circ = ${ang}^\\circ$.`, markTag: '[1.5m]' },
            ],
            finalAnswer: `${ang}°`,
          },
          isGenerated: true,
        };
      }
      const x = rng.choice([25, 30, 35]);
      // Adjacent angles of parallelogram: (2x + 15) and (3x - 10) => 5x + 5 = 180 -> x = 35
      const a1 = 2 * x + 10;
      const a2 = 180 - a1;
      return {
        id: `exam_gen_ch13_${rng.int(10000, 99999)}`,
        chapterId: 13,
        unitId: 4,
        title: 'Algebraic Parallelogram Angles Calculation',
        type: 'numerical',
        difficulty: 'Standard',
        marks: 3,
        prompt: `In parallelogram $ABCD$, $\\angle A = ${a1}^\\circ$ and $\\angle B = (2x + ${a2 - 2 * x})^\\circ$. Find the value of **$x$**.`,
        expectedAnswer: `${x}`,
        hintLadder: {
          hint1Concept: 'Consecutive (adjacent) angles of a parallelogram are supplementary ($180^\\circ$).',
          hint2Formula: `$${a1} + (2x + ${a2 - 2 * x}) = 180$.`,
          hint3Step: `$2x + ${a1 + a2 - 2 * x} = 180 \\implies 2x = ${2 * x}$.`,
        },
        solution: {
          steps: [
            { step: `$\\angle A + \\angle B = 180^\\circ \\implies ${a1} + 2x + ${a2 - 2 * x} = 180$.`, markTag: '[1.5m]' },
            { step: `$2x = ${2 * x} \\implies x = ${x}$.`, markTag: '[1.5m]' },
          ],
          finalAnswer: `${x}`,
        },
        isGenerated: true,
      };
    }

    case 14: {
      const k = pick(4);
      if (k === 0) {
        const s = rng.choice([5, 10, 13]);
        const d1 = s === 5 ? 6 : s === 10 ? 12 : 10;
        const d2 = s === 5 ? 8 : s === 10 ? 16 : 24;
        return {
          id: `exam_gen_ch14_${rng.int(10000, 99999)}`,
          chapterId: 14,
          unitId: 4,
          title: 'Rhombus Construction Verification (Second Diagonal)',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 3,
          prompt: `To construct a rhombus $ABCD$ of side ${s} cm and one diagonal $AC = ${d1}$ cm, the diagonals bisect at $90^\\circ$. What will be the exact measured length of the **other diagonal $BD$** (in cm)?`,
          expectedAnswer: `${d2}`,
          hintLadder: {
            hint1Concept: 'Half-diagonals and one side of a rhombus form a right-angled triangle.',
            hint2Formula: `$(d_1/2)^2 + (d_2/2)^2 = \\text{side}^2$.`,
            hint3Step: `$d_2/2 = \\sqrt{${s}^2 - ${d1 / 2}^2} = ${d2 / 2}$ cm.`,
          },
          solution: {
            steps: [
              { step: `Half-diagonal $OB = \\sqrt{${s}^2 - ${d1 / 2}^2} = ${d2 / 2}$ cm.`, markTag: '[2m]' },
              { step: `Therefore, $BD = 2 \\times ${d2 / 2} = ${d2}$ cm.`, markTag: '[1m]' },
            ],
            finalAnswer: `${d2} cm`,
          },
          isGenerated: true,
        };
      }
      if (k === 1) {
        const poly = rng.choice([
          { n: 6, name: 'regular hexagon', ext: 60 },
          { n: 8, name: 'regular octagon', ext: 45 },
          { n: 12, name: 'regular dodecagon', ext: 30 },
        ]);
        const intr = 180 - poly.ext;
        return {
          id: `exam_gen_ch14_${rng.int(10000, 99999)}`,
          chapterId: 14,
          unitId: 4,
          title: 'Compass Construction Exterior Angle of Regular Polygon',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `When constructing a **${poly.name}** using ruler and compass, what **interior vertex angle** (in degrees) must be set off at each vertex?`,
          expectedAnswer: `${intr}`,
          hintLadder: {
            hint1Concept: 'Find the exterior angle $360^\\circ / n$ first, then subtract from $180^\\circ$.',
            hint2Formula: `$\\text{Exterior} = \\frac{360^\\circ}{${poly.n}} = ${poly.ext}^\\circ$.`,
            hint3Step: `$\\text{Interior} = 180^\\circ - ${poly.ext}^\\circ = ${intr}^\\circ$.`,
          },
          solution: {
            steps: [
              { step: `Exterior angle $= \\frac{360^\\circ}{${poly.n}} = ${poly.ext}^\\circ$.`, markTag: '[1.5m]' },
              { step: `Interior vertex angle $= 180^\\circ - ${poly.ext}^\\circ = ${intr}^\\circ$.`, markTag: '[1.5m]' },
            ],
            finalAnswer: `${intr}°`,
          },
          isGenerated: true,
        };
      }
      if (k === 2) {
        const ab = rng.choice([6, 7, 8]);
        const bc = rng.choice([5, 6]);
        // Construct triangle ABC with angle 60 -> diagonal AC in parallelogram -> wait: check maximum integer AC < ab+bc
        const maxDiag = ab + bc - 1;
        return {
          id: `exam_gen_ch14_${rng.int(10000, 99999)}`,
          chapterId: 14,
          unitId: 4,
          title: 'Triangle Feasibility Check for Parallelogram Construction',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `A student wants to construct a parallelogram $ABCD$ with sides $AB = ${ab}$ cm and $BC = ${bc}$ cm. What is the **largest integer length** (in cm) possible for diagonal $AC$?`,
          expectedAnswer: `${maxDiag}`,
          hintLadder: {
            hint1Concept: 'For $\\triangle ABC$ to be constructible, diagonal $AC$ must be strictly less than $AB + BC$.',
            hint2Formula: `$AC < ${ab} + ${bc} = ${ab + bc}$.`,
            hint3Step: `Largest integer strictly less than ${ab + bc} is ${maxDiag}.`,
          },
          solution: {
            steps: [
              { step: `By triangle inequality in $\\triangle ABC$, $AC < AB + BC = ${ab + bc}$.`, markTag: '[1.5m]' },
              { step: `Largest integer length $= ${maxDiag}$ cm.`, markTag: '[1.5m]' },
            ],
            finalAnswer: `${maxDiag} cm`,
          },
          isGenerated: true,
        };
      }
      const scale = rng.choice([1, 2, 3]);
      const a = 4 * scale, b = 3 * scale, hypExact = 5 * scale;
      const dc = 4 * scale;
      const ab = b * 2 + dc;
      const alt = a;
      return {
        id: `exam_gen_ch14_${rng.int(10000, 99999)}`,
        chapterId: 14,
        unitId: 4,
        title: 'Isosceles Trapezium Construction Altitude Check',
        type: 'numerical',
        difficulty: 'Exam',
        marks: 4,
        prompt: `An isosceles trapezium $ABCD$ ($AB \\parallel DC$) is constructed with parallel sides $AB = ${ab}$ cm, $DC = ${dc}$ cm, and each non-parallel side $AD = BC = ${hypExact}$ cm. Calculate its **perpendicular height** (in cm).`,
        expectedAnswer: `${alt}`,
        hintLadder: {
          hint1Concept: 'Drop perpendiculars from $D$ and $C$ onto $AB$.',
          hint2Formula: `Horizontal projection on each side $= \\frac{AB - DC}{2} = \\frac{${ab} - ${dc}}{2} = ${b}$ cm.`,
          hint3Step: `Use Pythagoras: $h = \\sqrt{${hypExact}^2 - ${b}^2}$.`,
        },
        solution: {
          steps: [
            { step: `Each end projection $= \\frac{${ab} - ${dc}}{2} = ${b}$ cm.`, markTag: '[2m]' },
            { step: `Height $= \\sqrt{${hypExact}^2 - ${b}^2} = ${alt}$ cm.`, markTag: '[2m]' },
          ],
          finalAnswer: `${alt} cm`,
        },
        isGenerated: true,
      };
    }

    case 15: {
      const k = pick(5);
      if (k === 0) {
        const tot = rng.choice([48, 60, 72, 84, 96]);
        const ans = tot / 6;
        return {
          id: `exam_gen_ch15_${rng.int(10000, 99999)}`,
          chapterId: 15,
          unitId: 4,
          title: 'Centroid Division of Triangle Area (One-Sixth Property)',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `In $\\triangle ABC$, $G$ is the centroid formed by medians $AD, BE, CF$. If the total area of $\\triangle ABC$ is ${tot} $\\text{cm}^2$, calculate the **area of $\\triangle GBD$** (in $\\text{cm}^2$).`,
          expectedAnswer: `${ans}`,
          hintLadder: {
            hint1Concept: 'Centroid $G$ divides the triangle into 3 equal triangles ($\\triangle GAB, \\triangle GBC, \\triangle GCA$), and median $GD$ bisects $\\triangle GBC$.',
            hint2Formula: `$\\text{Area}(\\triangle GBD) = \\frac{1}{6}\\text{Area}(\\triangle ABC)$.`,
            hint3Step: `Calculate $\\frac{${tot}}{6} = ${ans}$.`,
          },
          solution: {
            steps: [
              { step: `$\\text{Area}(\\triangle GBC) = \\frac{1}{3} \\times ${tot} = ${tot / 3}\\text{ cm}^2$.`, markTag: '[2m]' },
              { step: `Since $D$ is midpoint of $BC$, $\\text{Area}(\\triangle GBD) = \\frac{1}{2} \\times ${tot / 3} = ${ans}\\text{ cm}^2$.`, markTag: '[2m]' },
            ],
            finalAnswer: `${ans} cm²`,
          },
          isGenerated: true,
        };
      }
      if (k === 1) {
        const totP = rng.choice([64, 76, 88, 100]);
        const pAB = rng.int(14, Math.floor(totP / 2) - 4);
        const pCD = totP / 2 - pAB;
        return {
          id: `exam_gen_ch15_${rng.int(10000, 99999)}`,
          chapterId: 15,
          unitId: 4,
          title: 'Interior Point Inside Parallelogram Area Sum',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `$P$ is any interior point inside parallelogram $ABCD$ whose total area is ${totP} $\\text{cm}^2$. If $\\text{Area}(\\triangle PAB) = ${pAB}\\text{ cm}^2$, calculate the **area of $\\triangle PCD$** (in $\\text{cm}^2$).`,
          expectedAnswer: `${pCD}`,
          hintLadder: {
            hint1Concept: 'Draw a line through $P$ parallel to $AB$ splitting $ABCD$ into two sub-parallelograms.',
            hint2Formula: '$\\text{Area}(\\triangle PAB) + \\text{Area}(\\triangle PCD) = \\frac{1}{2} \\text{Area}(ABCD)$.',
            hint3Step: `${pAB} + \\text{Area}(\\triangle PCD) = ${totP / 2}.`,
          },
          solution: {
            steps: [
              { step: `$\\text{Area}(\\triangle PAB) + \\text{Area}(\\triangle PCD) = \\frac{1}{2}(${totP}) = ${totP / 2}\\text{ cm}^2$.`, markTag: '[2m]' },
              { step: `$\\text{Area}(\\triangle PCD) = ${totP / 2} - ${pAB} = ${pCD}\\text{ cm}^2$.`, markTag: '[2m]' },
            ],
            finalAnswer: `${pCD} cm²`,
          },
          isGenerated: true,
        };
      }
      if (k === 2) {
        const ab = rng.choice([12, 16, 20]);
        const h1 = rng.choice([6, 9]);
        const ad = rng.choice([8, 12]);
        const h2 = (ab * h1) / ad;
        return {
          id: `exam_gen_ch15_${rng.int(10000, 99999)}`,
          chapterId: 15,
          unitId: 4,
          title: 'Parallelogram Area Equating Different Bases and Altitudes',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `In parallelogram $ABCD$, side $AB = ${ab}$ cm, side $AD = ${ad}$ cm, and the altitude corresponding to base $AB$ is ${h1} cm. Find the **altitude corresponding to side $AD$** (in cm).`,
          expectedAnswer: `${h2}`,
          hintLadder: {
            hint1Concept: 'The area of a parallelogram is the same regardless of which side is chosen as the base.',
            hint2Formula: `$AB \\times h_1 = AD \\times h_2$.`,
            hint3Step: `$${ab} \\times ${h1} = ${ad} \\times h_2 \\implies h_2 = \\frac{${ab * h1}}{${ad}}$.`,
          },
          solution: {
            steps: [
              { step: `$\\text{Area}(ABCD) = ${ab} \\times ${h1} = ${ab * h1}\\text{ cm}^2$.`, markTag: '[1.5m]' },
              { step: `Altitude to $AD = \\frac{${ab * h1}}{${ad}} = ${h2}$ cm.`, markTag: '[1.5m]' },
            ],
            finalAnswer: `${h2} cm`,
          },
          isGenerated: true,
        };
      }
      if (k === 3) {
        const tot = rng.choice([40, 56, 68, 80, 96]);
        const qArea = tot / 4;
        return {
          id: `exam_gen_ch15_${rng.int(10000, 99999)}`,
          chapterId: 15,
          unitId: 4,
          title: 'Medial Triangle Area Theorem (1/4 Area Property)',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `In $\\triangle ABC$, $D, E, F$ are the mid-points of $BC, CA, AB$ respectively. If $\\text{Area}(\\triangle ABC) = ${tot}\\text{ cm}^2$, calculate the **area of $\\triangle DEF$** (in $\\text{cm}^2$).`,
          expectedAnswer: `${qArea}`,
          hintLadder: {
            hint1Concept: 'Joining the three mid-points partitions $\\triangle ABC$ into 4 congruent triangles.',
            hint2Formula: `$\\text{Area}(\\triangle DEF) = \\frac{1}{4} \\times \\text{Area}(\\triangle ABC)$.`,
            hint3Step: `Compute $\\frac{${tot}}{4} = ${qArea}$.`,
          },
          solution: {
            steps: [
              { step: `The 4 triangles formed by mid-points are congruent and equal in area.`, markTag: '[1.5m]' },
              { step: `$\\text{Area}(\\triangle DEF) = \\frac{${tot}}{4} = ${qArea}\\text{ cm}^2$.`, markTag: '[1.5m]' },
            ],
            finalAnswer: `${qArea} cm²`,
          },
          isGenerated: true,
        };
      }
      const aod = rng.choice([14, 22, 28, 35]);
      return {
        id: `exam_gen_ch15_${rng.int(10000, 99999)}`,
        chapterId: 15,
        unitId: 4,
        title: 'Trapezium Diagonals Equal Triangle Areas',
        type: 'numerical',
        difficulty: 'Standard',
        marks: 3,
        prompt: `In trapezium $PQRS$ ($PQ \\parallel SR$), diagonals $PR$ and $QS$ intersect at $O$. If $\\text{Area}(\\triangle POS) = ${aod}\\text{ cm}^2$ and $\\text{Area}(\\triangle QOR) = x\\text{ cm}^2$, find **$x$**.`,
        expectedAnswer: `${aod}`,
        hintLadder: {
          hint1Concept: 'Compare $\\triangle PSR$ and $\\triangle QSR$ standing on base $SR$ between parallels $PQ \\parallel SR$.',
          hint2Formula: `$\\text{Area}(\\triangle PSR) = \\text{Area}(\\triangle QSR) \\implies \\text{Area}(\\triangle POS) = \\text{Area}(\\triangle QOR)$.`,
          hint3Step: 'Subtract common region $\\triangle OSR$ from both.',
        },
        solution: {
          steps: [
            { step: `$\\text{Area}(\\triangle PSR) = \\text{Area}(\\triangle QSR)$ (same base $SR$ and parallels).`, markTag: '[1.5m]' },
            { step: `Subtracting $\\text{Area}(\\triangle OSR)$ gives $\\text{Area}(\\triangle QOR) = \\text{Area}(\\triangle POS) = ${aod}$.`, markTag: '[1.5m]' },
          ],
          finalAnswer: `${aod}`,
        },
        isGenerated: true,
      };
    }

    case 16:
    default: {
      const k = pick(5);
      if (k === 0) {
        // Same-side parallel chords: r = 13 -> c1=24 (d1=5), c2=10 (d2=12) => dist = 12 - 5 = 7!
        // or r = 17 -> c1=30 (d1=8), c2=16 (d2=15) => dist = 7!
        // or r = 25 -> c1=48 (d1=7), c2=14 (d2=24) => dist = 17!
        const cfg = rng.choice([
          { r: 13, c1: 24, d1: 5, c2: 10, d2: 12 },
          { r: 17, c1: 30, d1: 8, c2: 16, d2: 15 },
          { r: 25, c1: 48, d1: 7, c2: 14, d2: 24 },
          { r: 10, c1: 16, d1: 6, c2: 12, d2: 8 },
        ]);
        const dist = cfg.d2 - cfg.d1;
        return {
          id: `exam_gen_ch16_${rng.int(10000, 99999)}`,
          chapterId: 16,
          unitId: 4,
          title: 'Distance Between Two Parallel Chords on Same Side',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `In a circle of radius ${cfg.r} cm, two parallel chords of lengths ${cfg.c1} cm and ${cfg.c2} cm lie on the **same side of the centre**.\nCalculate the **distance between the two chords** (in cm).`,
          expectedAnswer: `${dist}`,
          hintLadder: {
            hint1Concept: 'Perpendicular from centre bisects each chord. Find the distance of each chord from the centre.',
            hint2Formula: `$d_1 = \\sqrt{${cfg.r}^2 - ${cfg.c1 / 2}^2} = ${cfg.d1}$, $d_2 = \\sqrt{${cfg.r}^2 - ${cfg.c2 / 2}^2} = ${cfg.d2}$.`,
            hint3Step: `Since they lie on the SAME side of the centre, distance $= d_2 - d_1$.`,
          },
          solution: {
            steps: [
              { step: `Distance of ${cfg.c1} cm chord $= \\sqrt{${cfg.r}^2 - ${cfg.c1 / 2}^2} = ${cfg.d1}$ cm.`, markTag: '[1.5m]' },
              { step: `Distance of ${cfg.c2} cm chord $= \\sqrt{${cfg.r}^2 - ${cfg.c2 / 2}^2} = ${cfg.d2}$ cm.`, markTag: '[1.5m]' },
              { step: `Same side distance $= ${cfg.d2} - ${cfg.d1} = ${dist}$ cm.`, markTag: '[1m]' },
            ],
            finalAnswer: `${dist} cm`,
          },
          isGenerated: true,
        };
      }
      if (k === 1) {
        const cfg = rng.choice([
          { R: 13, r: 5, chord: 24 }, // wait let inner touch or cut! If dist OM = 3, inner half = sqrt(5^2-3^2)=4 (8), outer half = sqrt(13^2-?): better 10 and 6 with dist 0 -> wait: R=5, r=3 chord touches inner -> 2*4 = 8! Or OM = 4, R=5->half=3? Wait R=13, r=5 -> tangent chord to inner circle has length 24!
          { R: 10, r: 6, chord: 16 },
          { R: 17, r: 8, chord: 30 },
          { R: 25, r: 7, chord: 48 },
        ]);
        return {
          id: `exam_gen_ch16_${rng.int(10000, 99999)}`,
          chapterId: 16,
          unitId: 4,
          title: 'Concentric Circles Tangent Chord Length',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `Two concentric circles have radii ${cfg.R} cm and ${cfg.r} cm. Find the **length of a chord of the larger circle** which just touches the smaller circle (in cm).`,
          expectedAnswer: `${cfg.chord}`,
          hintLadder: {
            hint1Concept: 'The perpendicular distance from the common centre to the touching chord equals the inner radius $r$.',
            hint2Formula: `Half-chord $= \\sqrt{R^2 - r^2} = \\sqrt{${cfg.R}^2 - ${cfg.r}^2}$.`,
            hint3Step: `Full chord length $= 2 \\times ${cfg.chord / 2}$.`,
          },
          solution: {
            steps: [
              { step: `Perpendicular from centre $OM = ${cfg.r}$ cm. By Pythagoras, half-chord $= \\sqrt{${cfg.R}^2 - ${cfg.r}^2} = ${cfg.chord / 2}$ cm.`, markTag: '[2.5m]' },
              { step: `Total chord length $= 2 \\times ${cfg.chord / 2} = ${cfg.chord}$ cm.`, markTag: '[1.5m]' },
            ],
            finalAnswer: `${cfg.chord} cm`,
          },
          isGenerated: true,
        };
      }
      if (k === 2) {
        const cfg = rng.choice([
          { r: 13, c1: 24, d1: 5, c2: 10, d2: 12 },
          { r: 10, c1: 16, d1: 6, c2: 12, d2: 8 },
          { r: 17, c1: 30, d1: 8, c2: 16, d2: 15 },
        ]);
        const sumD = cfg.d1 + cfg.d2;
        return {
          id: `exam_gen_ch16_${rng.int(10000, 99999)}`,
          chapterId: 16,
          unitId: 4,
          title: 'Parallel Chords on Opposite Sides of Centre',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `Two parallel chords of lengths ${cfg.c1} cm and ${cfg.c2} cm lie on **opposite sides of the centre** of a circle of radius ${cfg.r} cm.\nCalculate the **distance between the chords** (in cm).`,
          expectedAnswer: `${sumD}`,
          hintLadder: {
            hint1Concept: 'Find each chord’s perpendicular distance from the centre.',
            hint2Formula: `$d_1 = ${cfg.d1}$, $d_2 = ${cfg.d2}$.`,
            hint3Step: `Opposite sides: add distances $d_1 + d_2$.`,
          },
          solution: {
            steps: [
              { step: `$d_1 = \\sqrt{${cfg.r}^2 - ${cfg.c1 / 2}^2} = ${cfg.d1}$ cm; $d_2 = \\sqrt{${cfg.r}^2 - ${cfg.c2 / 2}^2} = ${cfg.d2}$ cm.`, markTag: '[3m]' },
              { step: `Opposite side distance $= ${cfg.d1} + ${cfg.d2} = ${sumD}$ cm.`, markTag: '[1m]' },
            ],
            finalAnswer: `${sumD} cm`,
          },
          isGenerated: true,
        };
      }
      if (k === 3) {
        const ang1 = rng.choice([54, 66, 72, 84]);
        const ratio = rng.choice([2, 3]);
        const ang2 = ratio * ang1 <= 240 ? ratio * ang1 : ang1 / 2;
        const arc2Ratio = ang2 === ratio * ang1 ? ratio : '1/2';
        return {
          id: `exam_gen_ch16_${rng.int(10000, 99999)}`,
          chapterId: 16,
          unitId: 4,
          title: 'Arc Length Ratio and Central Angle Proportion',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `In a circle, arc $AB$ subtends an angle of $${ang1}^\\circ$ at the centre. If arc $CD$ has length $${arc2Ratio}$ times arc $AB$, calculate the angle subtended by arc $CD$ at the centre (in degrees).`,
          expectedAnswer: `${ang2}`,
          hintLadder: {
            hint1Concept: 'In a circle, arc lengths are directly proportional to the central angles they subtend.',
            hint2Formula: `$\\frac{\\text{arc } CD}{\\text{arc } AB} = \\frac{\\angle COD}{\\angle AOB}$.`,
            hint3Step: `Multiply $${ang1}^\\circ$ by $${arc2Ratio}$.`,
          },
          solution: {
            steps: [
              { step: `Central angle $\\propto$ arc length $\\implies \\angle COD = ${arc2Ratio} \\times ${ang1}^\\circ = ${ang2}^\\circ$.`, markTag: '[3m]' },
            ],
            finalAnswer: `${ang2}°`,
          },
          isGenerated: true,
        };
      }
      const r = rng.choice([10, 13, 17, 25]);
      const d = r === 10 ? 6 : r === 13 ? 5 : r === 17 ? 8 : 7;
      const chord = 2 * Math.round(Math.sqrt(r * r - d * d));
      return {
        id: `exam_gen_ch16_${rng.int(10000, 99999)}`,
        chapterId: 16,
        unitId: 4,
        title: 'Chord Length from Radius and Distance',
        type: 'numerical',
        difficulty: 'Standard',
        marks: 3,
        prompt: `A chord of a circle is at a perpendicular distance of ${d} cm from the centre. If the radius of the circle is ${r} cm, find the **length of the chord** (in cm).`,
        expectedAnswer: `${chord}`,
        hintLadder: {
          hint1Concept: 'The perpendicular from the centre bisects the chord.',
          hint2Formula: `Half-chord $= \\sqrt{r^2 - d^2} = \\sqrt{${r}^2 - ${d}^2}$.`,
          hint3Step: `Double the half-chord to get full chord length.`,
        },
        solution: {
          steps: [
            { step: `Half-chord $= \\sqrt{${r}^2 - ${d}^2} = ${chord / 2}$ cm.`, markTag: '[2m]' },
            { step: `Full chord $= 2 \\times ${chord / 2} = ${chord}$ cm.`, markTag: '[1m]' },
          ],
          finalAnswer: `${chord} cm`,
        },
        isGenerated: true,
      };
    }
  }
}
