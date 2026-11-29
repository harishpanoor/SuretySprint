import { Question } from '../../types/curriculum';
import { createRNG } from '../../engine/rng';

export function generateUnit5to8ExamQuestion(chapterId: number, seed?: number, slot?: number): Question {
  const rng = createRNG(seed);
  const pick = (n: number) => (slot !== undefined ? ((slot % n) + n) % n : rng.int(0, n - 1));

  switch (chapterId) {
    case 17: {
      const k = pick(5);
      if (k === 0) {
        const a = rng.choice([1, 11, 21]);
        const w = rng.choice([10, 15, 20]);
        const c1End = a + w - 1;
        const c2Start = c1End + 1;
        const c2End = c2Start + w - 1;
        const c3Start = c2End + 1;
        const c3End = c3Start + w - 1;
        const trueUpper = c2End + 0.5;
        return {
          id: `exam_gen_ch17_${rng.int(10000, 99999)}`,
          chapterId: 17,
          unitId: 5,
          title: 'Discontinuous Intervals to True Class Boundaries',
          type: 'multi_part',
          difficulty: 'Exam',
          marks: 3,
          prompt: `A frequency distribution uses the inclusive class intervals $${a}-${c1End}$, $${c2Start}-${c2End}$, $${c3Start}-${c3End}$, ...\nFor the **second class** ($${c2Start}-${c2End}$), find its (i) **upper true class limit (boundary)** and (ii) **true class size**.`,
          subParts: [
            { id: 'upper', partLabel: '(i)', prompt: 'Upper true boundary', expectedAnswer: `${trueUpper}`, marks: 1.5 },
            { id: 'size', partLabel: '(ii)', prompt: 'True class size', expectedAnswer: `${w}`, marks: 1.5 },
          ],
          hintLadder: {
            hint1Concept: 'When intervals are discontinuous (e.g. gap between $c_1$ upper and $c_2$ lower), compute adjustment factor $d = \\frac{1}{2}(\\text{Lower}_{2} - \\text{Upper}_{1})$.',
            hint2Formula: `Adjustment $d = \\frac{${c2Start} - ${c1End}}{2} = 0.5$. Add $0.5$ to upper limit and subtract $0.5$ from lower limit.`,
            hint3Step: `True boundaries: $${c2Start - 0.5} - ${trueUpper}$; class size $= ${trueUpper} - ${c2Start - 0.5}$.`,
          },
          solution: {
            steps: [
              { step: `Gap between classes $= ${c2Start} - ${c1End} = 1$, so adjustment factor $d = 0.5$.`, markTag: '[1m]' },
              { step: `True limits of second class are $${c2Start - 0.5}$ and $${trueUpper}$, so upper boundary $= ${trueUpper}$.`, markTag: '[1m]' },
              { step: `True class size $= ${trueUpper} - ${c2Start - 0.5} = ${w}$.`, markTag: '[1m]' },
            ],
            finalAnswer: `Upper boundary: ${trueUpper}, Class size: ${w}`,
          },
          isGenerated: true,
        };
      }
      if (k === 1) {
        const m1 = rng.choice([15, 25, 35, 45]);
        const h = rng.choice([6, 10, 12, 20]);
        const m2 = m1 + h;
        const m3 = m2 + h;
        const lower2 = m2 - h / 2;
        const upper2 = m2 + h / 2;
        return {
          id: `exam_gen_ch17_${rng.int(10000, 99999)}`,
          chapterId: 17,
          unitId: 5,
          title: 'Reconstructing Class Limits from Class Marks',
          type: 'multi_part',
          difficulty: 'Exam',
          marks: 4,
          prompt: `The class marks of consecutive equal-width continuous class intervals are $${m1}, ${m2}, ${m3}$. Find the **(i) lower limit** and **(ii) upper limit** of the second class interval.`,
          subParts: [
            { id: 'lower', partLabel: '(i)', prompt: 'Lower limit of 2nd class', expectedAnswer: `${lower2}`, marks: 2 },
            { id: 'upper', partLabel: '(ii)', prompt: 'Upper limit of 2nd class', expectedAnswer: `${upper2}`, marks: 2 },
          ],
          hintLadder: {
            hint1Concept: 'For continuous uniform classes, the difference between two consecutive class marks equals the class size $h$.',
            hint2Formula: `$h = ${m2} - ${m1} = ${h}$. Class limits around mark $m$ are $m - \\frac{h}{2}$ and $m + \\frac{h}{2}$.`,
            hint3Step: `Subtract and add $\\frac{${h}}{2} = ${h / 2}$ from class mark $${m2}$.`,
          },
          solution: {
            steps: [
              { step: `Class width $h = ${m2} - ${m1} = ${h}$, so $\\frac{h}{2} = ${h / 2}$.`, markTag: '[2m]' },
              { step: `Second class limits: $${m2} - ${h / 2} = ${lower2}$ and $${m2} + ${h / 2} = ${upper2}$.`, markTag: '[2m]' },
            ],
            finalAnswer: `${lower2} - ${upper2}`,
          },
          isGenerated: true,
        };
      }
      if (k === 2) {
        const f1 = rng.int(4, 10);
        const x = rng.int(6, 14);
        const f3 = rng.int(5, 12);
        const f4 = rng.int(3, 8);
        const c1 = f1;
        const c2 = c1 + x;
        const c3 = c2 + f3;
        return {
          id: `exam_gen_ch17_${rng.int(10000, 99999)}`,
          chapterId: 17,
          unitId: 5,
          title: 'Missing Frequency from Cumulative Frequency Table',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `In a cumulative frequency table of four classes, the frequencies are $${f1}, p, ${f3}, ${f4}$ respectively. If the cumulative frequency after the third class is $${c3}$, find the missing frequency $p$.`,
          expectedAnswer: `${x}`,
          hintLadder: {
            hint1Concept: 'Cumulative frequency after the third class equals the sum of frequencies of the first three classes.',
            hint2Formula: `$${c1} + p + ${f3} = ${c3}$.`,
            hint3Step: `Solve $p = ${c3} - (${c1} + ${f3})$.`,
          },
          solution: {
            steps: [
              { step: `Cumulative frequency of 3rd class $= f_1 + f_2 + f_3 = ${f1} + p + ${f3} = ${c3}$.`, markTag: '[2m]' },
              { step: `$p = ${c3} - ${f1 + f3} = ${x}$.`, markTag: '[1m]' },
            ],
            finalAnswer: `${x}`,
          },
          isGenerated: true,
        };
      }
      if (k === 3) {
        const f1 = rng.int(4, 9);
        const f2 = rng.int(8, 15);
        const f3 = rng.int(9, 16);
        const f4 = 50 - (f1 + f2 + f3);
        const above40 = f3 + f4;
        const pct = (above40 / 50) * 100;
        return {
          id: `exam_gen_ch17_${rng.int(10000, 99999)}`,
          chapterId: 17,
          unitId: 5,
          title: 'Grouped Percentage Analysis from Frequency Distribution',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `The marks of 50 students are grouped as:\n- $0-20$: $${f1}$ students\n- $20-40$: $${f2}$ students\n- $40-60$: $${f3}$ students\n- $60-80$: $${f4}$ students\nCalculate the **percentage of students** scoring **40 or more marks**.`,
          expectedAnswer: `${pct}`,
          hintLadder: {
            hint1Concept: 'Continuous class $40-60$ includes $40$ (since upper limit is excluded). Add students in $40-60$ and $60-80$.',
            hint2Formula: `Students scoring $\\ge 40$ equals $${f3} + ${f4} = ${above40}$.`,
            hint3Step: `Percentage $= \\frac{${above40}}{50} \\times 100\\%$.`,
          },
          solution: {
            steps: [
              { step: `Number of students scoring $\\ge 40$ marks $= ${f3} + ${f4} = ${above40}$.`, markTag: '[1.5m]' },
              { step: `Percentage $= \\frac{${above40}}{50} \\times 100 = ${pct}\\%$.`, markTag: '[1.5m]' },
            ],
            finalAnswer: `${pct}%`,
          },
          isGenerated: true,
        };
      }
      const l1 = rng.choice([10, 20, 30]);
      const h = rng.choice([10, 20]);
      const lEnd = l1 + 4 * h;
      const xStart = l1 - h / 2;
      const xEnd = lEnd + 3 * (h / 2);
      return {
        id: `exam_gen_ch17_${rng.int(10000, 99999)}`,
        chapterId: 17,
        unitId: 5,
        title: 'Frequency Polygon Zero-Frequency Boundary Mid-Points',
        type: 'multi_part',
        difficulty: 'Exam',
        marks: 3,
        prompt: `A frequency polygon is plotted without drawing a histogram for classes $${l1}-${l1 + h}$, $${l1 + h}-${l1 + 2 * h}$, ..., up to $${lEnd}-${lEnd + h}$.\nFind the **x-coordinates** of the **(i) left starting point** and **(ii) right closing point** on the X-axis (assumed zero-frequency classes).`,
        subParts: [
          { id: 'left', partLabel: '(i)', prompt: 'Left X-axis closing x-value', expectedAnswer: `${xStart}`, marks: 1.5 },
          { id: 'right', partLabel: '(ii)', prompt: 'Right X-axis closing x-value', expectedAnswer: `${xEnd}`, marks: 1.5 },
        ],
        hintLadder: {
          hint1Concept: 'To close a frequency polygon onto the horizontal axis, imagine one class before the first and one class after the last with frequency 0.',
          hint2Formula: `Preceding class mark $= ${l1} - \\frac{${h}}{2}$; succeeding class mark $= ${lEnd + h} + \\frac{${h}}{2}$.`,
          hint3Step: `Compute $${l1} - ${h / 2}$ and $${lEnd + h} + ${h / 2}$.`,
        },
        solution: {
          steps: [
            { step: `Left zero-frequency class is $${l1 - h}-${l1}$, whose class mark is $${xStart}$.`, markTag: '[1.5m]' },
            { step: `Right zero-frequency class is $${lEnd + h}-${lEnd + 2 * h}$, whose class mark is $${xEnd}$.`, markTag: '[1.5m]' },
          ],
          finalAnswer: `(${xStart}, 0) and (${xEnd}, 0)`,
        },
        isGenerated: true,
      };
    }

    case 18: {
      const k = pick(5);
      if (k === 0) {
        const x = rng.int(11, 17);
        const m1 = 2 * x - 1;
        const m2 = 2 * x + 3;
        const med = 2 * x + 1;
        return {
          id: `exam_gen_ch18_${rng.int(10000, 99999)}`,
          chapterId: 18,
          unitId: 5,
          title: 'Finding Unknown Variable from Even-Count Median',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `The following 10 observations are arranged in ascending order:\n$$8, 12, 15, 19, 2x - 1, 2x + 3, 40, 44, 49, 53$$\nIf the **median** of the data is **${med}**, find the value of $x$.`,
          expectedAnswer: `${x}`,
          hintLadder: {
            hint1Concept: 'For $n = 10$ (even), the median is the mean of the 5th and 6th observations.',
            hint2Formula: `$\\text{Median} = \\frac{(2x - 1) + (2x + 3)}{2} = 2x + 1$.`,
            hint3Step: `Equate $2x + 1 = ${med}$ and solve for $x$.`,
          },
          solution: {
            steps: [
              { step: `For $n = 10$, 5th term $= 2x - 1$ and 6th term $= 2x + 3$.`, markTag: '[1.5m]' },
              { step: `$\\text{Median} = \\frac{(2x - 1) + (2x + 3)}{2} = \\frac{4x + 2}{2} = 2x + 1$.`, markTag: '[1.5m]' },
              { step: `$2x + 1 = ${med} \\implies 2x = ${med - 1} \\implies x = ${x}$ (giving middle terms $${m1}, ${m2}$ in sorted order).`, markTag: '[1m]' },
            ],
            finalAnswer: `${x}`,
          },
          isGenerated: true,
        };
      }
      if (k === 1) {
        const n = rng.choice([15, 20, 25]);
        const wrongMean = rng.int(36, 54);
        const wrongVal = rng.choice([25, 32, 41]);
        const delta = rng.choice([2, 3]);
        const correctVal = wrongVal + n * delta;
        const correctMean = wrongMean + delta;
        return {
          id: `exam_gen_ch18_${rng.int(10000, 99999)}`,
          chapterId: 18,
          unitId: 5,
          title: 'Correcting Mean After Misread Observation',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `The mean of $${n}$ observations was calculated as $${wrongMean}$. Later, it was detected that one value **${correctVal}** was wrongly read as **${wrongVal}**. Calculate the **correct mean**.`,
          expectedAnswer: `${correctMean}`,
          hintLadder: {
            hint1Concept: 'Find the incorrect sum using $n \\times \\text{wrong mean}$, subtract the wrong item, and add the correct item.',
            hint2Formula: `$\\text{Correct Sum} = ${n} \\times ${wrongMean} - ${wrongVal} + ${correctVal}$.`,
            hint3Step: `$\\text{Correct Mean} = \\frac{${n * wrongMean + n * delta}}{${n}}$.`,
          },
          solution: {
            steps: [
              { step: `Incorrect sum $= ${n} \\times ${wrongMean} = ${n * wrongMean}$.`, markTag: '[1m]' },
              { step: `Correct sum $= ${n * wrongMean} - ${wrongVal} + ${correctVal} = ${n * wrongMean + n * delta}$.`, markTag: '[1.5m]' },
              { step: `Correct mean $= \\frac{${n * correctMean}}{${n}} = ${correctMean}$.`, markTag: '[1.5m]' },
            ],
            finalAnswer: `${correctMean}`,
          },
          isGenerated: true,
        };
      }
      if (k === 2) {
        const presets = [
          { f1: 4, p: 5, f3: 8, f4: 3, mean: 25 },
          { f1: 2, p: 5, f3: 3, f4: 5, mean: 28 },
          { f1: 6, p: 4, f3: 2, f4: 8, mean: 26 },
          { f1: 3, p: 10, f3: 2, f4: 5, mean: 24 },
        ];
        const cs = rng.choice(presets);
        return {
          id: `exam_gen_ch18_${rng.int(10000, 99999)}`,
          chapterId: 18,
          unitId: 5,
          title: 'Finding Missing Frequency in Discrete Distribution Mean',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `If the arithmetic mean of the following frequency distribution is **${cs.mean}**, find the missing frequency $p$:\n\n| $x$ | 10 | 20 | 30 | 40 |\n| :---: | :---: | :---: | :---: | :---: |\n| $f$ | ${cs.f1} | $p$ | ${cs.f3} | ${cs.f4} |`,
          expectedAnswer: `${cs.p}`,
          hintLadder: {
            hint1Concept: 'Use $\\bar{x} = \\frac{\\sum f_i x_i}{\\sum f_i}$ and cross-multiply to form a linear equation in $p$.',
            hint2Formula: `$\\sum f = ${cs.f1 + cs.f3 + cs.f4} + p$, and $\\sum fx = ${10 * cs.f1 + 30 * cs.f3 + 40 * cs.f4} + 20p$.`,
            hint3Step: `Solve $${cs.mean}(${cs.f1 + cs.f3 + cs.f4} + p) = ${10 * cs.f1 + 30 * cs.f3 + 40 * cs.f4} + 20p$.`,
          },
          solution: {
            steps: [
              { step: `$\\sum f = ${cs.f1 + cs.f3 + cs.f4} + p$, and $\\sum fx = ${10 * cs.f1 + 30 * cs.f3 + 40 * cs.f4} + 20p$.`, markTag: '[2m]' },
              { step: `$${cs.mean}(${cs.f1 + cs.f3 + cs.f4} + p) = ${10 * cs.f1 + 30 * cs.f3 + 40 * cs.f4} + 20p \\implies ${cs.mean - 20}p = ${cs.p * (cs.mean - 20)} \\implies p = ${cs.p}$.`, markTag: '[2m]' },
            ],
            finalAnswer: `${cs.p}`,
          },
          isGenerated: true,
        };
      }
      if (k === 3) {
        const n1 = rng.choice([20, 30, 40]);
        const n2 = 50 - n1;
        const m1 = rng.int(55, 75);
        const m2 = m1 + rng.choice([5, 10, 15]);
        const combined = (n1 * m1 + n2 * m2) / 50;
        return {
          id: `exam_gen_ch18_${rng.int(10000, 99999)}`,
          chapterId: 18,
          unitId: 5,
          title: 'Combined Mean of Two Student Sections',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `Section A has $${n1}$ students whose average score is $${m1}$ marks, while Section B has $${n2}$ students whose average score is $${m2}$ marks. Find the **combined mean score** of all 50 students.`,
          expectedAnswer: `${combined}`,
          hintLadder: {
            hint1Concept: 'Find the total marks of each section, add them together, and divide by total students ($50$).',
            hint2Formula: `$\\bar{x}_{\\text{comb}} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}$.`,
            hint3Step: `$\\bar{x}_{\\text{comb}} = \\frac{${n1 * m1} + ${n2 * m2}}{50}$.`,
          },
          solution: {
            steps: [
              { step: `Sum of Section A $= ${n1} \\times ${m1} = ${n1 * m1}$; Sum of Section B $= ${n2} \\times ${m2} = ${n2 * m2}$.`, markTag: '[1.5m]' },
              { step: `Combined Mean $= \\frac{${n1 * m1 + n2 * m2}}{50} = ${combined}$.`, markTag: '[1.5m]' },
            ],
            finalAnswer: `${combined}`,
          },
          isGenerated: true,
        };
      }
      const n = rng.choice([8, 10, 12]);
      const M = rng.int(24, 40);
      const d = rng.choice([2, 3]);
      const excl = n * M - (n - 1) * (M - d);
      return {
        id: `exam_gen_ch18_${rng.int(10000, 99999)}`,
        chapterId: 18,
        unitId: 5,
        title: 'Excluded Observation from Mean Shift',
        type: 'numerical',
        difficulty: 'Standard',
        marks: 3,
        prompt: `The mean of $${n}$ numbers is $${M}$. If one number is excluded, the mean of the remaining numbers drops to $${M - d}$. Find the **excluded number**.`,
        expectedAnswer: `${excl}`,
        hintLadder: {
          hint1Concept: 'Subtract the sum of the remaining $(n-1)$ numbers from the total sum of all $n$ numbers.',
          hint2Formula: `Excluded value $= ${n} \\times ${M} - ${n - 1} \\times ${M - d}$.`,
          hint3Step: `$${n * M} - ${(n - 1) * (M - d)} = ${excl}$.`,
        },
        solution: {
          steps: [
            { step: `Total sum of ${n} numbers $= ${n} \\times ${M} = ${n * M}$.`, markTag: '[1m]' },
            { step: `Sum of remaining ${n - 1} numbers $= ${n - 1} \\times ${M - d} = ${(n - 1) * (M - d)}$.`, markTag: '[1m]' },
            { step: `Excluded number $= ${n * M} - ${(n - 1) * (M - d)} = ${excl}$.`, markTag: '[1m]' },
          ],
          finalAnswer: `${excl}`,
        },
        isGenerated: true,
      };
    }

    case 19: {
      const k = pick(5);
      if (k === 0) {
        const set = rng.choice([
          { a: 13, b: 20, c: 21, s: 27, area: 126, alt: 12 },
          { a: 25, b: 39, c: 56, s: 60, area: 420, alt: 15 },
          { a: 26, b: 28, c: 30, s: 42, area: 336, alt: 22.4 },
        ]);
        return {
          id: `exam_gen_ch19_${rng.int(10000, 99999)}`,
          chapterId: 19,
          unitId: 6,
          title: 'Heron Formula Area & Altitude to Longest Side',
          type: 'multi_part',
          difficulty: 'Exam',
          marks: 4,
          prompt: `A triangular field has sides $${set.a}$ m, $${set.b}$ m, and $${set.c}$ m.\nUsing Heron's formula, find **(i) the area** of the triangle (in $\\text{m}^2$) and **(ii) the length of the altitude to the longest side** (in m).`,
          subParts: [
            { id: 'area', partLabel: '(i)', prompt: 'Area (m^2)', expectedAnswer: `${set.area}`, marks: 2 },
            { id: 'alt', partLabel: '(ii)', prompt: 'Altitude to longest side (m)', expectedAnswer: `${set.alt}`, marks: 2 },
          ],
          hintLadder: {
            hint1Concept: 'Calculate semi-perimeter $s = \\frac{a+b+c}{2}$, then Area $= \\sqrt{s(s-a)(s-b)(s-c)}$.',
            hint2Formula: `$s = ${set.s}$ m; equate $\\frac{1}{2} \\times \\text{longest side} \\times h = \\text{Area}$.`,
            hint3Step: `$h = \\frac{2 \\times ${set.area}}{${set.c}}$.`,
          },
          solution: {
            steps: [
              { step: `$s = \\frac{${set.a}+${set.b}+${set.c}}{2} = ${set.s}$ m; Area $= \\sqrt{${set.s}(${set.s - set.a})(${set.s - set.b})(${set.s - set.c})} = ${set.area}\\text{ m}^2$.`, markTag: '[2m]' },
              { step: `Altitude to longest side ($${set.c}$ m) $= \\frac{2 \\times ${set.area}}{${set.c}} = ${set.alt}$ m.`, markTag: '[2m]' },
            ],
            finalAnswer: `Area = ${set.area} m², Altitude = ${set.alt} m`,
          },
          isGenerated: true,
        };
      }
      if (k === 1) {
        const mult = rng.choice([1, 2, 3, 4]);
        const sideSq = 11 * mult;
        const areaSq = sideSq * sideSq;
        const r = 7 * mult;
        const areaCirc = 154 * mult * mult;
        return {
          id: `exam_gen_ch19_${rng.int(10000, 99999)}`,
          chapterId: 19,
          unitId: 6,
          title: 'Copper Wire Rebent from Square into Circle',
          type: 'multi_part',
          difficulty: 'Exam',
          marks: 4,
          prompt: `A copper wire, when bent in the form of a square, encloses an area of **$${areaSq}\\text{ cm}^2$**. The same wire is straightened and rebent into a circle (take $\\pi = \\frac{22}{7}$).\nCalculate the **(i) radius** (in cm) and **(ii) area enclosed by the circle** (in $\\text{cm}^2$).`,
          subParts: [
            { id: 'r', partLabel: '(i)', prompt: 'Radius of circle (cm)', expectedAnswer: `${r}`, marks: 2 },
            { id: 'area', partLabel: '(ii)', prompt: 'Area of circle (cm^2)', expectedAnswer: `${areaCirc}`, marks: 2 },
          ],
          hintLadder: {
            hint1Concept: 'The length of the wire stays constant: Perimeter of square equals Circumference of circle.',
            hint2Formula: `Side $a = \\sqrt{${areaSq}} = ${sideSq}$ cm, so wire length $= 4a = ${4 * sideSq}$ cm $= 2\\pi r$.`,
            hint3Step: `$2 \\times \\frac{22}{7} \\times r = ${4 * sideSq} \\implies r = ${r}$ cm; then Area $= \\pi r^2$.`,
          },
          solution: {
            steps: [
              { step: `Side of square $= \\sqrt{${areaSq}} = ${sideSq}$ cm $\\implies$ Perimeter $= 4 \\times ${sideSq} = ${4 * sideSq}$ cm.`, markTag: '[1.5m]' },
              { step: `$2 \\times \\frac{22}{7} \\times r = ${4 * sideSq} \\implies r = ${r}$ cm.`, markTag: '[1.5m]' },
              { step: `Area of circle $= \\frac{22}{7} \\times ${r}^2 = ${areaCirc}\\text{ cm}^2$.`, markTag: '[1m]' },
            ],
            finalAnswer: `r = ${r} cm, Area = ${areaCirc} cm²`,
          },
          isGenerated: true,
        };
      }
      if (k === 2) {
        const b = rng.choice([2, 3, 4]);
        const a = b + rng.choice([1, 2]);
        const R = 7 * a;
        const r = 7 * b;
        const Couter = 44 * a;
        const Cinner = 44 * b;
        const ringArea = 154 * (a * a - b * b);
        return {
          id: `exam_gen_ch19_${rng.int(10000, 99999)}`,
          chapterId: 19,
          unitId: 6,
          title: 'Circular Track Area from Inner & Outer Circumferences',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 4,
          prompt: `A circular racing track is bounded by two concentric circles whose outer circumference is $${Couter}$ m and inner circumference is $${Cinner}$ m (take $\\pi = \\frac{22}{7}$). Find the **area of the track** (in $\\text{m}^2$).`,
          expectedAnswer: `${ringArea}`,
          hintLadder: {
            hint1Concept: 'Find outer radius $R$ and inner radius $r$ from $C = 2\\pi r$, then use $\\pi(R^2 - r^2)$.',
            hint2Formula: `$R = ${R}$ m, $r = ${r}$ m; Ring Area $= \\frac{22}{7}(R - r)(R + r)$.`,
            hint3Step: `$\\frac{22}{7}(${R - r})(${R + r}) = ${ringArea}$.`,
          },
          solution: {
            steps: [
              { step: `$2\\pi R = ${Couter} \\implies R = ${R}$ m; $2\\pi r = ${Cinner} \\implies r = ${r}$ m.`, markTag: '[2m]' },
              { step: `Track Area $= \\frac{22}{7}(${R}^2 - ${r}^2) = \\frac{22}{7}(${R - r})(${R + r}) = ${ringArea}\\text{ m}^2$.`, markTag: '[2m]' },
            ],
            finalAnswer: `${ringArea} m²`,
          },
          isGenerated: true,
        };
      }
      if (k === 3) {
        const cfg = rng.choice([
          { ab: 5, bc: 12, ac: 13, cd: 14, da: 15, a1: 30, a2: 84 },
          { ab: 6, bc: 8, ac: 10, cd: 17, da: 21, a1: 24, a2: 84 },
          { ab: 3, bc: 4, ac: 5, cd: 5, da: 6, a1: 6, a2: 12 },
        ]);
        const totArea = cfg.a1 + cfg.a2;
        return {
          id: `exam_gen_ch19_${rng.int(10000, 99999)}`,
          chapterId: 19,
          unitId: 6,
          title: 'Quadrilateral Area via Right Triangle + Heron Triangle',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `In quadrilateral $ABCD$, $\\angle B = 90^\\circ$, $AB = ${cfg.ab}$ cm, $BC = ${cfg.bc}$ cm, $CD = ${cfg.cd}$ cm, and $DA = ${cfg.da}$ cm. Compute the **total area of quadrilateral $ABCD$** (in $\\text{cm}^2$).`,
          expectedAnswer: `${totArea}`,
          hintLadder: {
            hint1Concept: 'Join diagonal $AC$. Find $AC$ via Pythagoras in $\\triangle ABC$, then apply Heron formula to $\\triangle ADC$.',
            hint2Formula: `$AC = \\sqrt{${cfg.ab}^2 + ${cfg.bc}^2} = ${cfg.ac}$ cm; $\\text{Area}(\\triangle ABC) = \\frac{1}{2}(${cfg.ab})(${cfg.bc}) = ${cfg.a1}\\text{ cm}^2$.`,
            hint3Step: `By Heron on $\\triangle ADC$ ($${cfg.ac}, ${cfg.cd}, ${cfg.da}$), $\\text{Area}(\\triangle ADC) = ${cfg.a2}\\text{ cm}^2$. Add both areas.`,
          },
          solution: {
            steps: [
              { step: `In right $\\triangle ABC$, $AC = \\sqrt{${cfg.ab}^2 + ${cfg.bc}^2} = ${cfg.ac}$ cm, Area $= ${cfg.a1}\\text{ cm}^2$.`, markTag: '[2m]' },
              { step: `For $\\triangle ADC$ ($${cfg.ac}, ${cfg.cd}, ${cfg.da}$), Heron's formula gives Area $= ${cfg.a2}\\text{ cm}^2$. Total $= ${cfg.a1} + ${cfg.a2} = ${totArea}\\text{ cm}^2$.`, markTag: '[2m]' },
            ],
            finalAnswer: `${totArea} cm²`,
          },
          isGenerated: true,
        };
      }
      const scale = rng.choice([1, 2, 3]);
      const dc = 8 * scale;
      const ab = dc + 6 * scale;
      const slant = 5 * scale;
      const h = 4 * scale;
      const trapArea = ((ab + dc) / 2) * h;
      return {
        id: `exam_gen_ch19_${rng.int(10000, 99999)}`,
        chapterId: 19,
        unitId: 6,
        title: 'Isosceles Trapezium Area via Dropped Altitudes',
        type: 'numerical',
        difficulty: 'Exam',
        marks: 4,
        prompt: `An isosceles trapezium $ABCD$ has parallel sides $AB = ${ab}$ cm and $DC = ${dc}$ cm, and each non-parallel side $AD = BC = ${slant}$ cm. Find the **area of trapezium $ABCD$** (in $\\text{cm}^2$).`,
        expectedAnswer: `${trapArea}`,
        hintLadder: {
          hint1Concept: 'Drop perpendiculars from $D$ and $C$ onto $AB$ to split base excess symmetrically.',
          hint2Formula: `Each projection $= \\frac{${ab} - ${dc}}{2} = ${3 * scale}$ cm $\\implies h = \\sqrt{${slant}^2 - ${3 * scale}^2} = ${h}$ cm.`,
          hint3Step: `Area $= \\frac{1}{2}(${ab} + ${dc}) \\times ${h}$.`,
        },
        solution: {
          steps: [
            { step: `Projection on each side $= \\frac{${ab} - ${dc}}{2} = ${3 * scale}$ cm $\\implies h = \\sqrt{${slant}^2 - ${3 * scale}^2} = ${h}$ cm.`, markTag: '[2m]' },
            { step: `Area $= \\frac{1}{2}(${ab} + ${dc}) \\times ${h} = ${trapArea}\\text{ cm}^2$.`, markTag: '[2m]' },
          ],
          finalAnswer: `${trapArea} cm²`,
        },
        isGenerated: true,
      };
    }

    case 20: {
      const k = pick(5);
      if (k === 0) {
        const s = rng.choice([1, 2, 3]);
        const e1 = 3 * s, e2 = 4 * s, e3 = 5 * s, eNew = 6 * s;
        const tsa = 6 * eNew * eNew;
        return {
          id: `exam_gen_ch20_${rng.int(10000, 99999)}`,
          chapterId: 20,
          unitId: 6,
          title: 'Three Cubes Melted into Single Cube Surface Area',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `Three metallic cubes with edges $${e1}$ cm, $${e2}$ cm, and $${e3}$ cm are melted together and recast into a single large solid cube. Find the **total surface area of the new cube** (in $\\text{cm}^2$).`,
          expectedAnswer: `${tsa}`,
          hintLadder: {
            hint1Concept: 'Equate the sum of volumes of the three cubes to $a^3$ of the recast cube.',
            hint2Formula: `$a^3 = ${e1}^3 + ${e2}^3 + ${e3}^3 = ${e1 ** 3 + e2 ** 3 + e3 ** 3}$.`,
            hint3Step: `Side $a = ${eNew}$ cm; Total Surface Area $= 6a^2$.`,
          },
          solution: {
            steps: [
              { step: `Volume $= ${e1 ** 3} + ${e2 ** 3} + ${e3 ** 3} = ${eNew ** 3}\\text{ cm}^3 \\implies a = ${eNew}$ cm.`, markTag: '[2m]' },
              { step: `TSA $= 6a^2 = 6 \\times ${eNew}^2 = ${tsa}\\text{ cm}^2$.`, markTag: '[2m]' },
            ],
            finalAnswer: `${tsa} cm²`,
          },
          isGenerated: true,
        };
      }
      if (k === 1) {
        const l = rng.choice([8, 10, 12]);
        const b = rng.choice([6, 8]);
        const h = rng.choice([4, 5]);
        const doorW = 1, doorH = 2; // 2 doors = 4 m^2
        const winW = 1.5, winH = 1; // 2 windows = 3 m^2
        const rate = rng.choice([15, 20, 25]);
        const paintArea = 2 * (l + b) * h + l * b - 7;
        const cost = paintArea * rate;
        return {
          id: `exam_gen_ch20_${rng.int(10000, 99999)}`,
          chapterId: 20,
          unitId: 6,
          title: 'Whitewashing Walls and Ceiling Excluding Doors & Windows',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `A classroom is $${l}$ m long, $${b}$ m wide, and $${h}$ m high. It has **2 doors** each measuring $${doorW}\\text{ m} \\times ${doorH}\\text{ m}$ and **2 windows** each measuring $${winW}\\text{ m} \\times ${winH}\\text{ m}$. Find the **total cost of whitewashing its four walls and ceiling** at ₹${rate} per $\\text{m}^2$.`,
          expectedAnswer: `${cost}`,
          hintLadder: {
            hint1Concept: 'Add area of 4 walls $2(l+b)h$ and ceiling $lb$, then subtract doors and windows area ($4 + 3 = 7\\text{ m}^2$).',
            hint2Formula: `Gross area $= 2(${l}+${b})(${h}) + (${l})(${b}) = ${2 * (l + b) * h + l * b}\\text{ m}^2$.`,
            hint3Step: `Net area $= ${paintArea}\\text{ m}^2$; Cost $= ${paintArea} \\times ${rate}$.`,
          },
          solution: {
            steps: [
              { step: `Area of 4 walls & ceiling $= 2(${l}+${b})(${h}) + ${l} \\times ${b} = ${2 * (l + b) * h + l * b}\\text{ m}^2$.`, markTag: '[1.5m]' },
              { step: `Openings $= 2(1 \\times 2) + 2(1.5 \\times 1) = 7\\text{ m}^2 \\implies$ Net area $= ${paintArea}\\text{ m}^2$.`, markTag: '[1.5m]' },
              { step: `Cost $= ${paintArea} \\times ₹${rate} = ₹${cost}$.`, markTag: '[1m]' },
            ],
            finalAnswer: `₹${cost}`,
          },
          isGenerated: true,
        };
      }
      if (k === 2) {
        const kVal = rng.choice([2, 3, 4]);
        const ratios = rng.choice([
          { p: 3, q: 2, r: 1 },
          { p: 4, q: 3, r: 2 },
          { p: 5, q: 3, r: 2 },
        ]);
        const unitTsa = 2 * (ratios.p * ratios.q + ratios.q * ratios.r + ratios.r * ratios.p);
        const tsa = unitTsa * kVal * kVal;
        const vol = ratios.p * ratios.q * ratios.r * kVal ** 3;
        return {
          id: `exam_gen_ch20_${rng.int(10000, 99999)}`,
          chapterId: 20,
          unitId: 6,
          title: 'Cuboid Volume from Dimension Ratio and Surface Area',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `The length, breadth, and height of a cuboid are in the ratio $${ratios.p} : ${ratios.q} : ${ratios.r}$. If its **total surface area** is **$${tsa}\\text{ cm}^2$**, determine its **volume** (in $\\text{cm}^3$).`,
          expectedAnswer: `${vol}`,
          hintLadder: {
            hint1Concept: `Let dimensions be $${ratios.p}x, ${ratios.q}x, ${ratios.r}x$ and substitute into $TSA = 2(lb + bh + hl)$.`,
            hint2Formula: `$${unitTsa}x^2 = ${tsa} \\implies x^2 = ${kVal * kVal}$.`,
            hint3Step: `With $x = ${kVal}$, dimensions are $${ratios.p * kVal}, ${ratios.q * kVal}, ${ratios.r * kVal}$ cm. Multiply for volume.`,
          },
          solution: {
            steps: [
              { step: `TSA $= 2(${ratios.p * ratios.q}x^2 + ${ratios.q * ratios.r}x^2 + ${ratios.r * ratios.p}x^2) = ${unitTsa}x^2 = ${tsa} \\implies x = ${kVal}$.`, markTag: '[2m]' },
              { step: `Volume $= (${ratios.p * kVal})(${ratios.q * kVal})(${ratios.r * kVal}) = ${vol}\\text{ cm}^3$.`, markTag: '[2m]' },
            ],
            finalAnswer: `${vol} cm³`,
          },
          isGenerated: true,
        };
      }
      if (k === 3) {
        const w = rng.choice([20, 30, 40]); // cm
        const d = rng.choice([10, 15, 20]); // cm
        const vKm = rng.choice([3, 6, 9]); // km/h -> 50, 100, 150 m/min
        const vMperMin = (vKm * 1000) / 60;
        const m3PerMin = (w / 100) * (d / 100) * vMperMin;
        const litresPerMin = Math.round(m3PerMin * 1000);
        return {
          id: `exam_gen_ch20_${rng.int(10000, 99999)}`,
          chapterId: 20,
          unitId: 6,
          title: 'Rate of Water Discharge Through Rectangular Channel',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `Water flows at a uniform speed of **${vKm} km/h** through a rectangular cross-section pipe of width $${w}$ cm and depth $${d}$ cm. How many **litres of water** discharge per minute? (Use $1\\text{ m}^3 = 1000\\text{ litres}$.)`,
          expectedAnswer: `${litresPerMin}`,
          hintLadder: {
            hint1Concept: 'Convert pipe dimensions to metres (or cm) and speed to metres per minute.',
            hint2Formula: `Speed $= \\frac{${vKm} \\times 1000}{60} = ${vMperMin}$ m/min; cross-section area $= \\frac{${w}}{100} \\times \\frac{${d}}{100}\\text{ m}^2$.`,
            hint3Step: `Volume per min in $\\text{m}^3 = ${m3PerMin}$; multiply by $1000$ for litres.`,
          },
          solution: {
            steps: [
              { step: `Distance flowed in 1 min $= \\frac{${vKm} \\times 1000}{60} = ${vMperMin}$ m.`, markTag: '[1.5m]' },
              { step: `Volume per min $= ${(w / 100).toFixed(2)} \\times ${(d / 100).toFixed(2)} \\times ${vMperMin} = ${m3PerMin}\\text{ m}^3 = ${litresPerMin}$ litres.`, markTag: '[2.5m]' },
            ],
            finalAnswer: `${litresPerMin} litres`,
          },
          isGenerated: true,
        };
      }
      const extL = rng.choice([24, 30, 36]);
      const extB = rng.choice([18, 22]);
      const extH = rng.choice([12, 16]);
      const t = rng.choice([2, 3]);
      const woodVol = extL * extB * extH - (extL - 2 * t) * (extB - 2 * t) * (extH - t);
      return {
        id: `exam_gen_ch20_${rng.int(10000, 99999)}`,
        chapterId: 20,
        unitId: 6,
        title: 'Volume of Wood in Open Rectangular Box',
        type: 'numerical',
        difficulty: 'Standard',
        marks: 4,
        prompt: `An **open wooden box** (without a lid) has external dimensions $${extL}\\text{ cm} \\times ${extB}\\text{ cm} \\times ${extH}\\text{ cm}$. If the thickness of the wood throughout is **${t} cm**, find the **volume of wood** used (in $\\text{cm}^3$).`,
        expectedAnswer: `${woodVol}`,
        hintLadder: {
          hint1Concept: 'Subtract twice the thickness from external length and breadth, but only ONCE from external height because the box is open at the top.',
          hint2Formula: `Internal dimensions: $(${extL - 2 * t}) \\times (${extB - 2 * t}) \\times (${extH - t})$ cm.`,
          hint3Step: `Wood Volume $= (${extL}\\cdot${extB}\\cdot${extH}) - (${extL - 2 * t}\\cdot${extB - 2 * t}\\cdot${extH - t})$.`,
        },
        solution: {
          steps: [
            { step: `External Volume $= ${extL} \\times ${extB} \\times ${extH} = ${extL * extB * extH}\\text{ cm}^3$.`, markTag: '[1m]' },
            { step: `Internal dimensions $= ${extL - 2 * t}\\text{ cm} \\times ${extB - 2 * t}\\text{ cm} \\times ${extH - t}\\text{ cm} \\implies V_{\\text{int}} = ${(extL - 2 * t) * (extB - 2 * t) * (extH - t)}\\text{ cm}^3$.`, markTag: '[2m]' },
            { step: `Volume of wood $= ${woodVol}\\text{ cm}^3$.`, markTag: '[1m]' },
          ],
          finalAnswer: `${woodVol} cm³`,
        },
        isGenerated: true,
      };
    }

    case 21: {
      const k = pick(5);
      if (k === 0) {
        const tri = rng.choice([
          { p: 3, b: 4, h: 5 },
          { p: 5, b: 12, h: 13 },
          { p: 8, b: 15, h: 17 },
          { p: 4, b: 3, h: 5 },
        ]);
        const c1 = rng.choice([2, 3]);
        const num = c1 * tri.p + tri.b;
        const den = tri.p + tri.b;
        const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));
        const g = gcd(num, den);
        return {
          id: `exam_gen_ch21_${rng.int(10000, 99999)}`,
          chapterId: 21,
          unitId: 7,
          title: 'Rational Trigonometric Expression via Right Triangle',
          type: 'expression',
          difficulty: 'Exam',
          marks: 4,
          prompt: `If $${tri.h}\\sin\\theta = ${tri.p}$ ($0^\\circ < \\theta < 90^\\circ$), find the exact fractional value of:\n$$\\frac{${c1}\\sin\\theta + \\cos\\theta}{\\sin\\theta + \\cos\\theta}$$`,
          expectedAnswer: `${num / g}/${den / g}`,
          hintLadder: {
            hint1Concept: `Use $\\sin\\theta = \\frac{${tri.p}}{${tri.h}}$ and Pythagoras to find adjacent side $b = \\sqrt{${tri.h}^2 - ${tri.p}^2} = ${tri.b}$.`,
            hint2Formula: `$\\cos\\theta = \\frac{${tri.b}}{${tri.h}}$. Since denominator is same (${tri.h}), multiply numerator and denominator by ${tri.h}.`,
            hint3Step: `Compute $\\frac{${c1}(${tri.p}) + ${tri.b}}{${tri.p} + ${tri.b}}$.`,
          },
          solution: {
            steps: [
              { step: `$\\sin\\theta = \\frac{${tri.p}}{${tri.h}}$, adjacent $b = ${tri.b} \\implies \\cos\\theta = \\frac{${tri.b}}{${tri.h}}$.`, markTag: '[2m]' },
              { step: `Expression $= \\frac{${c1}(${tri.p}/${tri.h}) + ${tri.b}/${tri.h}}{${tri.p}/${tri.h} + ${tri.b}/${tri.h}} = \\frac{${num}}{${den}} = \\frac{${num / g}}{${den / g}}$.`, markTag: '[2m]' },
            ],
            finalAnswer: `$\\frac{${num / g}}{${den / g}}$`,
          },
          isGenerated: true,
        };
      }
      if (k === 1) {
        const theta = rng.choice([15, 20, 25, 30]);
        const shift = rng.choice([10, 15, 20]);
        const rhsAngle = 2 * theta + shift; // ensure 2theta+shift is 30, 45, or 60? Pick theta directly from clean target!
        const cfg = rng.choice([
          { target: 30, shift: 10, expr: `\\frac{1}{2}`, fn: '\\sin', rhs: 30 },
          { target: 45, shift: 15, expr: `1`, fn: '\\tan', rhs: 45 },
          { target: 60, shift: 20, expr: `\\sqrt{3}`, fn: '\\tan', rhs: 60 },
          { target: 30, shift: 6, expr: `\\frac{\\sqrt{3}}{2}`, fn: '\\cos', rhs: 30 },
        ]);
        const ansTheta = (cfg.rhs + cfg.shift) / 2;
        void theta;
        void shift;
        void rhsAngle;
        return {
          id: `exam_gen_ch21_${rng.int(10000, 99999)}`,
          chapterId: 21,
          unitId: 7,
          title: 'Solving Trigonometric Equation in Acute Angle',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `Find the acute angle $\\theta$ (in degrees) satisfying:\n$$${cfg.fn}(2\\theta - ${cfg.shift}^\\circ) = ${cfg.expr}$$`,
          expectedAnswer: `${ansTheta}`,
          hintLadder: {
            hint1Concept: `Identify the standard acute angle whose ${cfg.fn.slice(1)} equals $${cfg.expr}$.`,
            hint2Formula: `$${cfg.fn}(${cfg.rhs}^\\circ) = ${cfg.expr} \\implies 2\\theta - ${cfg.shift}^\\circ = ${cfg.rhs}^\\circ$.`,
            hint3Step: `$2\\theta = ${cfg.rhs + cfg.shift}^\\circ \\implies \\theta = ${ansTheta}^\\circ$.`,
          },
          solution: {
            steps: [
              { step: `Since $${cfg.fn} ${cfg.rhs}^\\circ = ${cfg.expr}$, equate $2\\theta - ${cfg.shift}^\\circ = ${cfg.rhs}^\\circ$.`, markTag: '[1.5m]' },
              { step: `$2\\theta = ${cfg.rhs + cfg.shift}^\\circ \\implies \\theta = ${ansTheta}^\\circ$.`, markTag: '[1.5m]' },
            ],
            finalAnswer: `${ansTheta}°`,
          },
          isGenerated: true,
        };
      }
      if (k === 2) {
        const pair = rng.choice([
          { sum: 60, diff: 30, eq1: '\\sin(A+B) = \\frac{\\sqrt{3}}{2}', eq2: '\\cos(A-B) = \\frac{\\sqrt{3}}{2}' },
          { sum: 90, diff: 30, eq1: '\\sin(A+B) = 1', eq2: '\\sin(A-B) = \\frac{1}{2}' },
          { sum: 60, diff: 0, eq1: '\\tan(A+B) = \\sqrt{3}', eq2: '\\sin(A-B) = 0' },
          { sum: 90, diff: 60, eq1: '\\cos(A+B) = 0', eq2: '\\cos(A-B) = \\frac{1}{2}' },
        ]);
        const A = (pair.sum + pair.diff) / 2;
        const B = (pair.sum - pair.diff) / 2;
        return {
          id: `exam_gen_ch21_${rng.int(10000, 99999)}`,
          chapterId: 21,
          unitId: 7,
          title: 'Simultaneous Standard-Angle Trigonometric System',
          type: 'multi_part',
          difficulty: 'Exam',
          marks: 4,
          prompt: `Given $0^\\circ < A + B \\le 90^\\circ$ and $A \\ge B$, if $${pair.eq1}$ and $${pair.eq2}$, determine **$A$** and **$B$** (in degrees).`,
          subParts: [
            { id: 'A', partLabel: 'A =', prompt: 'Angle A (degrees)', expectedAnswer: `${A}`, marks: 2 },
            { id: 'B', partLabel: 'B =', prompt: 'Angle B (degrees)', expectedAnswer: `${B}`, marks: 2 },
          ],
          hintLadder: {
            hint1Concept: 'Convert each trigonometric value to its standard angle so you obtain two linear equations in $A$ and $B$.',
            hint2Formula: `$A + B = ${pair.sum}^\\circ$ and $A - B = ${pair.diff}^\\circ$.`,
            hint3Step: `Add the equations to get $2A = ${pair.sum + pair.diff}^\\circ$.`,
          },
          solution: {
            steps: [
              { step: `$A + B = ${pair.sum}^\\circ$ and $A - B = ${pair.diff}^\\circ$.`, markTag: '[2m]' },
              { step: `Adding: $2A = ${pair.sum + pair.diff}^\\circ \\implies A = ${A}^\\circ, B = ${B}^\\circ$.`, markTag: '[2m]' },
            ],
            finalAnswer: `A = ${A}°, B = ${B}°`,
          },
          isGenerated: true,
        };
      }
      if (k === 3) {
        const c1 = rng.choice([4, 8]); // * sin^2(30) = * 1/4 -> integer
        const c2 = rng.choice([3, 6, 9]); // * sec^2(30) = * 4/3 -> integer
        const c3 = rng.choice([2, 3, 5]); // * tan^2(45) = * 1
        const val = c1 / 4 + (c2 * 4) / 3 - c3;
        return {
          id: `exam_gen_ch21_${rng.int(10000, 99999)}`,
          chapterId: 21,
          unitId: 7,
          title: 'Exact Evaluation of Standard Angle Powers',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `Evaluate without using tables:\n$$${c1}\\sin^2 30^\\circ + ${c2}\\sec^2 30^\\circ - ${c3}\\tan^2 45^\\circ$$`,
          expectedAnswer: `${val}`,
          hintLadder: {
            hint1Concept: 'Substitute standard exact values: $\\sin 30^\\circ = \\frac{1}{2}$, $\\sec 30^\\circ = \\frac{2}{\\sqrt{3}}$, $\\tan 45^\\circ = 1$.',
            hint2Formula: `$${c1}\\left(\\frac{1}{2}\\right)^2 + ${c2}\\left(\\frac{2}{\\sqrt{3}}\\right)^2 - ${c3}(1)^2$.`,
            hint3Step: `Simplify $${c1 / 4} + ${(c2 * 4) / 3} - ${c3}$.`,
          },
          solution: {
            steps: [
              { step: `Substitute: $${c1}\\left(\\frac{1}{4}\\right) + ${c2}\\left(\\frac{4}{3}\\right) - ${c3}(1)$.`, markTag: '[2m]' },
              { step: `$= ${c1 / 4} + ${(c2 * 4) / 3} - ${c3} = ${val}$.`, markTag: '[2m]' },
            ],
            finalAnswer: `${val}`,
          },
          isGenerated: true,
        };
      }
      const a1 = rng.int(18, 42);
      const a2 = rng.int(15, 44);
      const a3 = rng.int(21, 39);
      const p = rng.choice([2, 3, 4]);
      const q = rng.choice([3, 5, 6]);
      const r = rng.choice([1, 2, 3]);
      const ans = p + q - r;
      return {
        id: `exam_gen_ch21_${rng.int(10000, 99999)}`,
        chapterId: 21,
        unitId: 7,
        title: 'Complementary Angle Pairs & Pythagorean Identity',
        type: 'numerical',
        difficulty: 'Standard',
        marks: 3,
        prompt: `Without using tables, find the exact value of:\n$$${p}\\frac{\\sin ${a1}^\\circ}{\\cos ${90 - a1}^\\circ} + ${q}\\frac{\\tan ${a2}^\\circ}{\\cot ${90 - a2}^\\circ} - ${r}(\\sin^2 ${a3}^\\circ + \\sin^2 ${90 - a3}^\\circ)$$`,
        expectedAnswer: `${ans}`,
        hintLadder: {
          hint1Concept: 'Convert each denominator/second term using $\\cos(90^\\circ-\\theta)=\\sin\\theta$, $\\cot(90^\\circ-\\theta)=\\tan\\theta$, and $\\sin(90^\\circ-\\theta)=\\cos\\theta$.',
          hint2Formula: `$\\frac{\\sin ${a1}^\\circ}{\\sin ${a1}^\\circ} = 1$, $\\frac{\\tan ${a2}^\\circ}{\\tan ${a2}^\\circ} = 1$, and $\\sin^2 ${a3}^\\circ + \\cos^2 ${a3}^\\circ = 1$.`,
          hint3Step: `$${p}(1) + ${q}(1) - ${r}(1) = ${ans}$.`,
        },
        solution: {
          steps: [
            { step: `Since $\\cos ${90 - a1}^\\circ = \\sin ${a1}^\\circ$ and $\\cot ${90 - a2}^\\circ = \\tan ${a2}^\\circ$, first two terms simplify to $${p} + ${q}$.`, markTag: '[1.5m]' },
            { step: `$\\sin^2 ${a3}^\\circ + \\sin^2 ${90 - a3}^\\circ = \\sin^2 ${a3}^\\circ + \\cos^2 ${a3}^\\circ = 1 \\implies ${p} + ${q} - ${r} = ${ans}$.`, markTag: '[1.5m]' },
          ],
          finalAnswer: `${ans}`,
        },
        isGenerated: true,
      };
    }

    case 22: {
      const k = pick(5);
      if (k === 0) {
        const H = rng.choice([25, 30, 40, 45, 60]);
        return {
          id: `exam_gen_ch22_${rng.int(10000, 99999)}`,
          chapterId: 22,
          unitId: 7,
          title: 'Cliff Angle of Depression Horizontal Distance',
          type: 'expression',
          difficulty: 'Standard',
          marks: 3,
          prompt: `From the top of a lighthouse **${H} m** high above sea level, the **angle of depression** of a boat at sea is **$30^\\circ$**. Find the horizontal distance of the boat from the foot of the lighthouse in exact surd form (in m).`,
          expectedAnswer: `${H}*sqrt(3)`,
          hintLadder: {
            hint1Concept: 'Angle of elevation from the boat equals angle of depression from the top by alternate interior angles.',
            hint2Formula: `$\\tan 30^\\circ = \\frac{${H}}{d} = \\frac{1}{\\sqrt{3}}$.`,
            hint3Step: `$d = ${H}\\sqrt{3}$ m.`,
          },
          solution: {
            steps: [
              { step: `In the right triangle, $\\tan 30^\\circ = \\frac{\\text{Height}}{\\text{Distance}} = \\frac{${H}}{d}$.`, markTag: '[1.5m]' },
              { step: `$\\frac{1}{\\sqrt{3}} = \\frac{${H}}{d} \\implies d = ${H}\\sqrt{3}$ m.`, markTag: '[1.5m]' },
            ],
            finalAnswer: `$${H}\\sqrt{3}$ m`,
          },
          isGenerated: true,
        };
      }
      if (k === 1) {
        const halfL = rng.choice([5, 6, 8, 9, 10]);
        const L = 2 * halfL;
        return {
          id: `exam_gen_ch22_${rng.int(10000, 99999)}`,
          chapterId: 22,
          unitId: 7,
          title: 'Inclined Ladder Base Distance & Wall Height',
          type: 'multi_part',
          difficulty: 'Exam',
          marks: 4,
          prompt: `A ladder **${L} m** long leans against a vertical wall making an angle of **$60^\\circ$** with the horizontal ground.\nFind **(i) the distance of the foot of the ladder from the wall** (in m) and **(ii) the height on the wall reached by the ladder** (in exact surd form, m).`,
          subParts: [
            { id: 'base', partLabel: '(i)', prompt: 'Distance from wall (m)', expectedAnswer: `${halfL}`, marks: 2 },
            { id: 'height', partLabel: '(ii)', prompt: 'Height reached (m)', expectedAnswer: `${halfL}*sqrt(3)`, marks: 2 },
          ],
          hintLadder: {
            hint1Concept: `With angle $60^\\circ$ to the horizontal and hypotenuse $L = ${L}$, use $\\cos 60^\\circ$ for base and $\\sin 60^\\circ$ for height.`,
            hint2Formula: `$\\text{Base} = ${L}\\cos 60^\\circ = ${L} \\times \\frac{1}{2}$, $\\text{Height} = ${L}\\sin 60^\\circ = ${L} \\times \\frac{\\sqrt{3}}{2}$.`,
            hint3Step: `Base $= ${halfL}$ m and Height $= ${halfL}\\sqrt{3}$ m.`,
          },
          solution: {
            steps: [
              { step: `Distance from wall $= ${L} \\cos 60^\\circ = ${L} \\times \\frac{1}{2} = ${halfL}$ m.`, markTag: '[2m]' },
              { step: `Height reached $= ${L} \\sin 60^\\circ = ${L} \\times \\frac{\\sqrt{3}}{2} = ${halfL}\\sqrt{3}$ m.`, markTag: '[2m]' },
            ],
            finalAnswer: `Base = ${halfL} m, Height = $${halfL}\\sqrt{3}$ m`,
          },
          isGenerated: true,
        };
      }
      if (k === 2) {
        const d = rng.choice([12, 15, 20, 25, 30]);
        const diffShadow = 2 * d;
        return {
          id: `exam_gen_ch22_${rng.int(10000, 99999)}`,
          chapterId: 22,
          unitId: 7,
          title: 'Shadow Length Increase When Sun Altitude Shifts',
          type: 'expression',
          difficulty: 'Exam',
          marks: 4,
          prompt: `The shadow of a vertical tower on level ground is found to be **${diffShadow} m longer** when the sun's altitude is $30^\\circ$ than when it is $60^\\circ$. Find the **exact height of the tower** (in surd form, m).`,
          expectedAnswer: `${d}*sqrt(3)`,
          hintLadder: {
            hint1Concept: `Express shadow length at $60^\\circ$ as $x = h/\\sqrt{3}$ and at $30^\\circ$ as $x + ${diffShadow} = h\\sqrt{3}$.`,
            hint2Formula: `$h\\sqrt{3} - \\frac{h}{\\sqrt{3}} = ${diffShadow} \\implies \\frac{2h}{\\sqrt{3}} = ${diffShadow}$.`,
            hint3Step: `$h = \\frac{${diffShadow}\\sqrt{3}}{2} = ${d}\\sqrt{3}$ m.`,
          },
          solution: {
            steps: [
              { step: `Shadow at $60^\\circ$ is $\\frac{h}{\\sqrt{3}}$; at $30^\\circ$ is $h\\sqrt{3}$.`, markTag: '[1.5m]' },
              { step: `$h\\sqrt{3} - \\frac{h}{\\sqrt{3}} = ${diffShadow} \\implies \\frac{2h}{\\sqrt{3}} = ${diffShadow} \\implies h = ${d}\\sqrt{3}$ m.`, markTag: '[2.5m]' },
            ],
            finalAnswer: `$${d}\\sqrt{3}$ m`,
          },
          isGenerated: true,
        };
      }
      if (k === 3) {
        const dist = rng.choice([6, 9, 12, 15]);
        return {
          id: `exam_gen_ch22_${rng.int(10000, 99999)}`,
          chapterId: 22,
          unitId: 7,
          title: 'Broken Tree Bent at 30° Original Height',
          type: 'expression',
          difficulty: 'Exam',
          marks: 4,
          prompt: `A vertical tree breaks due to storm and the upper broken part bends (without detaching) so its top touches the ground **${dist} m** away from the base, making an angle of **$30^\\circ$** with the ground. Find the **total original height of the tree** before breaking (in exact surd form, m).`,
          expectedAnswer: `${dist}*sqrt(3)`,
          hintLadder: {
            hint1Concept: 'Total original height equals the unbroken vertical stump $p$ plus the slanted broken hypotenuse $L$.',
            hint2Formula: `$p = ${dist}\\tan 30^\\circ = \\frac{${dist}}{\\sqrt{3}}$ and $L = \\frac{${dist}}{\\cos 30^\\circ} = \\frac{2 \\times ${dist}}{\\sqrt{3}}$.`,
            hint3Step: `$p + L = \\frac{3 \\times ${dist}}{\\sqrt{3}} = ${dist}\\sqrt{3}$ m.`,
          },
          solution: {
            steps: [
              { step: `Standing part $p = ${dist}\\tan 30^\\circ = \\frac{${dist}}{\\sqrt{3}}$ m; Slant broken part $L = \\frac{${dist}}{\\cos 30^\\circ} = \\frac{${2 * dist}}{\\sqrt{3}}$ m.`, markTag: '[2.5m]' },
              { step: `Original height $= p + L = \\frac{${3 * dist}}{\\sqrt{3}} = ${dist}\\sqrt{3}$ m.`, markTag: '[1.5m]' },
            ],
            finalAnswer: `$${dist}\\sqrt{3}$ m`,
          },
          isGenerated: true,
        };
      }
      const side = rng.choice([8, 10, 12, 14]);
      const halfSide = side / 2;
      return {
        id: `exam_gen_ch22_${rng.int(10000, 99999)}`,
        chapterId: 22,
        unitId: 7,
        title: 'Rhombus Diagonals from Side and Interior Angle 60°',
        type: 'multi_part',
        difficulty: 'Exam',
        marks: 4,
        prompt: `In rhombus $ABCD$, each side has length **${side} cm** and $\\angle DAB = 60^\\circ$. Using right triangle trigonometry (diagonals bisect perpendicularly and bisect angles), find the lengths of diagonals **(i) $BD$** and **(ii) $AC$** (in exact form, cm).`,
        subParts: [
          { id: 'bd', partLabel: '(i)', prompt: 'Shorter diagonal BD (cm)', expectedAnswer: `${side}`, marks: 2 },
          { id: 'ac', partLabel: '(ii)', prompt: 'Longer diagonal AC (cm)', expectedAnswer: `${side}*sqrt(3)`, marks: 2 },
        ],
        hintLadder: {
          hint1Concept: `Let diagonals intersect at $O$. In right $\\triangle AOB$, $\\angle OAB = 30^\\circ$ and $AB = ${side}$ cm.`,
          hint2Formula: `$OB = ${side}\\sin 30^\\circ = ${halfSide}$ cm, and $OA = ${side}\\cos 30^\\circ = ${halfSide}\\sqrt{3}$ cm.`,
          hint3Step: `Double $OB$ and $OA$ to obtain full diagonals $BD = ${side}$ cm and $AC = ${side}\\sqrt{3}$ cm.`,
        },
        solution: {
          steps: [
            { step: `Diagonals meet perpendicularly at $O$ with $\\angle OAB = 30^\\circ$.`, markTag: '[1m]' },
            { step: `$OB = ${side}\\sin 30^\\circ = ${halfSide}$ cm $\\implies BD = 2OB = ${side}$ cm.`, markTag: '[1.5m]' },
            { step: `$OA = ${side}\\cos 30^\\circ = ${halfSide}\\sqrt{3}$ cm $\\implies AC = 2OA = ${side}\\sqrt{3}$ cm.`, markTag: '[1.5m]' },
          ],
          finalAnswer: `BD = ${side} cm, AC = $${side}\\sqrt{3}$ cm`,
        },
        isGenerated: true,
      };
    }

    case 23: {
      const k = pick(5);
      if (k === 0) {
        const x1 = rng.int(-3, 2);
        const y1 = rng.int(-2, 4);
        const m = rng.choice([-3, -2, 2, 3, 4]);
        const dx = rng.choice([2, 3, 4]);
        const x2 = x1 + dx;
        const y2 = y1 + m * dx;
        return {
          id: `exam_gen_ch23_${rng.int(10000, 99999)}`,
          chapterId: 23,
          unitId: 8,
          title: 'Finding Missing Coordinate Given Slope of Line',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `The straight line joining $A(${x1}, ${y1})$ and $B(k, ${y2})$ has slope **$m = ${m}$**. Find the value of $k$.`,
          expectedAnswer: `${x2}`,
          hintLadder: {
            hint1Concept: 'Use the slope formula $m = \\frac{y_2 - y_1}{x_2 - x_1}$.',
            hint2Formula: `$\\frac{${y2} - (${y1})}{k - (${x1})} = ${m}$.`,
            hint3Step: `Solve $k - (${x1}) = \\frac{${y2 - y1}}{${m}} = ${dx}$.`,
          },
          solution: {
            steps: [
              { step: `$m = \\frac{${y2} - (${y1})}{k - (${x1})} = ${m} \\implies ${y2 - y1} = ${m}(k - (${x1}))$.`, markTag: '[2m]' },
              { step: `$k - (${x1}) = ${dx} \\implies k = ${x2}$.`, markTag: '[1m]' },
            ],
            finalAnswer: `${x2}`,
          },
          isGenerated: true,
        };
      }
      if (k === 1) {
        const b = rng.choice([2, 3, 4]);
        const m = rng.choice([-3, -2, 2, 3]);
        const c = rng.choice([-5, -2, 3, 4]);
        const A = -m * b;
        const B = b;
        const C = -c * b;
        return {
          id: `exam_gen_ch23_${rng.int(10000, 99999)}`,
          chapterId: 23,
          unitId: 8,
          title: 'Slope and Y-Intercept from General Linear Form',
          type: 'multi_part',
          difficulty: 'Standard',
          marks: 3,
          prompt: `Convert the linear equation $${A}x ${B >= 0 ? '+ ' + B : '- ' + Math.abs(B)}y ${C >= 0 ? '+ ' + C : '- ' + Math.abs(C)} = 0$ into slope-intercept form $y = mx + c$, and state **(i) slope $m$** and **(ii) y-intercept $c$**.`,
          subParts: [
            { id: 'm', partLabel: '(i)', prompt: 'Slope m', expectedAnswer: `${m}`, marks: 1.5 },
            { id: 'c', partLabel: '(ii)', prompt: 'Y-intercept c', expectedAnswer: `${c}`, marks: 1.5 },
          ],
          hintLadder: {
            hint1Concept: 'Isolate $y$ on the left-hand side and divide every term by the coefficient of $y$.',
            hint2Formula: `$${B}y = ${-A}x ${-C >= 0 ? '+ ' + -C : '- ' + Math.abs(-C)}$.`,
            hint3Step: `$y = ${m}x ${c >= 0 ? '+ ' + c : '- ' + Math.abs(c)}$.`,
          },
          solution: {
            steps: [
              { step: `$${B}y = ${-A}x ${-C >= 0 ? '+ ' + -C : '- ' + Math.abs(-C)}$.`, markTag: '[1.5m]' },
              { step: `Divide by ${B}: $y = ${m}x ${c >= 0 ? '+ ' + c : '- ' + Math.abs(c)}$, so $m = ${m}$ and $c = ${c}$.`, markTag: '[1.5m]' },
            ],
            finalAnswer: `m = ${m}, c = ${c}`,
          },
          isGenerated: true,
        };
      }
      if (k === 2) {
        const a = rng.choice([2, 3, 4, 5]);
        const b = rng.choice([2, 3, 4]);
        const kMult = rng.choice([2, 3]);
        const c = a * b * kMult;
        const xInt = c / a; // b * kMult
        const yInt = c / b; // a * kMult
        const area = 0.5 * xInt * yInt;
        return {
          id: `exam_gen_ch23_${rng.int(10000, 99999)}`,
          chapterId: 23,
          unitId: 8,
          title: 'Triangle Area Between Line and Coordinate Axes',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `Find the **area of the triangle** (in sq. units) formed by the straight line $${a}x + ${b}y = ${c}$ and the two coordinate axes.`,
          expectedAnswer: `${area}`,
          hintLadder: {
            hint1Concept: 'Find the x-intercept (put $y = 0$) and y-intercept (put $x = 0$) to get base and height of the right triangle at the origin.',
            hint2Formula: `$x$-intercept $= \\frac{${c}}{${a}} = ${xInt}$, $y$-intercept $= \\frac{${c}}{${b}} = ${yInt}$.`,
            hint3Step: `$\\text{Area} = \\frac{1}{2} \\times ${xInt} \\times ${yInt}$.`,
          },
          solution: {
            steps: [
              { step: `Put $y = 0 \\implies x = ${xInt}$ (base); put $x = 0 \\implies y = ${yInt}$ (height).`, markTag: '[2m]' },
              { step: `Area $= \\frac{1}{2} \\times ${xInt} \\times ${yInt} = ${area}$ sq. units.`, markTag: '[2m]' },
            ],
            finalAnswer: `${area} sq. units`,
          },
          isGenerated: true,
        };
      }
      if (k === 3) {
        const x1 = rng.choice([-2, -1, 1]);
        const y1 = rng.choice([1, 2, 3]);
        const m = rng.choice([2, 3, -2]);
        const x2 = x1 + rng.choice([2, 3]);
        const y2 = y1 + m * (x2 - x1);
        const x3 = x2 + rng.choice([2, 4]);
        const y3 = y2 + m * (x3 - x2);
        return {
          id: `exam_gen_ch23_${rng.int(10000, 99999)}`,
          chapterId: 23,
          unitId: 8,
          title: 'Collinearity Parameter Using Slope Equality',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `If the points $P(${x1}, ${y1})$, $Q(${x2}, ${y2})$, and $R(${x3}, k)$ are **collinear**, find the value of $k$ using slopes.`,
          expectedAnswer: `${y3}`,
          hintLadder: {
            hint1Concept: 'Three points are collinear if and only if $\\text{Slope}(PQ) = \\text{Slope}(QR)$.',
            hint2Formula: `$\\text{Slope}(PQ) = \\frac{${y2} - (${y1})}{${x2} - (${x1})} = ${m}$.`,
            hint3Step: `Equate $\\frac{k - (${y2})}{${x3} - ${x2}} = ${m}$.`,
          },
          solution: {
            steps: [
              { step: `Slope of $PQ = \\frac{${y2 - y1}}{${x2 - x1}} = ${m}$.`, markTag: '[2m]' },
              { step: `Since $P, Q, R$ are collinear: $\\frac{k - (${y2})}{${x3 - x2}} = ${m} \\implies k = ${y3}$.`, markTag: '[2m]' },
            ],
            finalAnswer: `${y3}`,
          },
          isGenerated: true,
        };
      }
      const quad = rng.choice([
        { name: 'II', sx: -1, sy: 1 },
        { name: 'IV', sx: 1, sy: -1 },
      ]);
      const distY = rng.int(3, 8);
      const distX = rng.int(4, 9);
      const px = quad.sx * distY;
      const py = quad.sy * distX;
      return {
        id: `exam_gen_ch23_${rng.int(10000, 99999)}`,
        chapterId: 23,
        unitId: 8,
        title: 'Coordinates from Axis Distances and Quadrant',
        type: 'numerical',
        difficulty: 'Standard',
        marks: 3,
        prompt: `A point $P(x, y)$ lies in **Quadrant ${quad.name}**. Its perpendicular distance from the Y-axis is **${distY} units** and from the X-axis is **${distX} units**. Evaluate $x - y$.`,
        expectedAnswer: `${px - py}`,
        hintLadder: {
          hint1Concept: 'Distance from Y-axis gives $|x|$ and distance from X-axis gives $|y|$. Apply quadrant signs.',
          hint2Formula: `In Quadrant ${quad.name}, $x = ${px}$ and $y = ${py}$.`,
          hint3Step: `Compute $${px} - (${py})$.`,
        },
        solution: {
          steps: [
            { step: `In Quadrant ${quad.name}: abscissa $x = ${px}$ (distance ${distY} from Y-axis), ordinate $y = ${py}$ (distance ${distX} from X-axis).`, markTag: '[2m]' },
            { step: `$x - y = ${px} - (${py}) = ${px - py}$.`, markTag: '[1m]' },
          ],
          finalAnswer: `${px - py}`,
        },
        isGenerated: true,
      };
    }

    case 24: {
      const k = pick(5);
      if (k === 0) {
        const y0 = rng.choice([2, 3, 4]);
        const c1 = rng.int(-3, 2);
        const c2 = c1 + 2 * y0;
        // L1: x - y = c1 (cuts X-axis at c1), L2: x + y = c2 (cuts X-axis at c2). Int = ((c1+c2)/2, y0), base = c2-c1 = 2*y0 -> Area = y0^2
        const area = y0 * y0;
        return {
          id: `exam_gen_ch24_${rng.int(10000, 99999)}`,
          chapterId: 24,
          unitId: 8,
          title: 'Area Enclosed by Two Linear Graphs & X-axis',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `Consider the simultaneous linear graphs $x - y = ${c1}$ and $x + y = ${c2}$.\nFind the **area of the triangle** (in sq. units) bounded by these two lines and the **X-axis**.`,
          expectedAnswer: `${area}`,
          hintLadder: {
            hint1Concept: 'Solve the system simultaneously for intersection $(x_0, y_0)$ (height $= |y_0|$), and find both X-intercepts (put $y=0$) for the base.',
            hint2Formula: `Intersection is $(${(c1 + c2) / 2}, ${y0})$. X-intercepts are $(${c1}, 0)$ and $(${c2}, 0)$.`,
            hint3Step: `Base $= ${c2} - (${c1}) = ${c2 - c1}$, Height $= ${y0}$. Compute $\\frac{1}{2} \\times \\text{Base} \\times \\text{Height}$.`,
          },
          solution: {
            steps: [
              { step: `Adding equations gives $2x = ${c1 + c2} \\implies x = ${(c1 + c2) / 2}, y = ${y0}$ (triangle height $= ${y0}$).`, markTag: '[2m]' },
              { step: `X-intercepts at $y=0$: $x_1 = ${c1}, x_2 = ${c2} \\implies$ Base $= ${c2 - c1}$.`, markTag: '[1m]' },
              { step: `Area $= \\frac{1}{2} \\times ${c2 - c1} \\times ${y0} = ${area}$ sq. units.`, markTag: '[1m]' },
            ],
            finalAnswer: `${area} sq. units`,
          },
          isGenerated: true,
        };
      }
      if (k === 1) {
        const x0 = rng.int(2, 6);
        const y0 = rng.int(3, 8);
        const m = rng.choice([2, 3, -2]);
        const cLine = y0 - m * x0;
        // System: x + y = x0+y0 and 2x - y = 2x0 - y0
        const s1 = x0 + y0;
        const s2 = 2 * x0 - y0;
        return {
          id: `exam_gen_ch24_${rng.int(10000, 99999)}`,
          chapterId: 24,
          unitId: 8,
          title: 'Finding Line Slope Passing Through Graph Intersection',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `The graphs of $x + y = ${s1}$ and $2x - y = ${s2}$ intersect at a unique point $P(x_0, y_0)$. If point $P$ also lies on the line $y = mx ${cLine >= 0 ? '+ ' + cLine : '- ' + Math.abs(cLine)}$, find the value of $m$.`,
          expectedAnswer: `${m}`,
          hintLadder: {
            hint1Concept: 'Solve the simultaneous equations to find $(x_0, y_0)$, then substitute into $y = mx + c$.',
            hint2Formula: `Adding the equations: $3x = ${s1 + s2} \\implies x_0 = ${x0}, y_0 = ${y0}$.`,
            hint3Step: `Substitute into $${y0} = ${x0}m ${cLine >= 0 ? '+ ' + cLine : '- ' + Math.abs(cLine)}$.`,
          },
          solution: {
            steps: [
              { step: `$3x_0 = ${s1 + s2} \\implies x_0 = ${x0}$ and $y_0 = ${s1} - ${x0} = ${y0}$.`, markTag: '[1.5m]' },
              { step: `$${y0} = m(${x0}) ${cLine >= 0 ? '+ ' + cLine : '- ' + Math.abs(cLine)} \\implies ${x0}m = ${y0 - cLine} \\implies m = ${m}$.`, markTag: '[1.5m]' },
            ],
            finalAnswer: `${m}`,
          },
          isGenerated: true,
        };
      }
      if (k === 2) {
        const x0 = rng.choice([2, 4, 6]);
        const yInt1 = rng.choice([5, 6, 8]);
        const yInt2 = rng.choice([-4, -2, 0]);
        const y0 = yInt1 - x0; // L1: x + y = yInt1
        const c2 = y0 + 2 * x0; // wait make L2 pass (0, yInt2) and (x0, y0)
        // L2: (y0 - yInt2)x - x0*y = -x0*yInt2? Simpler: pick slope m1 = -1 (x+y=yInt1) and slope m2 = 2 (y - 2x = yInt2)!
        // Wait then x0+y0=yInt1 and y0 = 2x0 + yInt2 => 3x0 = yInt1 - yInt2! Make yInt1 - yInt2 multiple of 3!
        const y1 = 6 + rng.choice([0, 3, 6]);
        const y2 = rng.choice([-3, 0, 3]);
        const xInt = (y1 - y2) / 3;
        const baseY = y1 - y2;
        const area = 0.5 * baseY * xInt;
        void x0;
        void yInt1;
        void yInt2;
        void y0;
        void c2;
        return {
          id: `exam_gen_ch24_${rng.int(10000, 99999)}`,
          chapterId: 24,
          unitId: 8,
          title: 'Area Enclosed by Two Linear Graphs & Y-axis',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `Determine the **area of the triangle** (in sq. units) bounded by the lines $x + y = ${y1}$, $2x - y = ${-y2}$, and the **Y-axis** ($x = 0$).`,
          expectedAnswer: `${area}`,
          hintLadder: {
            hint1Concept: 'Solve the system to find intersection $(x_0, y_0)$ (height $= |x_0|$), and find both Y-intercepts ($x=0$) for base along Y-axis.',
            hint2Formula: `Y-intercepts: $(0, ${y1})$ and $(0, ${y2})$, so Base $= |${y1} - (${y2})| = ${baseY}$.`,
            hint3Step: `Adding equations gives $3x_0 = ${y1 - y2} \\implies x_0 = ${xInt}$. Compute $\\frac{1}{2} \\times ${baseY} \\times ${xInt}$.`,
          },
          solution: {
            steps: [
              { step: `At $x=0$, $y_1 = ${y1}$ and $y_2 = ${y2} \\implies$ Base on Y-axis $= ${baseY}$.`, markTag: '[1.5m]' },
              { step: `Adding equations: $3x_0 = ${y1 - y2} \\implies x_0 = ${xInt}$ (height $= ${xInt}$).`, markTag: '[1.5m]' },
              { step: `Area $= \\frac{1}{2} \\times ${baseY} \\times ${xInt} = ${area}$ sq. units.`, markTag: '[1m]' },
            ],
            finalAnswer: `${area} sq. units`,
          },
          isGenerated: true,
        };
      }
      if (k === 3) {
        // Line x/p + y/q = 1 => qx + py = pq. Lines y=0, y=k (<q), x=0 form a trapezium!
        const p = rng.choice([6, 8, 10]);
        const q = rng.choice([4, 6]);
        const yTop = q / 2;
        const xTop = p / 2;
        const trapArea = 0.5 * (p + xTop) * yTop;
        return {
          id: `exam_gen_ch24_${rng.int(10000, 99999)}`,
          chapterId: 24,
          unitId: 8,
          title: 'Trapezium Area Enclosed by Slanted Line, Axes & y = k',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `Find the **area of the trapezium** bounded by the lines $${q}x + ${p}y = ${p * q}$, $x = 0$, $y = 0$, and $y = ${yTop}$ (in sq. units).`,
          expectedAnswer: `${trapArea}`,
          hintLadder: {
            hint1Concept: `Find x-values along the bottom edge ($y=0$) and top edge ($y=${yTop}$) to obtain the parallel sides of the trapezium.`,
            hint2Formula: `At $y=0$, $x_{\\text{bot}} = ${p}$; at $y=${yTop}$, $x_{\\text{top}} = ${xTop}$; height $= ${yTop}$.`,
            hint3Step: `Area $= \\frac{1}{2}(${p} + ${xTop}) \\times ${yTop}$.`,
          },
          solution: {
            steps: [
              { step: `Bottom parallel side ($y=0$): $x = ${p}$. Top parallel side ($y=${yTop}$): $${q}x = ${p * q - p * yTop} \\implies x = ${xTop}$.`, markTag: '[2m]' },
              { step: `Trapezium Area $= \\frac{1}{2}(${p} + ${xTop}) \\times ${yTop} = ${trapArea}$ sq. units.`, markTag: '[2m]' },
            ],
            finalAnswer: `${trapArea} sq. units`,
          },
          isGenerated: true,
        };
      }
      const a = rng.choice([2, 3]);
      const b = rng.choice([3, 4, 5]);
      const c = a * 2 + b * 1;
      // Point 1: (2, 1), Point 2: (2+b, 1-a)
      const x1 = 2, y1 = 1;
      const x2 = 2 + b, y2 = 1 - a;
      return {
        id: `exam_gen_ch24_${rng.int(10000, 99999)}`,
        chapterId: 24,
        unitId: 8,
        title: 'Finding Linear Coefficients from Two Graph Points',
        type: 'multi_part',
        difficulty: 'Standard',
        marks: 4,
        prompt: `The straight-line graph of $ax + by = ${c}$ passes through the points $(${x1}, ${y1})$ and $(${x2}, ${y2})$.\nFind the values of **(i) $a$** and **(ii) $b$**.`,
        subParts: [
          { id: 'a', partLabel: '(i)', prompt: 'Value of a', expectedAnswer: `${a}`, marks: 2 },
          { id: 'b', partLabel: '(ii)', prompt: 'Value of b', expectedAnswer: `${b}`, marks: 2 },
        ],
        hintLadder: {
          hint1Concept: `Substitute both points into $ax + by = ${c}$ to obtain two simultaneous linear equations in $a$ and $b$.`,
          hint2Formula: `$${x1}a + ${y1}b = ${c}$ and $${x2}a ${y2 >= 0 ? '+ ' + y2 : '- ' + Math.abs(y2)}b = ${c}$.`,
          hint3Step: `Solve by elimination for $a$ and $b$.`,
        },
        solution: {
          steps: [
            { step: `Substituting $(${x1}, ${y1})$ gives $2a + b = ${c}$; substituting $(${x2}, ${y2})$ gives $${x2}a ${y2 >= 0 ? '+ ' + y2 : '- ' + Math.abs(y2)}b = ${c}$.`, markTag: '[2m]' },
            { step: `Solving simultaneously yields $a = ${a}, b = ${b}$.`, markTag: '[2m]' },
          ],
          finalAnswer: `a = ${a}, b = ${b}`,
        },
        isGenerated: true,
      };
    }

    case 25: {
      const k = pick(5);
      if (k === 0) {
        const tri = rng.choice([
          { dx: 3, dy: 4, d: 5 },
          { dx: 6, dy: 8, d: 10 },
          { dx: 5, dy: 12, d: 13 },
        ]);
        const x1 = rng.int(1, 5);
        const y1 = 2; // guarantees y1 - dy < 0 < y1 + dy since dy >= 4
        const x2 = x1 + tri.dx;
        const posK = y1 + tri.dy;
        return {
          id: `exam_gen_ch25_${rng.int(10000, 99999)}`,
          chapterId: 25,
          unitId: 8,
          title: 'Finding Positive Coordinate from Given Distance',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `The distance between points $P(${x1}, ${y1})$ and $Q(${x2}, k)$ is **${tri.d} units**. Find the **positive value** of $k$.`,
          expectedAnswer: `${posK}`,
          hintLadder: {
            hint1Concept: 'Use squared distance $PQ^2 = (x_2 - x_1)^2 + (k - y_1)^2 = d^2$.',
            hint2Formula: `$${tri.dx}^2 + (k - ${y1})^2 = ${tri.d}^2 \\implies (k - ${y1})^2 = ${tri.dy ** 2}$.`,
            hint3Step: `$k - ${y1} = \\pm ${tri.dy}$; take the positive solution.`,
          },
          solution: {
            steps: [
              { step: `$(${x2} - ${x1})^2 + (k - ${y1})^2 = ${tri.d}^2 \\implies ${tri.dx ** 2} + (k - ${y1})^2 = ${tri.d ** 2}$.`, markTag: '[2m]' },
              { step: `$(k - ${y1})^2 = ${tri.dy ** 2} \\implies k = ${y1} \\pm ${tri.dy} = ${posK}$ or ${y1 - tri.dy}. Positive value: $k = ${posK}$.`, markTag: '[2m]' },
            ],
            finalAnswer: `${posK}`,
          },
          isGenerated: true,
        };
      }
      if (k === 1) {
        // Point P(0, y) equidistant from A(x1, y1) and B(x2, y2).
        // Let's pick P(0, y0) directly and construct A, B at equal distance r from P(0, y0) with distinct coordinates!
        const y0 = rng.choice([2, 3, -2, 4, 5]);
        // Circle around (0, y0) of radius 5: A = (3, y0+4), B = (-4, y0-3) -> equidistant! Check x1 != +-x2 and y1 != y2 so equation y1 - y2 != 0!
        const ax = 3, ay = y0 + 4;
        const bx = -4, by = y0 - 3;
        return {
          id: `exam_gen_ch25_${rng.int(10000, 99999)}`,
          chapterId: 25,
          unitId: 8,
          title: 'Finding Point on Y-Axis Equidistant from Two Points',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `Find the **ordinate $y$** of the point $P(0, y)$ on the Y-axis which is **equidistant** from $A(${ax}, ${ay})$ and $B(${bx}, ${by})$.`,
          expectedAnswer: `${y0}`,
          hintLadder: {
            hint1Concept: 'Let the point on Y-axis be $P(0, y)$ and equate $PA^2 = PB^2$.',
            hint2Formula: `$(0 - ${ax})^2 + (y - (${ay}))^2 = (0 - (${bx}))^2 + (y - (${by}))^2$.`,
            hint3Step: `Cancel $y^2$ on both sides and solve the resulting linear equation for $y$.`,
          },
          solution: {
            steps: [
              { step: `$PA^2 = ${ax ** 2} + (y - (${ay}))^2$, $PB^2 = ${bx ** 2} + (y - (${by}))^2$.`, markTag: '[2m]' },
              { step: `Equating and simplifying gives $${2 * (ay - by)}y = ${2 * (ay - by) * y0} \\implies y = ${y0}$.`, markTag: '[2m]' },
            ],
            finalAnswer: `(0, ${y0}) => y = ${y0}`,
          },
          isGenerated: true,
        };
      }
      if (k === 2) {
        const tri = rng.choice([
          { w: 6, h: 8, r: 5 },
          { w: 12, h: 16, r: 10 },
          { w: 10, h: 24, r: 13 },
        ]);
        const px = rng.int(-2, 3);
        const py = rng.int(-2, 3);
        return {
          id: `exam_gen_ch25_${rng.int(10000, 99999)}`,
          chapterId: 25,
          unitId: 8,
          title: 'Right Triangle Circumradius via Distance Formula',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `Using the distance formula on $A(${px}, ${py})$, $B(${px + tri.w}, ${py})$, and $C(${px}, ${py + tri.h})$, verify that $\\triangle ABC$ is right-angled and find its **circumradius** (in units).`,
          expectedAnswer: `${tri.r}`,
          hintLadder: {
            hint1Concept: 'Compute $AB^2, BC^2, AC^2$. In a right triangle, the circumcentre is the midpoint of the hypotenuse, so circumradius $= \\frac{1}{2}$ (hypotenuse).',
            hint2Formula: `$AB = ${tri.w}, AC = ${tri.h} \\implies BC = \\sqrt{${tri.w}^2 + ${tri.h}^2} = ${2 * tri.r}$.`,
            hint3Step: `Circumradius $= \\frac{1}{2} BC = ${tri.r}$ units.`,
          },
          solution: {
            steps: [
              { step: `$AB^2 = ${tri.w ** 2}$, $AC^2 = ${tri.h ** 2}$, $BC^2 = ${tri.w}^2 + ${tri.h}^2 = ${(2 * tri.r) ** 2} = AB^2 + AC^2$.`, markTag: '[2m]' },
              { step: `Hypotenuse $BC = ${2 * tri.r} \\implies$ Circumradius $= \\frac{${2 * tri.r}}{2} = ${tri.r}$ units.`, markTag: '[2m]' },
            ],
            finalAnswer: `${tri.r} units`,
          },
          isGenerated: true,
        };
      }
      if (k === 3) {
        const tri = rng.choice([
          { w: 3, h: 4, hyp: 5 },
          { w: 6, h: 8, hyp: 10 },
          { w: 5, h: 12, hyp: 13 },
        ]);
        const tx = rng.int(-3, 4);
        const ty = rng.int(-2, 5);
        const perim = tri.w + tri.h + tri.hyp;
        return {
          id: `exam_gen_ch25_${rng.int(10000, 99999)}`,
          chapterId: 25,
          unitId: 8,
          title: 'Perimeter of Coordinate Triangle by Distance Formula',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `A triangle has vertices $A(${tx}, ${ty})$, $B(${tx + tri.w}, ${ty})$, and $C(${tx}, ${ty + tri.h})$. Find the **perimeter of $\\triangle ABC$** using the distance formula.`,
          expectedAnswer: `${perim}`,
          hintLadder: {
            hint1Concept: 'Calculate lengths $AB, BC,$ and $CA$ using $\\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$.',
            hint2Formula: `$AB = ${tri.w}$, $CA = ${tri.h}$, $BC = \\sqrt{${tri.w}^2 + ${tri.h}^2} = ${tri.hyp}$.`,
            hint3Step: `Perimeter $= ${tri.w} + ${tri.h} + ${tri.hyp}$.`,
          },
          solution: {
            steps: [
              { step: `$AB = ${tri.w}, CA = ${tri.h}$, and $BC = \\sqrt{${tri.w}^2 + ${tri.h}^2} = ${tri.hyp}$.`, markTag: '[2m]' },
              { step: `Perimeter $= ${tri.w} + ${tri.h} + ${tri.hyp} = ${perim}$ units.`, markTag: '[1m]' },
            ],
            finalAnswer: `${perim} units`,
          },
          isGenerated: true,
        };
      }
      const stepTri = rng.choice([
        { dx: 3, dy: 4, s: 5 },
        { dx: 4, dy: 3, s: 5 },
        { dx: 5, dy: 12, s: 13 },
      ]);
      const p = rng.choice([1, 2]);
      const q = rng.choice([1, 2, 3]);
      const ax = rng.int(-3, 2);
      const ay = rng.int(-2, 3);
      const bx = ax + p * stepTri.dx;
      const by = ay + p * stepTri.dy;
      const cx = bx + q * stepTri.dx;
      const cy = by + q * stepTri.dy;
      const acLen = (p + q) * stepTri.s;
      return {
        id: `exam_gen_ch25_${rng.int(10000, 99999)}`,
        chapterId: 25,
        unitId: 8,
        title: 'Collinear Segment Distance Addition Verification',
        type: 'numerical',
        difficulty: 'Standard',
        marks: 3,
        prompt: `Three collinear points are $A(${ax}, ${ay})$, $B(${bx}, ${by})$, and $C(${cx}, ${cy})$ with $B$ lying between $A$ and $C$. Calculate total distance $AB + BC = AC$.`,
        expectedAnswer: `${acLen}`,
        hintLadder: {
          hint1Concept: 'Find $AB$ and $BC$ individually using the distance formula and verify $AB + BC = AC$.',
          hint2Formula: `$AB = ${p * stepTri.s}$ units and $BC = ${q * stepTri.s}$ units.`,
          hint3Step: `Total distance $AC = ${p * stepTri.s} + ${q * stepTri.s}$.`,
        },
        solution: {
          steps: [
            { step: `$AB = ${p * stepTri.s}$, $BC = ${q * stepTri.s}$.`, markTag: '[2m]' },
            { step: `$AC = ${p * stepTri.s} + ${q * stepTri.s} = ${acLen}$ units.`, markTag: '[1m]' },
          ],
          finalAnswer: `${acLen} units`,
        },
        isGenerated: true,
      };
    }

    default:
      throw new Error(`Unsupported unit5to8 exam chapterId: ${chapterId}`);
  }
}
