import { Question } from '../../types/curriculum';
import { createRNG } from '../../engine/rng';

export function generateUnit1to3ExamQuestion(chapterId: number, seed?: number, slot?: number): Question {
  const rng = createRNG(seed);
  const pick = (n: number) => (slot !== undefined ? ((slot % n) + n) % n : rng.int(0, n - 1));

  switch (chapterId) {
    case 1: {
      const k = pick(5);
      if (k === 0) {
        const b = rng.choice([2, 3, 5]);
        const diff = rng.choice([1, 2]);
        const a = b + diff;
        const num = 2 * (a + b);
        const den = a - b;
        const val = num / den;
        return {
          id: `exam_gen_ch01_${rng.int(10000, 99999)}`,
          chapterId: 1,
          unitId: 1,
          title: 'Sum of Conjugate Surd Fractions',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `Simplify cleanly by rationalising denominators:\n$$\\frac{\\sqrt{${a}} + \\sqrt{${b}}}{\\sqrt{${a}} - \\sqrt{${b}}} + \\frac{\\sqrt{${a}} - \\sqrt{${b}}}{\\sqrt{${a}} + \\sqrt{${b}}}$$`,
          expectedAnswer: `${val}`,
          hintLadder: {
            hint1Concept: 'Combine both conjugate fractions over a common denominator $(\\sqrt{a}-\\sqrt{b})(\\sqrt{a}+\\sqrt{b})$.',
            hint2Formula: '$\\frac{(\\sqrt{a}+\\sqrt{b})^2 + (\\sqrt{a}-\\sqrt{b})^2}{a - b} = \\frac{2(a+b)}{a-b}$.',
            hint3Step: `Compute $\\frac{2(${a} + ${b})}{${a} - ${b}} = ${val}$.`,
          },
          solution: {
            steps: [
              { step: `Take LCM $(\\sqrt{${a}}-\\sqrt{${b}})(\\sqrt{${a}}+\\sqrt{${b}}) = ${a} - ${b} = ${den}$.`, markTag: '[1m]' },
              { step: `Numerator $= (\\sqrt{${a}}+\\sqrt{${b}})^2 + (\\sqrt{${a}}-\\sqrt{${b}})^2 = 2(${a} + ${b}) = ${num}$.`, markTag: '[2m]' },
              { step: `Result $= \\frac{${num}}{${den}} = ${val}$.`, markTag: '[1m]' },
            ],
            finalAnswer: `${val}`,
          },
          isGenerated: true,
        };
      }
      if (k === 1) {
        const pair = rng.choice([
          { p: 2, q: 3 },
          { p: 3, q: 8 },
          { p: 4, q: 15 },
          { p: 5, q: 24 },
        ]);
        const ans = 4 * pair.p * pair.p - 2;
        return {
          id: `exam_gen_ch01_${rng.int(10000, 99999)}`,
          chapterId: 1,
          unitId: 1,
          title: 'Surd Reciprocal Square Evaluation',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `If $x = ${pair.p} + \\sqrt{${pair.q}}$, find the value of $x^2 + \\frac{1}{x^2}$.`,
          expectedAnswer: `${ans}`,
          hintLadder: {
            hint1Concept: 'First rationalise $\\frac{1}{x}$ using the conjugate of $x$.',
            hint2Formula: `Since $${pair.p}^2 - ${pair.q} = 1$, $\\frac{1}{x} = ${pair.p} - \\sqrt{${pair.q}}$, so $x + \\frac{1}{x} = ${2 * pair.p}$.`,
            hint3Step: `Use $x^2 + \\frac{1}{x^2} = (x + \\frac{1}{x})^2 - 2 = (${2 * pair.p})^2 - 2$.`,
          },
          solution: {
            steps: [
              { step: `$\\frac{1}{x} = \\frac{1}{${pair.p}+\\sqrt{${pair.q}}} \\times \\frac{${pair.p}-\\sqrt{${pair.q}}}{${pair.p}-\\sqrt{${pair.q}}} = ${pair.p} - \\sqrt{${pair.q}}$.`, markTag: '[1.5m]' },
              { step: `$x + \\frac{1}{x} = (${pair.p}+\\sqrt{${pair.q}}) + (${pair.p}-\\sqrt{${pair.q}}) = ${2 * pair.p}$.`, markTag: '[1m]' },
              { step: `$x^2 + \\frac{1}{x^2} = (${2 * pair.p})^2 - 2 = ${4 * pair.p * pair.p} - 2 = ${ans}$.`, markTag: '[1.5m]' },
            ],
            finalAnswer: `${ans}`,
          },
          isGenerated: true,
        };
      }
      if (k === 2) {
        const pair = rng.choice([
          { p: 2, q: 3 },
          { p: 3, q: 8 },
          { p: 5, q: 24 },
        ]);
        const sumX = 2 * pair.p;
        const ans = sumX * sumX * sumX - 3 * sumX;
        return {
          id: `exam_gen_ch01_${rng.int(10000, 99999)}`,
          chapterId: 1,
          unitId: 1,
          title: 'Surd Reciprocal Cube Evaluation',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `If $x = ${pair.p} - \\sqrt{${pair.q}}$, find the value of $x^3 + \\frac{1}{x^3}$.`,
          expectedAnswer: `${ans}`,
          hintLadder: {
            hint1Concept: 'Rationalise $\\frac{1}{x}$ first, then add $x + \\frac{1}{x}$.',
            hint2Formula: `$x^3 + \\frac{1}{x^3} = \\left(x + \\frac{1}{x}\\right)^3 - 3\\left(x + \\frac{1}{x}\\right)$.`,
            hint3Step: `$x + \\frac{1}{x} = ${sumX}$, so $x^3 + \\frac{1}{x^3} = ${sumX}^3 - 3(${sumX})$.`,
          },
          solution: {
            steps: [
              { step: `$\\frac{1}{x} = ${pair.p} + \\sqrt{${pair.q}} \\implies x + \\frac{1}{x} = ${sumX}$.`, markTag: '[2m]' },
              { step: `$x^3 + \\frac{1}{x^3} = (${sumX})^3 - 3(${sumX}) = ${sumX ** 3} - ${3 * sumX} = ${ans}$.`, markTag: '[2m]' },
            ],
            finalAnswer: `${ans}`,
          },
          isGenerated: true,
        };
      }
      if (k === 3) {
        const x = rng.choice([3, 5, 7]);
        const c = rng.choice([2, 3]);
        // (c + sqrt(x)) / (c - sqrt(x)) -> denom = c^2 - x
        const denom = c * c - x;
        const aNum = c * c + x;
        const bNum = 2 * c;
        const aVal = aNum / denom;
        const bVal = bNum / denom;
        return {
          id: `exam_gen_ch01_${rng.int(10000, 99999)}`,
          chapterId: 1,
          unitId: 1,
          title: 'Finding Rational Coefficients a and b in Surds',
          type: 'multi_part',
          difficulty: 'Exam',
          marks: 3,
          prompt: `Find rational numbers $a$ and $b$ such that:\n$$\\frac{${c} + \\sqrt{${x}}}{${c} - \\sqrt{${x}}} = a + b\\sqrt{${x}}$$`,
          subParts: [
            { id: 'a', partLabel: 'a =', prompt: 'Value of a', expectedAnswer: `${aNum}/${denom}`, marks: 1.5 },
            { id: 'b', partLabel: 'b =', prompt: 'Value of b', expectedAnswer: `${bNum}/${denom}`, marks: 1.5 },
          ],
          hintLadder: {
            hint1Concept: 'Multiply numerator and denominator by the conjugate of the denominator.',
            hint2Formula: `Denominator $= ${c}^2 - (\\sqrt{${x}})^2 = ${denom}$.`,
            hint3Step: `LHS $= \\frac{${aNum} + ${bNum}\\sqrt{${x}}}{${denom}}$. Equate rational and irrational parts.`,
          },
          solution: {
            steps: [
              { step: `Multiply by $(${c}+\\sqrt{${x}})$: LHS $= \\frac{(${c}+\\sqrt{${x}})^2}{${c}^2 - ${x}} = \\frac{${aNum} + ${bNum}\\sqrt{${x}}}{${denom}}$.`, markTag: '[2m]' },
              { step: `$a = ${Math.abs(aVal) % 1 === 0 ? aVal : `\\frac{${aNum}}{${denom}}`}, \\; b = ${Math.abs(bVal) % 1 === 0 ? bVal : `\\frac{${bNum}}{${denom}}`}$.`, markTag: '[1m]' },
            ],
            finalAnswer: `a = ${aNum}/${denom}, b = ${bNum}/${denom}`,
          },
          isGenerated: true,
        };
      }
      // k === 4
      const b = rng.choice([2, 3, 5, 7]);
      const d = rng.choice([1, 2]);
      const a = b + d;
      const m = rng.choice([2, 4, 6]);
      const val = (2 * m) / d;
      return {
        id: `exam_gen_ch01_${rng.int(10000, 99999)}`,
        chapterId: 1,
        unitId: 1,
        title: 'Difference of Rationalised Surd Pair',
        type: 'numerical',
        difficulty: 'Standard',
        marks: 3,
        prompt: `Simplify:\n$$\\frac{${m}}{\\sqrt{${a}} - \\sqrt{${b}}} + \\frac{${m}}{\\sqrt{${a}} + \\sqrt{${b}}}$$`,
        expectedAnswer: `(${val})*sqrt(${a})`,
        acceptableAnswers: [`${val}*sqrt(${a})`, `${val}\\sqrt{${a}}`],
        hintLadder: {
          hint1Concept: 'Take the common denominator $(\\sqrt{a}-\\sqrt{b})(\\sqrt{a}+\\sqrt{b})$.',
          hint2Formula: `$\\text{Denominator} = ${a} - ${b} = ${d}$.`,
          hint3Step: `Numerator adds the conjugates so $\\sqrt{${b}}$ cancels out.`,
        },
        solution: {
          steps: [
            { step: `Combine fractions: $\\frac{${m}(\\sqrt{${a}}+\\sqrt{${b}}) + ${m}(\\sqrt{${a}}-\\sqrt{${b}})}{${a} - ${b}} = \\frac{${2 * m}\\sqrt{${a}}}{${d}}$.`, markTag: '[2m]' },
            { step: `Simplified value $= ${val}\\sqrt{${a}}$.`, markTag: '[1m]' },
          ],
          finalAnswer: `$${val}\\sqrt{${a}}$`,
        },
        isGenerated: true,
      };
    }

    case 2: {
      const k = pick(5);
      if (k === 0) {
        const P = rng.choice([10000, 12000, 15000, 20000]);
        const r = rng.choice([5, 10]);
        const I1 = (P * r) / 100;
        const I2 = ((P + I1) * r) / 100;
        const I3 = ((P + I1 + I2) * r) / 100;
        const diff = I3 - I1;
        return {
          id: `exam_gen_ch02_${rng.int(10000, 99999)}`,
          chapterId: 2,
          unitId: 2,
          title: 'Difference Between 3rd-Year and 1st-Year CI',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `A sum of ₹${P.toLocaleString()} is invested at ${r}% per annum compound interest, compounded annually.\nUsing the year-by-year method (without formula), calculate the **difference between the compound interest of the third year and the first year**.`,
          expectedAnswer: `${diff}`,
          tolerance: 0.5,
          hintLadder: {
            hint1Concept: 'Compute $I_1, I_2, I_3$ sequentially using the closing amount of each year as the next principal.',
            hint2Formula: `$I_1 = \\frac{${P} \\times ${r}}{100}$, $P_2 = P_1 + I_1$, $P_3 = P_2 + I_2$.`,
            hint3Step: `Subtract $I_1 = ₹${I1}$ from $I_3 = ₹${I3}$.`,
          },
          solution: {
            steps: [
              { step: `Year 1: $I_1 = ₹${I1}$, $A_1 = ₹${P + I1}$.`, markTag: '[1m]' },
              { step: `Year 2: $I_2 = ${r}\\% \\text{ of } ${P + I1} = ₹${I2}$, $A_2 = ₹${P + I1 + I2}$.`, markTag: '[1m]' },
              { step: `Year 3: $I_3 = ${r}\\% \\text{ of } ${P + I1 + I2} = ₹${I3}$. Difference $= ${I3} - ${I1} = ₹${diff}$.`, markTag: '[2m]' },
            ],
            finalAnswer: `₹${diff}`,
          },
          isGenerated: true,
        };
      }
      if (k === 1) {
        const P = rng.choice([8000, 10000, 12000, 20000]);
        const r = rng.choice([5, 8, 10, 12]);
        const I1 = (P * r) / 100;
        const I2 = ((P + I1) * r) / 100;
        return {
          id: `exam_gen_ch02_${rng.int(10000, 99999)}`,
          chapterId: 2,
          unitId: 2,
          title: 'Finding Rate from Two Consecutive Years Interest',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `On a certain sum invested at compound interest (compounded yearly), the interest for the first year is ₹${I1} and the interest for the second year is ₹${I2}.\nFind the **rate of interest per annum** (in %).`,
          expectedAnswer: `${r}`,
          hintLadder: {
            hint1Concept: 'The extra interest in Year 2 ($I_2 - I_1$) is simply 1 year’s interest on Year 1’s interest ($I_1$).',
            hint2Formula: `$r = \\frac{I_2 - I_1}{I_1} \\times 100$.`,
            hint3Step: `$r = \\frac{${I2} - ${I1}}{${I1}} \\times 100 = \\frac{${I2 - I1}}{${I1}} \\times 100$.`,
          },
          solution: {
            steps: [
              { step: `Extra interest in 2nd year $= I_2 - I_1 = ${I2} - ${I1} = ₹${I2 - I1}$.`, markTag: '[1.5m]' },
              { step: `This extra ₹${I2 - I1} is 1 year's interest on $I_1 = ₹${I1}$.`, markTag: '[1m]' },
              { step: `$r = \\frac{${I2 - I1} \\times 100}{${I1} \\times 1} = ${r}\\%$.`, markTag: '[1.5m]' },
            ],
            finalAnswer: `${r}%`,
          },
          isGenerated: true,
        };
      }
      if (k === 2) {
        const P = rng.choice([10000, 15000, 20000]);
        const r1 = 5, r2 = 8, r3 = 10;
        const A1 = P * (1 + r1 / 100);
        const A2 = A1 * (1 + r2 / 100);
        const A3 = Math.round(A2 * (1 + r3 / 100));
        return {
          id: `exam_gen_ch02_${rng.int(10000, 99999)}`,
          chapterId: 2,
          unitId: 2,
          title: '3-Year Successive Varying CI Rates (Without Formula)',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `Meenal invests ₹${P.toLocaleString()} for 3 years at compound interest with rates ${r1}%, ${r2}%, and ${r3}% for the 1st, 2nd, and 3rd years respectively.\nCalculate the **compound interest** earned over the 3 years.`,
          expectedAnswer: `${A3 - P}`,
          tolerance: 1,
          hintLadder: {
            hint1Concept: 'Compute each year’s interest using its specific rate and add to principal.',
            hint2Formula: `$A_1 = P(1+\\frac{${r1}}{100})$, $A_2 = A_1(1+\\frac{${r2}}{100})$, $A_3 = A_2(1+\\frac{${r3}}{100})$.`,
            hint3Step: `Total CI $= A_3 - P = ${A3} - ${P}$.`,
          },
          solution: {
            steps: [
              { step: `Year 1 (${r1}%): $I_1 = ₹${A1 - P}$, $A_1 = ₹${A1}$.`, markTag: '[1m]' },
              { step: `Year 2 (${r2}%): $I_2 = ₹${A2 - A1}$, $A_2 = ₹${A2}$.`, markTag: '[1m]' },
              { step: `Year 3 (${r3}%): $I_3 = ₹${A3 - A2}$, $A_3 = ₹${A3}$. Total CI $= ₹${A3 - P}$.`, markTag: '[2m]' },
            ],
            finalAnswer: `₹${A3 - P}`,
          },
          isGenerated: true,
        };
      }
      if (k === 3) {
        const P = rng.choice([8000, 12000, 16000]);
        const R = rng.choice([10, 20]);
        const rHalf = R / 2;
        const A1 = P + (P * rHalf) / 100;
        const A2 = A1 + (A1 * rHalf) / 100;
        const A3 = A2 + (A2 * rHalf) / 100;
        return {
          id: `exam_gen_ch02_${rng.int(10000, 99999)}`,
          chapterId: 2,
          unitId: 2,
          title: 'Half-Yearly Compounding Stepwise (1.5 Years)',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `Compute the compound interest on ₹${P.toLocaleString()} for $1\\frac{1}{2}$ years at ${R}% per annum, **compounded half-yearly** (step-by-step).`,
          expectedAnswer: `${A3 - P}`,
          tolerance: 1,
          hintLadder: {
            hint1Concept: `When compounded half-yearly, apply half the annual rate (${rHalf}%) every 6 months for 3 periods.`,
            hint2Formula: `Half-yearly rate $= ${rHalf}\\%$, conversions $= 3$.`,
            hint3Step: `Amounts after 6, 12, 18 months: ₹${A1}, ₹${A2}, ₹${A3}.`,
          },
          solution: {
            steps: [
              { step: `Half-yearly rate $= ${rHalf}\\%$ for 3 half-years.`, markTag: '[1m]' },
              { step: `After 1st, 2nd, 3rd half-years: $A_1=₹${A1}, A_2=₹${A2}, A_3=₹${A3}$.`, markTag: '[1.5m]' },
              { step: `CI $= ₹${A3} - ₹${P} = ₹${A3 - P}$.`, markTag: '[0.5m]' },
            ],
            finalAnswer: `₹${A3 - P}`,
          },
          isGenerated: true,
        };
      }
      const P = rng.choice([5000, 10000, 15000]);
      const r = rng.choice([6, 8, 12]);
      const si2 = (P * r * 2) / 100;
      const diff = (P * r * r) / 10000;
      const ci2 = si2 + diff;
      return {
        id: `exam_gen_ch02_${rng.int(10000, 99999)}`,
        chapterId: 2,
        unitId: 2,
        title: 'Total CI from Given 2-Year Simple Interest',
        type: 'numerical',
        difficulty: 'Standard',
        marks: 3,
        prompt: `The simple interest on a sum of ₹${P.toLocaleString()} for 2 years at ${r}% p.a. is ₹${si2}.\nWithout using the compound interest formula, find the **Compound Interest** on the same sum at the same rate for 2 years.`,
        expectedAnswer: `${ci2}`,
        tolerance: 0.5,
        hintLadder: {
          hint1Concept: 'Year 1 SI equals half of the 2-year SI.',
          hint2Formula: `2nd year CI $=$ 1st year interest $+$ ${r}% interest on 1st year’s interest.`,
          hint3Step: `$I_1 = ₹${si2 / 2}$, extra interest $= ${r}\\%$ of ${si2 / 2} $= ₹${diff}$.`,
        },
        solution: {
          steps: [
            { step: `SI for 1 year $= \\frac{${si2}}{2} = ₹${si2 / 2}$.`, markTag: '[1m]' },
            { step: `Extra CI in Year 2 $= \\frac{${si2 / 2} \\times ${r}}{100} = ₹${diff}$.`, markTag: '[1m]' },
            { step: `Total CI $= ${si2} + ${diff} = ₹${ci2}$.`, markTag: '[1m]' },
          ],
          finalAnswer: `₹${ci2}`,
        },
        isGenerated: true,
      };
    }

    case 3: {
      const k = pick(5);
      if (k === 0) {
        const P = rng.choice([10000, 20000, 40000]);
        const r = rng.choice([5, 10]);
        const diff3 = (P * r * r * (300 + r)) / 1000000;
        return {
          id: `exam_gen_ch03_${rng.int(10000, 99999)}`,
          chapterId: 3,
          unitId: 2,
          title: '3-Year CI vs SI Difference Finding Principal',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `The difference between the compound interest and simple interest on a certain sum for **3 years** at ${r}% per annum is ₹${diff3}.\nFind the **Principal**.`,
          expectedAnswer: `${P}`,
          tolerance: 1,
          hintLadder: {
            hint1Concept: 'Express both CI and SI over 3 years in terms of $P$.',
            hint2Formula: '$\\text{CI}_3 - \\text{SI}_3 = P \\cdot \\frac{r^2(300 + r)}{100^3}$.',
            hint3Step: `Substitute $r = ${r}$ and difference $= ₹${diff3}$ to solve for $P$.`,
          },
          solution: {
            steps: [
              { step: `$\\text{CI}_3 - \\text{SI}_3 = P \\cdot \\frac{${r}^2(300+${r})}{100^3} = ₹${diff3}$.`, markTag: '[2m]' },
              { step: `$P = \\frac{${diff3} \\times 10^6}{${r * r * (300 + r)}} = ₹${P}$.`, markTag: '[2m]' },
            ],
            finalAnswer: `₹${P}`,
          },
          isGenerated: true,
        };
      }
      if (k === 1) {
        const P = rng.choice([5000, 8000, 10000]);
        const r = rng.choice([8, 10, 12, 15]);
        const A2 = P * (1 + r / 100) ** 2;
        const A3 = (A2 * (100 + r)) / 100;
        return {
          id: `exam_gen_ch03_${rng.int(10000, 99999)}`,
          chapterId: 3,
          unitId: 2,
          title: 'Rate Percent from Consecutive Compound Amounts',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `A sum of money invested at compound interest amounts to ₹${A2.toFixed(2).replace(/\.00$/, '')} in 2 years and ₹${A3.toFixed(2).replace(/\.00$/, '')} in 3 years.\nFind the **rate of interest per annum** (in %).`,
          expectedAnswer: `${r}`,
          tolerance: 0.1,
          hintLadder: {
            hint1Concept: 'The growth between Year 2 and Year 3 ($A_3 - A_2$) is 1 year’s interest on $A_2$.',
            hint2Formula: `$r = \\frac{A_3 - A_2}{A_2} \\times 100$.`,
            hint3Step: `$r = \\frac{${(A3 - A2).toFixed(2)}}{${A2.toFixed(2)}} \\times 100$.`,
          },
          solution: {
            steps: [
              { step: `Interest in 3rd year $= A_3 - A_2 = ₹${(A3 - A2).toFixed(2)}$.`, markTag: '[1.5m]' },
              { step: `Since 1-year interest on $A_2$ gives $r\\%$: $r = \\frac{${(A3 - A2).toFixed(2)}}{${A2.toFixed(2)}} \\times 100 = ${r}\\%$.`, markTag: '[2.5m]' },
            ],
            finalAnswer: `${r}%`,
          },
          isGenerated: true,
        };
      }
      if (k === 2) {
        const r = rng.choice([10, 20]);
        const oldVal = rng.choice([40000, 50000, 80000]);
        const currentVal = Math.round(oldVal * (1 - r / 100) ** 2);
        return {
          id: `exam_gen_ch03_${rng.int(10000, 99999)}`,
          chapterId: 3,
          unitId: 2,
          title: 'Original Value Back-Calculation After Depreciation',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 3,
          prompt: `The value of a scooter depreciates at ${r}% every year. If its present value is ₹${currentVal.toLocaleString()}, what was its **purchase price 2 years ago**?`,
          expectedAnswer: `${oldVal}`,
          tolerance: 1,
          hintLadder: {
            hint1Concept: 'Use $V_{\\text{present}} = P(1 - r/100)^2$ where $P$ is the value 2 years ago.',
            hint2Formula: `$${currentVal} = P\\left(1 - \\frac{${r}}{100}\\right)^2$.`,
            hint3Step: `$P = \\frac{${currentVal}}{(${(100 - r) / 100})^2}$.`,
          },
          solution: {
            steps: [
              { step: `$${currentVal} = P\\left(\\frac{${100 - r}}{100}\\right)^2 = P \\times ${((100 - r) / 100) ** 2}$.`, markTag: '[1.5m]' },
              { step: `$P = ₹${oldVal}$.`, markTag: '[1.5m]' },
            ],
            finalAnswer: `₹${oldVal}`,
          },
          isGenerated: true,
        };
      }
      if (k === 3) {
        const P = rng.choice([20000, 40000, 80000]);
        const r = 10;
        const annual = P * (1 + r / 100);
        const half = P * (1 + r / 200) ** 2;
        const diff = Math.round((half - annual) * 100) / 100;
        return {
          id: `exam_gen_ch03_${rng.int(10000, 99999)}`,
          chapterId: 3,
          unitId: 2,
          title: 'Half-Yearly vs Annual CI Difference (1 Year)',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `Find the difference between compound interest on ₹${P.toLocaleString()} for 1 year at ${r}% p.a. when compounded **half-yearly** versus **annually**.`,
          expectedAnswer: `${diff}`,
          tolerance: 0.5,
          hintLadder: {
            hint1Concept: 'Annual compounding for 1 year equals simple interest; half-yearly uses 5% for 2 half-years.',
            hint2Formula: `$\\text{Diff} = P(1 + 0.05)^2 - P(1.10)$.`,
            hint3Step: `Half-yearly CI $= ₹${half - P}$, Annual CI $= ₹${annual - P}$.`,
          },
          solution: {
            steps: [
              { step: `Annual CI (1 yr) $= ${r}\\% \\text{ of } ${P} = ₹${annual - P}$.`, markTag: '[1.5m]' },
              { step: `Half-yearly Amount $= ${P}(1.05)^2 = ₹${half} \\implies \\text{CI} = ₹${half - P}$.`, markTag: '[1.5m]' },
              { step: `Difference $= ${(half - P) - (annual - P)} = ₹${diff}$.`, markTag: '[1m]' },
            ],
            finalAnswer: `₹${diff}`,
          },
          isGenerated: true,
        };
      }
      const P = rng.choice([4000, 5000, 8000]);
      const r = 10;
      const n = rng.choice([2, 3]);
      const A = Math.round(P * (1 + r / 100) ** n);
      return {
        id: `exam_gen_ch03_${rng.int(10000, 99999)}`,
        chapterId: 3,
        unitId: 2,
        title: 'Finding Time n in Years from Compound Amount',
        type: 'numerical',
        difficulty: 'Standard',
        marks: 3,
        prompt: `In how many years will ₹${P.toLocaleString()} amount to ₹${A.toLocaleString()} at ${r}% per annum compound interest, compounded annually?`,
        expectedAnswer: `${n}`,
        hintLadder: {
          hint1Concept: 'Substitute $A, P, r$ into $A = P(1 + r/100)^n$ and simplify $\\frac{A}{P}$.',
          hint2Formula: `$\\frac{${A}}{${P}} = \\left(\\frac{11}{10}\\right)^n$.`,
          hint3Step: `Match powers of $\\frac{11}{10}$ on both sides to determine $n$.`,
        },
        solution: {
          steps: [
            { step: `$\\frac{${A}}{${P}} = (1.1)^n = \\left(\\frac{11}{10}\\right)^n$.`, markTag: '[1.5m]' },
            { step: `Since $\\left(\\frac{11}{10}\\right)^{${n}} = ${((11 / 10) ** n).toFixed(3).replace(/0+$/, '')}$, $n = ${n}$ years.`, markTag: '[1.5m]' },
          ],
          finalAnswer: `${n} years`,
        },
        isGenerated: true,
      };
    }

    case 4: {
      const k = pick(5);
      if (k === 0) {
        const m = rng.choice([3, 4, 5]);
        const s2 = m * m - 2;
        const s4 = s2 * s2 - 2;
        return {
          id: `exam_gen_ch04_${rng.int(10000, 99999)}`,
          chapterId: 4,
          unitId: 3,
          title: 'Fourth Power Reciprocal Expansion x^4 + 1/x^4',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `If $x + \\frac{1}{x} = ${m}$, calculate the value of $x^4 + \\frac{1}{x^4}$.`,
          expectedAnswer: `${s4}`,
          hintLadder: {
            hint1Concept: 'Square twice sequentially: first find $x^2 + \\frac{1}{x^2}$, then square again.',
            hint2Formula: `$x^2 + \\frac{1}{x^2} = m^2 - 2$, then $x^4 + \\frac{1}{x^4} = (x^2 + \\frac{1}{x^2})^2 - 2$.`,
            hint3Step: `$x^2 + \\frac{1}{x^2} = ${s2} \\implies x^4 + \\frac{1}{x^4} = ${s2}^2 - 2$.`,
          },
          solution: {
            steps: [
              { step: `Squaring: $x^2 + \\frac{1}{x^2} = ${m}^2 - 2 = ${s2}$.`, markTag: '[2m]' },
              { step: `Squaring again: $x^4 + \\frac{1}{x^4} = ${s2}^2 - 2 = ${s4}$.`, markTag: '[2m]' },
            ],
            finalAnswer: `${s4}`,
          },
          isGenerated: true,
        };
      }
      if (k === 1) {
        const a = rng.intNonZero(-4, 5);
        const b = rng.intNonZero(-4, 5);
        const c = rng.intNonZero(-4, 5);
        const xCoeff = a * b + b * c + c * a;
        return {
          id: `exam_gen_ch04_${rng.int(10000, 99999)}`,
          chapterId: 4,
          unitId: 3,
          title: 'Coefficient of x in Triple Binomial Product',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `Find the **coefficient of $x$** in the expansion of $(x ${a >= 0 ? '+ ' + a : '- ' + Math.abs(a)})(x ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)})(x ${c >= 0 ? '+ ' + c : '- ' + Math.abs(c)})$.`,
          expectedAnswer: `${xCoeff}`,
          hintLadder: {
            hint1Concept: 'Recall $(x+a)(x+b)(x+c) = x^3 + (a+b+c)x^2 + (ab+bc+ca)x + abc$.',
            hint2Formula: `Coefficient of $x$ is $ab + bc + ca$.`,
            hint3Step: `Compute $(${a})(${b}) + (${b})(${c}) + (${c})(${a})$.`,
          },
          solution: {
            steps: [
              { step: `In $(x+a)(x+b)(x+c)$, coeff of $x$ is $ab + bc + ca$.`, markTag: '[1m]' },
              { step: `$(${a})(${b}) + (${b})(${c}) + (${c})(${a}) = ${a * b} + ${b * c} + ${c * a} = ${xCoeff}$.`, markTag: '[2m]' },
            ],
            finalAnswer: `${xCoeff}`,
          },
          isGenerated: true,
        };
      }
      if (k === 2) {
        const S = rng.choice([8, 10, 12, 15]);
        const P = rng.int(10, 30);
        const sq = S * S - 2 * P;
        return {
          id: `exam_gen_ch04_${rng.int(10000, 99999)}`,
          chapterId: 4,
          unitId: 3,
          title: 'Finding a^2 + b^2 + c^2 from Trinomial Identity',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `If $a + b + c = ${S}$ and $ab + bc + ca = ${P}$, find the value of $a^2 + b^2 + c^2$.`,
          expectedAnswer: `${sq}`,
          hintLadder: {
            hint1Concept: 'Apply $(a+b+c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca)$.',
            hint2Formula: `$a^2 + b^2 + c^2 = (a+b+c)^2 - 2(ab + bc + ca)$.`,
            hint3Step: `Compute ${S}^2 - 2(${P}).`,
          },
          solution: {
            steps: [
              { step: `$a^2 + b^2 + c^2 = ${S}^2 - 2(${P}) = ${S * S} - ${2 * P} = ${sq}$.`, markTag: '[3m]' },
            ],
            finalAnswer: `${sq}`,
          },
          isGenerated: true,
        };
      }
      if (k === 3) {
        const diff = rng.choice([3, 4, 5]);
        const prod = rng.choice([4, 6, 8]);
        const cubes = diff ** 3 + 3 * prod * diff;
        return {
          id: `exam_gen_ch04_${rng.int(10000, 99999)}`,
          chapterId: 4,
          unitId: 3,
          title: 'Difference of Cubes Evaluation from (a - b) and ab',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `If $a - b = ${diff}$ and $ab = ${prod}$, find the value of $a^3 - b^3$.`,
          expectedAnswer: `${cubes}`,
          hintLadder: {
            hint1Concept: 'Use $a^3 - b^3 = (a - b)^3 + 3ab(a - b)$.',
            hint2Formula: `Substitute $a - b = ${diff}$ and $ab = ${prod}$.`,
            hint3Step: `$${diff}^3 + 3(${prod})(${diff}) = ${diff ** 3} + ${3 * prod * diff}$.`,
          },
          solution: {
            steps: [
              { step: `$a^3 - b^3 = (a - b)^3 + 3ab(a - b)$.`, markTag: '[1.5m]' },
              { step: `$= (${diff})^3 + 3(${prod})(${diff}) = ${diff ** 3} + ${3 * prod * diff} = ${cubes}$.`, markTag: '[2.5m]' },
            ],
            finalAnswer: `${cubes}`,
          },
          isGenerated: true,
        };
      }
      // k === 4: Given x^2 + 1/x^2 = M (where M + 2 is square), find x^3 + 1/x^3
      const r = rng.choice([3, 4, 5]);
      const M = r * r - 2;
      const ans = r ** 3 - 3 * r;
      return {
        id: `exam_gen_ch04_${rng.int(10000, 99999)}`,
        chapterId: 4,
        unitId: 3,
        title: 'Reciprocal Cube from Given Square x^2 + 1/x^2',
        type: 'numerical',
        difficulty: 'Exam',
        marks: 4,
        prompt: `If $x^2 + \\frac{1}{x^2} = ${M}$ and $x > 0$, find the value of $x^3 + \\frac{1}{x^3}$.`,
        expectedAnswer: `${ans}`,
        hintLadder: {
          hint1Concept: 'First deduce $x + \\frac{1}{x}$ using $(x + \\frac{1}{x})^2 = x^2 + \\frac{1}{x^2} + 2$.',
          hint2Formula: `$x + \\frac{1}{x} = \\sqrt{${M} + 2} = ${r}$.`,
          hint3Step: `Now find $x^3 + \\frac{1}{x^3} = (${r})^3 - 3(${r})$.`,
        },
        solution: {
          steps: [
            { step: `$(x + \\frac{1}{x})^2 = ${M} + 2 = ${r * r} \\implies x + \\frac{1}{x} = ${r}$.`, markTag: '[2m]' },
            { step: `$x^3 + \\frac{1}{x^3} = ${r}^3 - 3(${r}) = ${ans}$.`, markTag: '[2m]' },
          ],
          finalAnswer: `${ans}`,
        },
        isGenerated: true,
      };
    }

    case 5: {
      const k = pick(5);
      if (k === 0) {
        const a = rng.choice([2, 3]);
        const b = rng.choice([1, 2, 5]);
        const c = rng.choice([1, 3]);
        // (ax + b)(x - c) = a x^2 + (b - a*c) x - b*c
        const coefX = b - a * c;
        const cst = -b * c;
        const xTerm = coefX === 0 ? '' : coefX > 0 ? `+ ${coefX === 1 ? '' : coefX}x` : `- ${Math.abs(coefX) === 1 ? '' : Math.abs(coefX)}x`;
        const ans = `(${a}*x + ${b})*(x - ${c})`;
        return {
          id: `exam_gen_ch05_${rng.int(10000, 99999)}`,
          chapterId: 5,
          unitId: 3,
          title: 'Factorising Non-Monic Trinomial ax^2 + bx + c',
          type: 'expression',
          difficulty: 'Standard',
          marks: 3,
          prompt: `Factorise completely:\n$$${a}x^2 ${xTerm} - ${Math.abs(cst)}$$`,
          expectedAnswer: ans,
          acceptableAnswers: [ans, `(${a}x + ${b})(x - ${c})`, `(x - ${c})(${a}x + ${b})`],
          hintLadder: {
            hint1Concept: 'Split the middle term such that the product equals $a \\times c$.',
            hint2Formula: `Product $= ${a} \\times (${cst}) = ${a * cst}$, sum $= ${coefX}$.`,
            hint3Step: `Split middle term as $+ ${b}x - ${a * c}x$.`,
          },
          solution: {
            steps: [
              { step: `$${a}x^2 + ${b}x - ${a * c}x - ${Math.abs(cst)} = x(${a}x + ${b}) - ${c}(${a}x + ${b})$.`, markTag: '[2m]' },
              { step: `$= (${a}x + ${b})(x - ${c})$.`, markTag: '[1m]' },
            ],
            finalAnswer: `$(${a}x + ${b})(x - ${c})$`,
          },
          isGenerated: true,
        };
      }
      if (k === 1) {
        const p = rng.choice([2, 3]);
        const q = rng.choice([3, 4, 5]);
        const expr = `${p ** 3}x^3 + ${q ** 3}y^3`;
        const ans = `(${p}*x + ${q}*y)*(${p * p}*x^2 - ${p * q}*x*y + ${q * q}*y^2)`;
        return {
          id: `exam_gen_ch05_${rng.int(10000, 99999)}`,
          chapterId: 5,
          unitId: 3,
          title: 'Factorising Sum of Two Cubes a^3 + b^3',
          type: 'expression',
          difficulty: 'Standard',
          marks: 3,
          prompt: `Factorise completely using the sum of cubes identity:\n$$${expr}$$`,
          expectedAnswer: ans,
          hintLadder: {
            hint1Concept: 'Write each term as a perfect cube: $(Ax)^3 + (By)^3$.',
            hint2Formula: '$A^3 + B^3 = (A + B)(A^2 - AB + B^2)$.',
            hint3Step: `Here $A = ${p}x$ and $B = ${q}y$.`,
          },
          solution: {
            steps: [
              { step: `$(${p}x)^3 + (${q}y)^3 = (${p}x + ${q}y)(${p * p}x^2 - ${p * q}xy + ${q * q}y^2)$.`, markTag: '[3m]' },
            ],
            finalAnswer: `$(${p}x + ${q}y)(${p * p}x^2 - ${p * q}xy + ${q * q}y^2)$`,
          },
          isGenerated: true,
        };
      }
      if (k === 2) {
        // Difference of squares on grouped trinomial: a^2 - b^2 - 2bc - c^2 = a^2 - (b+c)^2
        return {
          id: `exam_gen_ch05_${rng.int(10000, 99999)}`,
          chapterId: 5,
          unitId: 3,
          title: 'Grouping Four Terms into Difference of Squares',
          type: 'expression',
          difficulty: 'Exam',
          marks: 4,
          prompt: `Factorise completely:\n$$4a^2 - b^2 - 2bc - c^2$$`,
          expectedAnswer: '(2*a - b - c)*(2*a + b + c)',
          hintLadder: {
            hint1Concept: 'Group the last three terms carefully with a negative sign outside.',
            hint2Formula: '$4a^2 - (b^2 + 2bc + c^2) = (2a)^2 - (b + c)^2$.',
            hint3Step: 'Apply $X^2 - Y^2 = (X - Y)(X + Y)$.',
          },
          solution: {
            steps: [
              { step: `Group terms: $4a^2 - (b^2 + 2bc + c^2) = (2a)^2 - (b + c)^2$.`, markTag: '[2m]' },
              { step: `$= (2a - b - c)(2a + b + c)$.`, markTag: '[2m]' },
            ],
            finalAnswer: '$(2a - b - c)(2a + b + c)$',
          },
          isGenerated: true,
        };
      }
      if (k === 3) {
        const cases = [
          {
            m: 3,
            b: -8,
            c: -20,
            ans: '(x + 5)*(x - 2)*(x + 1)*(x + 2)',
            disp: '$(x + 5)(x - 2)(x + 1)(x + 2)$',
            mid: '(u - 10)(u + 2)',
          },
          {
            m: 5,
            b: -2,
            c: -24,
            ans: '(x + 6)*(x - 1)*(x + 4)*(x + 1)',
            disp: '$(x + 6)(x - 1)(x + 4)(x + 1)$',
            mid: '(u - 6)(u + 4)',
          },
          {
            m: 4,
            b: 1,
            c: -12,
            ans: '(x + 3)*(x + 1)*(x + 2)^2',
            disp: '$(x + 3)(x + 1)(x + 2)^2$',
            mid: '(u - 3)(u + 4)',
          },
        ];
        const cs = rng.choice(cases);
        return {
          id: `exam_gen_ch05_${rng.int(10000, 99999)}`,
          chapterId: 5,
          unitId: 3,
          title: 'Substitution Factorisation into Linear Factors',
          type: 'expression',
          difficulty: 'Exam',
          marks: 4,
          prompt: `Factorise completely into linear factors:\n$$(x^2 + ${cs.m}x)^2 ${cs.b >= 0 ? '+ ' + (cs.b === 1 ? '' : cs.b) : '- ' + Math.abs(cs.b)}(x^2 + ${cs.m}x) - ${Math.abs(cs.c)}$$`,
          expectedAnswer: cs.ans,
          hintLadder: {
            hint1Concept: `Substitute $u = x^2 + ${cs.m}x$ to reduce to a quadratic in $u$.`,
            hint2Formula: `$u^2 ${cs.b >= 0 ? '+' : ''}${cs.b}u - ${Math.abs(cs.c)} = ${cs.mid}$.`,
            hint3Step: `Replace $u = x^2 + ${cs.m}x$ and factorise both resulting quadratics.`,
          },
          solution: {
            steps: [
              { step: `Let $u = x^2 + ${cs.m}x$: quadratic becomes $${cs.mid}$.`, markTag: '[2m]' },
              { step: `Substituting back and splitting each quadratic yields ${cs.disp}.`, markTag: '[2m]' },
            ],
            finalAnswer: cs.disp,
          },
          isGenerated: true,
        };
      }
      const p = rng.choice([2, 3]);
      return {
        id: `exam_gen_ch05_${rng.int(10000, 99999)}`,
        chapterId: 5,
        unitId: 3,
        title: 'Mixed Difference of Squares & Cubes Factorisation',
        type: 'expression',
        difficulty: 'Exam',
        marks: 4,
        prompt: `Factorise completely:\n$$x^4 - ${p ** 4}$$`,
        expectedAnswer: `(x - ${p})*(x + ${p})*(x^2 + ${p * p})`,
        hintLadder: {
          hint1Concept: 'Start with $x^4 - p^4 = (x^2)^2 - (p^2)^2$.',
          hint2Formula: `First step: $(x^2 - ${p * p})(x^2 + ${p * p})$.`,
          hint3Step: `Factorise $(x^2 - ${p * p})$ further into $(x - ${p})(x + ${p})$.`,
        },
        solution: {
          steps: [
            { step: `$x^4 - ${p ** 4} = (x^2 - ${p * p})(x^2 + ${p * p})$.`, markTag: '[2m]' },
            { step: `$= (x - ${p})(x + ${p})(x^2 + ${p * p})$.`, markTag: '[2m]' },
          ],
          finalAnswer: `$(x - ${p})(x + ${p})(x^2 + ${p * p})$`,
        },
        isGenerated: true,
      };
    }

    case 6: {
      const k = pick(5);
      if (k === 0) {
        const a = rng.choice([13, 17, 23, 31]);
        const b = rng.choice([11, 19, 29]);
        const x = rng.intNonZero(1, 5);
        const y = rng.intNonZero(1, 5);
        const c1 = a * x + b * y;
        const c2 = b * x + a * y;
        return {
          id: `exam_gen_ch06_${rng.int(10000, 99999)}`,
          chapterId: 6,
          unitId: 3,
          title: 'Symmetric Interchanged Coefficients Linear System',
          type: 'multi_part',
          difficulty: 'Exam',
          marks: 4,
          prompt: `Solve the simultaneous equations:\n$$${a}x + ${b}y = ${c1} \\quad \\text{and} \\quad ${b}x + ${a}y = ${c2}$$`,
          subParts: [
            { id: 'x', partLabel: 'x =', prompt: 'Value of x', expectedAnswer: `${x}`, marks: 2 },
            { id: 'y', partLabel: 'y =', prompt: 'Value of y', expectedAnswer: `${y}`, marks: 2 },
          ],
          hintLadder: {
            hint1Concept: 'When coefficients of $x$ and $y$ are interchanged, first ADD both equations and then SUBTRACT both equations.',
            hint2Formula: `$(${a + b})(x+y) = ${c1 + c2}$ and $(${a - b})(x-y) = ${c1 - c2}$.`,
            hint3Step: `You get $x + y = ${x + y}$ and $x - y = ${x - y}$.`,
          },
          solution: {
            steps: [
              { step: `Adding: $(${a + b})(x+y) = ${c1 + c2} \\implies x + y = ${x + y}$.`, markTag: '[1.5m]' },
              { step: `Subtracting: $(${a - b})(x-y) = ${c1 - c2} \\implies x - y = ${x - y}$.`, markTag: '[1.5m]' },
              { step: `Solving gives $x = ${x}, \\; y = ${y}$.`, markTag: '[1m]' },
            ],
            finalAnswer: `x = ${x}, y = ${y}`,
          },
          isGenerated: true,
        };
      }
      if (k === 1) {
        // Fraction word problem: (n+1)/(d+1) = 1/2 -> 2n + 2 = d + 1 -> d = 2n + 1
        // and (n-1)/(d-1) = 1/3 -> 3n - 3 = d - 1 -> d = 3n - 2 => 2n+1 = 3n-2 => n = 3, d = 7 (wait generalize with shift!)
        const n = rng.choice([4, 5, 7]);
        const d = 2 * n + 1; // (n+1)/(d+1) = (n+1)/(2n+2) = 1/2!
        const s = rng.int(1, n - 1);
        const den2 = d - s;
        const num2 = n - s;
        return {
          id: `exam_gen_ch06_${rng.int(10000, 99999)}`,
          chapterId: 6,
          unitId: 3,
          title: 'Fraction Numerator-Denominator Word Problem',
          type: 'expression',
          difficulty: 'Exam',
          marks: 4,
          prompt: `A fraction becomes $\\frac{1}{2}$ if $1$ is added to both its numerator and denominator. If $${s}$ is subtracted from both its numerator and denominator, it becomes $\\frac{${num2}}{${den2}}$.\nFind the **original fraction** (as \`p/q\`).`,
          expectedAnswer: `${n}/${d}`,
          hintLadder: {
            hint1Concept: 'Let the fraction be $\\frac{x}{y}$. Translate both conditions into linear equations.',
            hint2Formula: `$\\frac{x+1}{y+1} = \\frac{1}{2} \\implies 2x - y = -1$.`,
            hint3Step: `Second condition gives $${den2}x - ${num2}y = ${s * (den2 - num2)}$.`,
          },
          solution: {
            steps: [
              { step: `Let fraction $= \\frac{x}{y}$. Eq (1): $2x - y = -1$.`, markTag: '[1.5m]' },
              { step: `Eq (2): $\\frac{x-${s}}{y-${s}} = \\frac{${num2}}{${den2}}$. Solving both gives $x=${n}, y=${d}$.`, markTag: '[2.5m]' },
            ],
            finalAnswer: `$\\frac{${n}}{${d}}$`,
          },
          isGenerated: true,
        };
      }
      if (k === 2) {
        const boat = rng.choice([8, 10, 12]);
        const stream = rng.choice([2, 3, 4]);
        const u = boat - stream;
        const d = boat + stream;
        const t1 = 2;
        const distUp = u * t1;
        const distDown = d * 1;
        return {
          id: `exam_gen_ch06_${rng.int(10000, 99999)}`,
          chapterId: 6,
          unitId: 3,
          title: 'Upstream & Downstream Boat Speed Problem',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `A boat covers ${distUp} km upstream in ${t1} hours and ${distDown} km downstream in 1 hour.\nFind the **speed of the boat in still water** (in km/h).`,
          expectedAnswer: `${boat}`,
          hintLadder: {
            hint1Concept: 'Let speed in still water be $x$ km/h and stream speed be $y$ km/h.',
            hint2Formula: `Upstream speed $= x - y = \\frac{${distUp}}{${t1}} = ${u}$, Downstream speed $= x + y = ${d}$.`,
            hint3Step: `Add the two equations: $2x = ${u} + ${d}$.`,
          },
          solution: {
            steps: [
              { step: `Upstream speed $x - y = ${u}$, Downstream speed $x + y = ${d}$.`, markTag: '[2m]' },
              { step: `Adding: $2x = ${u + d} \\implies x = ${boat}$ km/h.`, markTag: '[2m]' },
            ],
            finalAnswer: `${boat} km/h`,
          },
          isGenerated: true,
        };
      }
      if (k === 3) {
        const bAge = rng.choice([10, 12, 15, 20]);
        const aAge = bAge * 2 + 10;
        const yrs = 5;
        return {
          id: `exam_gen_ch06_${rng.int(10000, 99999)}`,
          chapterId: 6,
          unitId: 3,
          title: 'Age Word Problem Using Simultaneous Equations',
          type: 'multi_part',
          difficulty: 'Exam',
          marks: 4,
          prompt: `Presently, the sum of ages of parent $A$ and child $B$ is ${aAge + bAge} years. After ${yrs} years, $A$'s age will be ${aAge + yrs} and the difference of their ages is ${aAge - bAge} years.\nFind the present ages of $A$ and $B$.`,
          subParts: [
            { id: 'A', partLabel: 'Age of A =', prompt: 'Present age of A (years)', expectedAnswer: `${aAge}`, marks: 2 },
            { id: 'B', partLabel: 'Age of B =', prompt: 'Present age of B (years)', expectedAnswer: `${bAge}`, marks: 2 },
          ],
          hintLadder: {
            hint1Concept: 'Set up two equations: $A + B = S$ and $A - B = D$.',
            hint2Formula: `$A + B = ${aAge + bAge}$, $A - B = ${aAge - bAge}$.`,
            hint3Step: `Add both equations to get $2A = ${2 * aAge}$.`,
          },
          solution: {
            steps: [
              { step: `$A + B = ${aAge + bAge}$ and $A - B = ${aAge - bAge}$.`, markTag: '[2m]' },
              { step: `Solving gives $A = ${aAge}$ years and $B = ${bAge}$ years.`, markTag: '[2m]' },
            ],
            finalAnswer: `A = ${aAge} yrs, B = ${bAge} yrs`,
          },
          isGenerated: true,
        };
      }
      // Reducible system a/x + b/y = c
      const x = rng.choice([2, 3, 4]);
      const y = rng.choice([3, 5]);
      const c1 = 6 / x + 10 / y;
      const c2 = 12 / x - 5 / y;
      return {
        id: `exam_gen_ch06_${rng.int(10000, 99999)}`,
        chapterId: 6,
        unitId: 3,
        title: 'Reducible Simultaneous Equations 1/x and 1/y',
        type: 'multi_part',
        difficulty: 'Exam',
        marks: 4,
        prompt: `Solve for $x$ and $y$:\n$$\\frac{6}{x} + \\frac{10}{y} = ${c1}, \\quad \\frac{12}{x} - \\frac{5}{y} = ${c2}$$`,
        subParts: [
          { id: 'x', partLabel: 'x =', prompt: 'Value of x', expectedAnswer: `${x}`, marks: 2 },
          { id: 'y', partLabel: 'y =', prompt: 'Value of y', expectedAnswer: `${y}`, marks: 2 },
        ],
        hintLadder: {
          hint1Concept: 'Substitute $u = \\frac{1}{x}$ and $v = \\frac{1}{y}$ to turn into linear equations.',
          hint2Formula: `$6u + 10v = ${c1}$ and $12u - 5v = ${c2}$.`,
          hint3Step: `Multiply the 2nd equation by 2 and add to eliminate $v$.`,
        },
        solution: {
          steps: [
            { step: `Let $u = 1/x, v = 1/y$. Doubling 2nd eq: $24u - 10v = ${2 * c2}$.`, markTag: '[1.5m]' },
            { step: `Adding: $30u = ${c1 + 2 * c2} \\implies u = \\frac{1}{${x}} \\implies x = ${x}, y = ${y}$.`, markTag: '[2.5m]' },
          ],
          finalAnswer: `x = ${x}, y = ${y}`,
        },
        isGenerated: true,
      };
    }

    case 7: {
      const k = pick(5);
      if (k === 0) {
        const a = rng.int(2, 4);
        const b = rng.int(1, 3);
        const c = rng.int(1, 2);
        const N = 2 ** a * 3 ** b * 5 ** c;
        const valNum = 3 ** b;
        const valDen = 2 ** a * 5 ** c;
        return {
          id: `exam_gen_ch07_${rng.int(10000, 99999)}`,
          chapterId: 7,
          unitId: 3,
          title: 'Prime Factor Indices & Negative Power Evaluation',
          type: 'expression',
          difficulty: 'Exam',
          marks: 4,
          prompt: `If $${N} = 2^a \\cdot 3^b \\cdot 5^c$, determine $a, b, c$ and hence find the exact value of $2^{-a} \\cdot 3^b \\cdot 5^{-c}$.`,
          expectedAnswer: `${valNum}/${valDen}`,
          hintLadder: {
            hint1Concept: `Prime factorise $${N}$ into powers of 2, 3, and 5.`,
            hint2Formula: `$${N} = 2^{${a}} \\cdot 3^{${b}} \\cdot 5^{${c}}$.`,
            hint3Step: `Evaluate $\\frac{3^{${b}}}{2^{${a}} \\cdot 5^{${c}}}$.`,
          },
          solution: {
            steps: [
              { step: `Prime factorisation: $${N} = 2^{${a}} \\cdot 3^{${b}} \\cdot 5^{${c}} \\implies a=${a}, b=${b}, c=${c}$.`, markTag: '[2m]' },
              { step: `$2^{-${a}} \\cdot 3^{${b}} \\cdot 5^{-${c}} = \\frac{${valNum}}{${valDen}}$.`, markTag: '[2m]' },
            ],
            finalAnswer: `$\\frac{${valNum}}{${valDen}}$`,
          },
          isGenerated: true,
        };
      }
      if (k === 1) {
        const x = rng.int(1, 4);
        const y = rng.int(1, 3);
        const prod = 2 ** x * 3 ** y;
        return {
          id: `exam_gen_ch07_${rng.int(10000, 99999)}`,
          chapterId: 7,
          unitId: 3,
          title: 'Finding Exponents from Product of Primes',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 3,
          prompt: `Given $2^x \\cdot 3^y = ${prod}$, find the value of $x + y$.`,
          expectedAnswer: `${x + y}`,
          hintLadder: {
            hint1Concept: `Factorise ${prod} into powers of 2 and 3.`,
            hint2Formula: `$${prod} = 2^{${x}} \\times 3^{${y}}$.`,
            hint3Step: `Equate powers: $x = ${x}, y = ${y}$, then add $x + y$.`,
          },
          solution: {
            steps: [
              { step: `$${prod} = 2^{${x}} \\cdot 3^{${y}} \\implies x = ${x}, y = ${y}$.`, markTag: '[2m]' },
              { step: `$x + y = ${x} + ${y} = ${x + y}$.`, markTag: '[1m]' },
            ],
            finalAnswer: `${x + y}`,
          },
          isGenerated: true,
        };
      }
      if (k === 2) {
        // (p/q)^(2x - 1) = (q/p)^(x - 5) => 2x - 1 = -(x - 5) => 3x = 6 => x = 2
        const c = rng.choice([2, 3, 4]);
        // (p/q)^(2x) = (q/p)^(-2*c) => 2x = 2c => x = c
        return {
          id: `exam_gen_ch07_${rng.int(10000, 99999)}`,
          chapterId: 7,
          unitId: 3,
          title: 'Exponential Equation with Inverted Fractional Bases',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `Solve for $x$:\n$$\\left(\\frac{3}{5}\\right)^{2x - 1} = \\left(\\frac{5}{3}\\right)^{x - ${3 * c - 1}}$$`,
          expectedAnswer: `${c}`,
          hintLadder: {
            hint1Concept: 'Invert RHS base using $(b/a)^m = (a/b)^{-m}$ so both bases become $\\frac{3}{5}$.',
            hint2Formula: `$\\left(\\frac{5}{3}\\right)^{x - ${3 * c - 1}} = \\left(\\frac{3}{5}\\right)^{-(x - ${3 * c - 1})}$.`,
            hint3Step: `Equate exponents: $2x - 1 = -x + ${3 * c - 1}$.`,
          },
          solution: {
            steps: [
              { step: `Rewrite RHS with base $3/5$: $(3/5)^{2x - 1} = (3/5)^{${3 * c - 1} - x}$.`, markTag: '[2m]' },
              { step: `Equating exponents: $3x = ${3 * c} \\implies x = ${c}$.`, markTag: '[2m]' },
            ],
            finalAnswer: `${c}`,
          },
          isGenerated: true,
        };
      }
      if (k === 3) {
        const mult = rng.choice([2, 3, 5]);
        const ans = 27 - 16 + mult;
        return {
          id: `exam_gen_ch07_${rng.int(10000, 99999)}`,
          chapterId: 7,
          unitId: 3,
          title: 'Mixed Fractional, Negative, and Zero Exponents',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `Evaluate:\n$$(81)^{3/4} - \\left(\\frac{1}{32}\\right)^{-4/5} + ${mult} \\cdot (2027)^0$$`,
          expectedAnswer: `${ans}`,
          hintLadder: {
            hint1Concept: 'Evaluate each term separately using $a^{p/q}$ and $a^{-n} = (1/a)^n$, $a^0 = 1$.',
            hint2Formula: `$81^{3/4} = 3^3 = 27$, $(1/32)^{-4/5} = 32^{4/5} = 2^4 = 16$.`,
            hint3Step: `$27 - 16 + ${mult}(1) = ${ans}$.`,
          },
          solution: {
            steps: [
              { step: `$(3^4)^{3/4} - (2^5)^{4/5} + ${mult}(1) = 27 - 16 + ${mult} = ${ans}$.`, markTag: '[3m]' },
            ],
            finalAnswer: `${ans}`,
          },
          isGenerated: true,
        };
      }
      const rootExp = rng.choice([2, 3, 4]);
      return {
        id: `exam_gen_ch07_${rng.int(10000, 99999)}`,
        chapterId: 7,
        unitId: 3,
        title: 'Solving 3^(2x) and Power Ratio Equation',
        type: 'numerical',
        difficulty: 'Exam',
        marks: 3,
        prompt: `Solve for $x$:\n$$9^{x + 1} = 27 \\cdot 3^{${rootExp}}$$`,
        expectedAnswer: `${(rootExp + 1) / 2}`,
        hintLadder: {
          hint1Concept: 'Convert every term to base $3$.',
          hint2Formula: `$9^{x+1} = 3^{2x+2}$, and $27 \\cdot 3^{${rootExp}} = 3^3 \\cdot 3^{${rootExp}} = 3^{${3 + rootExp}}$.`,
          hint3Step: `Equate exponents: $2x + 2 = ${3 + rootExp}$.`,
        },
        solution: {
          steps: [
            { step: `$3^{2x+2} = 3^{${3 + rootExp}} \\implies 2x = ${1 + rootExp} \\implies x = ${(rootExp + 1) / 2}$.`, markTag: '[3m]' },
          ],
          finalAnswer: `${(rootExp + 1) / 2}`,
        },
        isGenerated: true,
      };
    }

    case 8:
    default: {
      const k = pick(5);
      if (k === 0) {
        const a = rng.choice([2, 3, 4]);
        const x = a + rng.choice([1, 2, 3]);
        const M = x * x - a * a;
        return {
          id: `exam_gen_ch08_${rng.int(10000, 99999)}`,
          chapterId: 8,
          unitId: 3,
          title: 'Logarithmic Equation Product Law Solver',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `Solve for positive $x$ ($x > ${a}$):\n$$\\log(x + ${a}) + \\log(x - ${a}) = \\log(${M})$$`,
          expectedAnswer: `${x}`,
          hintLadder: {
            hint1Concept: 'Combine LHS using $\\log A + \\log B = \\log(AB)$.',
            hint2Formula: `$\\log((x+${a})(x-${a})) = \\log(x^2 - ${a * a}) = \\log(${M})$.`,
            hint3Step: `Equate arguments: $x^2 - ${a * a} = ${M} \\implies x^2 = ${x * x}$.`,
          },
          solution: {
            steps: [
              { step: `Product law: $\\log(x^2 - ${a * a}) = \\log(${M}) \\implies x^2 = ${x * x}$.`, markTag: '[2m]' },
              { step: `Since $x > 0$, $x = ${x}$.`, markTag: '[2m]' },
            ],
            finalAnswer: `${x}`,
          },
          isGenerated: true,
        };
      }
      if (k === 1) {
        const items = [
          { n: 12, ans: '1.0791', expr: '2\\log 2 + \\log 3' },
          { n: 18, ans: '1.2552', expr: '\\log 2 + 2\\log 3' },
          { n: 24, ans: '1.3801', expr: '3\\log 2 + \\log 3' },
          { n: 36, ans: '1.5562', expr: '2\\log 2 + 2\\log 3' },
        ];
        const it = rng.choice(items);
        return {
          id: `exam_gen_ch08_${rng.int(10000, 99999)}`,
          chapterId: 8,
          unitId: 3,
          title: 'Evaluating Logarithm from Given log 2 and log 3',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `Given $\\log_{10} 2 = 0.3010$ and $\\log_{10} 3 = 0.4771$, find the value of $\\log_{10}(${it.n})$.`,
          expectedAnswer: it.ans,
          tolerance: 0.002,
          hintLadder: {
            hint1Concept: `Prime factorise $${it.n}$ in terms of $2$ and $3$.`,
            hint2Formula: `$\\log(${it.n}) = ${it.expr}$.`,
            hint3Step: 'Substitute $\\log 2 = 0.3010$ and $\\log 3 = 0.4771$.',
          },
          solution: {
            steps: [
              { step: `$\\log_{10}(${it.n}) = ${it.expr}$.`, markTag: '[1.5m]' },
              { step: `Evaluating gives $${it.ans}$.`, markTag: '[1.5m]' },
            ],
            finalAnswer: it.ans,
          },
          isGenerated: true,
        };
      }
      if (k === 2) {
        const y = rng.choice([10, 100]);
        const x = y * 10;
        const logProd = Math.round(Math.log10(x * y));
        // log x / log y = p/q
        return {
          id: `exam_gen_ch08_${rng.int(10000, 99999)}`,
          chapterId: 8,
          unitId: 3,
          title: 'Solving System Involving Logarithms',
          type: 'numerical',
          difficulty: 'Exam',
          marks: 4,
          prompt: `If $\\log x - \\log y = 1$ and $\\log(xy) = ${logProd}$, find the value of **$x$**.`,
          expectedAnswer: `${x}`,
          hintLadder: {
            hint1Concept: 'Use $\\log(xy) = \\log x + \\log y$ to treat $\\log x$ and $\\log y$ as simultaneous unknowns.',
            hint2Formula: `$\\log x - \\log y = 1$ and $\\log x + \\log y = ${logProd}$.`,
            hint3Step: `Add equations: $2\\log x = ${1 + logProd}$.`,
          },
          solution: {
            steps: [
              { step: `$2\\log x = ${1 + logProd} \\implies \\log_{10} x = ${(1 + logProd) / 2}$.`, markTag: '[2m]' },
              { step: `$x = 10^{${(1 + logProd) / 2}} = ${x}$.`, markTag: '[2m]' },
            ],
            finalAnswer: `${x}`,
          },
          isGenerated: true,
        };
      }
      if (k === 3) {
        const p = rng.choice([2, 3, 5]);
        return {
          id: `exam_gen_ch08_${rng.int(10000, 99999)}`,
          chapterId: 8,
          unitId: 3,
          title: 'Simplifying Logarithmic Expression to Integer',
          type: 'numerical',
          difficulty: 'Standard',
          marks: 3,
          prompt: `Evaluate without using log tables:\n$$\\log_{10} 2 + \\frac{1}{3}\\log_{10} 125 + ${p}\\log_{10} 10$$`,
          expectedAnswer: `${1 + p}`,
          hintLadder: {
            hint1Concept: 'Convert $\\frac{1}{3}\\log_{10} 125$ using power law $\\log(125^{1/3}) = \\log 5$.',
            hint2Formula: '$\\log_{10} 2 + \\log_{10} 5 = \\log_{10}(2 \\times 5) = \\log_{10} 10 = 1$.',
            hint3Step: `Add $1 + ${p}(1) = ${1 + p}$.`,
          },
          solution: {
            steps: [
              { step: `$\\frac{1}{3}\\log_{10} 125 = \\log_{10}(5^3)^{1/3} = \\log_{10} 5$.`, markTag: '[1m]' },
              { step: `$\\log_{10} 2 + \\log_{10} 5 + ${p}(1) = \\log_{10} 10 + ${p} = 1 + ${p} = ${1 + p}$.`, markTag: '[2m]' },
            ],
            finalAnswer: `${1 + p}`,
          },
          isGenerated: true,
        };
      }
      const b = rng.choice([2, 3, 5]);
      const e = rng.choice([2, 3]);
      const rhs = b ** e;
      const offset = rng.int(1, 5);
      const x = (rhs + offset) / 1;
      return {
        id: `exam_gen_ch08_${rng.int(10000, 99999)}`,
        chapterId: 8,
        unitId: 3,
        title: 'Exponential Conversion in Base Logarithm Equation',
        type: 'numerical',
        difficulty: 'Standard',
        marks: 3,
        prompt: `Solve for $x$:\n$$\\log_{${b}}(x - ${offset}) = ${e}$$`,
        expectedAnswer: `${x}`,
        hintLadder: {
          hint1Concept: 'Convert logarithmic form $\\log_b(M) = c$ into exponential form $M = b^c$.',
          hint2Formula: `$x - ${offset} = ${b}^{${e}} = ${rhs}$.`,
          hint3Step: `$x = ${rhs} + ${offset}$.`,
        },
        solution: {
          steps: [
            { step: `Exponential form: $x - ${offset} = ${b}^{${e}} = ${rhs}$.`, markTag: '[1.5m]' },
            { step: `$x = ${x}$.`, markTag: '[1.5m]' },
          ],
          finalAnswer: `${x}`,
        },
        isGenerated: true,
      };
    }
  }
}
