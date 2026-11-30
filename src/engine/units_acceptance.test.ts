import { describe, it, expect } from 'vitest';
import { evaluateAnswer } from './evaluator';

describe('User Reported Issue Verification: Units and Acceptance', () => {
  it('correctly accepts the 4 exact user screenshot submissions', () => {
    // Screenshot 1: Ch 15 Easy, 84 cm^2 triangle median bisection -> 42 cm^2
    expect(evaluateAnswer('42cm^2', '42').isCorrect).toBe(true);
    expect(evaluateAnswer('42 cm^2', '42').isCorrect).toBe(true);
    expect(evaluateAnswer('42cm²', '42').isCorrect).toBe(true);
    expect(evaluateAnswer('42 cm²', '42').isCorrect).toBe(true);

    // Screenshot 2: Ch 15 Easy, parallelogram 54 cm^2, triangle on same base -> 27 cm^2
    expect(evaluateAnswer('27cm^2', '27').isCorrect).toBe(true);
    expect(evaluateAnswer('27 cm^2', '27').isCorrect).toBe(true);
    expect(evaluateAnswer('27cm²', '27').isCorrect).toBe(true);
    expect(evaluateAnswer('27 cm²', '27').isCorrect).toBe(true);

    // Screenshot 3: Ch 15 Easy, triangle 27 cm^2, parallelogram on same base -> 54 cm^2
    expect(evaluateAnswer('54cm^2', '54').isCorrect).toBe(true);
    expect(evaluateAnswer('54 cm^2', '54').isCorrect).toBe(true);
    expect(evaluateAnswer('54cm²', '54').isCorrect).toBe(true);
    expect(evaluateAnswer('54 cm²', '54').isCorrect).toBe(true);
    expect(evaluateAnswer('54cm2', '54').isCorrect).toBe(true);
    expect(evaluateAnswer('54 cm2', '54').isCorrect).toBe(true);
    expect(evaluateAnswer('54cm2', '54 cm2').isCorrect).toBe(true);
    expect(evaluateAnswer('54cm2', '54 cm²').isCorrect).toBe(true);
    expect(evaluateAnswer('54cm^2', '54 cm²').isCorrect).toBe(true);
    expect(evaluateAnswer('54cm^{2}', '54 cm²').isCorrect).toBe(true);
    expect(evaluateAnswer('54 cm^{2}', '54 cm²').isCorrect).toBe(true);
    expect(evaluateAnswer('54\\,\\text{cm}^2', '54').isCorrect).toBe(true);
    expect(evaluateAnswer('54', '54 cm2').isCorrect).toBe(true);

    // Screenshot 4: Ch 15 Standard, rectangle base 10 cm, breadth 6 cm -> 60 cm^2
    expect(evaluateAnswer('60cm^2', '60').isCorrect).toBe(true);
    expect(evaluateAnswer('60 cm^2', '60').isCorrect).toBe(true);
    expect(evaluateAnswer('60cm²', '60').isCorrect).toBe(true);
    expect(evaluateAnswer('60 cm²', '60').isCorrect).toBe(true);
  });

  it('handles sq cm and sq.cm variants', () => {
    expect(evaluateAnswer('42 sq cm', '42').isCorrect).toBe(true);
    expect(evaluateAnswer('42 sq.cm', '42').isCorrect).toBe(true);
    expect(evaluateAnswer('42sq.cm', '42').isCorrect).toBe(true);
    expect(evaluateAnswer('42 sq. cm', '42').isCorrect).toBe(true);
    expect(evaluateAnswer('60 sq cm', '60').isCorrect).toBe(true);
  });

  it('handles prefixes like "Area = "', () => {
    expect(evaluateAnswer('Area = 42cm^2', '42').isCorrect).toBe(true);
    expect(evaluateAnswer('Area = 42 cm^2', '42').isCorrect).toBe(true);
    expect(evaluateAnswer('Area of triangle = 42', '42').isCorrect).toBe(true);
    expect(evaluateAnswer('ans = 60cm^2', '60').isCorrect).toBe(true);
  });

  it('handles length, speed, volume, and currency units', () => {
    expect(evaluateAnswer('15cm', '15').isCorrect).toBe(true);
    expect(evaluateAnswer('15 cm', '15').isCorrect).toBe(true);
    expect(evaluateAnswer('20m', '20').isCorrect).toBe(true);
    expect(evaluateAnswer('20 m', '20').isCorrect).toBe(true);
    expect(evaluateAnswer('100m^3', '100').isCorrect).toBe(true);
    expect(evaluateAnswer('100 m³', '100').isCorrect).toBe(true);
    expect(evaluateAnswer('100m3', '100').isCorrect).toBe(true);
    expect(evaluateAnswer('100cm3', '100 cm³').isCorrect).toBe(true);
    expect(evaluateAnswer('25m2', '25 m²').isCorrect).toBe(true);
    expect(evaluateAnswer('₹ 5000', '5000').isCorrect).toBe(true);
    expect(evaluateAnswer('5000 Rs', '5000').isCorrect).toBe(true);
    expect(evaluateAnswer('30°', '30').isCorrect).toBe(true);
    expect(evaluateAnswer('30 degrees', '30').isCorrect).toBe(true);
  });

  it('handles Indian comma grouping, mixed LaTeX fractions, ratios, booleans, and strict algebra guards', () => {
    // Indian lakh/crore comma formatting
    expect(evaluateAnswer('1350000', '13,50,000 litres').isCorrect).toBe(true);
    expect(evaluateAnswer('1,25,000', '125000').isCorrect).toBe(true);

    // Mixed LaTeX fraction 4\dfrac{1}{3} == 13/3
    expect(evaluateAnswer('13/3', '4\\dfrac{1}{3}').isCorrect).toBe(true);
    expect(evaluateAnswer('4 1/3', '4\\dfrac{1}{3}').isCorrect).toBe(true);
    expect(evaluateAnswer('4/3', '4\\dfrac{1}{3}').isCorrect).toBe(false);

    // Ratios
    expect(evaluateAnswer('3:5', '3 : 5').isCorrect).toBe(true);
    expect(evaluateAnswer('6 : 10', '3 : 5').isCorrect).toBe(true);
    expect(evaluateAnswer('5:3', '3 : 5').isCorrect).toBe(false);

    // Boolean / classification words must never falsely match arbitrary words or swapped values
    expect(evaluateAnswer('t', 'True').isCorrect).toBe(true);
    expect(evaluateAnswer('f', 'False').isCorrect).toBe(true);
    expect(evaluateAnswer('True', 'False').isCorrect).toBe(false);
    expect(evaluateAnswer('blah', 'False').isCorrect).toBe(false);
    expect(evaluateAnswer('Irrational', 'Rational').isCorrect).toBe(false);

    // Algebraic variable equivalence with n and strict non-vacuous guard
    expect(evaluateAnswer('n', 'n').isCorrect).toBe(true);
    expect(evaluateAnswer('m', 'n').isCorrect).toBe(false);
    expect(evaluateAnswer('2+sqrt(3)', '2').isCorrect).toBe(false);
    expect(evaluateAnswer('2/3', '2').isCorrect).toBe(false);

    // Ordered multi-variable equations
    expect(evaluateAnswer('x = 2.5, y = 1', 'y = 1 and x = 2.5').isCorrect).toBe(true);
    expect(evaluateAnswer('x = 1, y = 2.5', 'x = 2.5, y = 1').isCorrect).toBe(false);
  });
});
