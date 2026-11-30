import * as math from 'mathjs';

export interface EvaluationResult {
  isCorrect: boolean;
  message?: string;
  normalizedUserAnswer: string;
  normalizedExpectedAnswer: string;
}

/**
 * Recursively parses and converts LaTeX \frac{num}{den} to ((num)/(den))
 * with full support for arbitrarily nested braces.
 */
function replaceLatexFractions(str: string): string {
  let result = str;
  while (true) {
    const fracIdx = result.indexOf('\\frac');
    if (fracIdx === -1) break;

    const open1 = result.indexOf('{', fracIdx);
    if (open1 === -1) break;

    let depth = 0;
    let close1 = -1;
    for (let i = open1; i < result.length; i++) {
      if (result[i] === '{') depth++;
      else if (result[i] === '}') {
        depth--;
        if (depth === 0) {
          close1 = i;
          break;
        }
      }
    }
    if (close1 === -1) break;

    let open2 = -1;
    for (let i = close1 + 1; i < result.length; i++) {
      if (/\s/.test(result[i])) continue;
      if (result[i] === '{') {
        open2 = i;
        break;
      }
      break;
    }
    if (open2 === -1) break;

    depth = 0;
    let close2 = -1;
    for (let i = open2; i < result.length; i++) {
      if (result[i] === '{') depth++;
      else if (result[i] === '}') {
        depth--;
        if (depth === 0) {
          close2 = i;
          break;
        }
      }
    }
    if (close2 === -1) break;

    const num = result.slice(open1 + 1, close1);
    const den = result.slice(open2 + 1, close2);

    result = result.slice(0, fracIdx) + `((${num})/(${den}))` + result.slice(close2 + 1);
  }
  return result;
}

/**
 * Converts LaTeX \sqrt{...} to sqrt(...) with support for nested braces.
 */
function replaceLatexSqrt(str: string): string {
  let result = str;
  while (true) {
    const sqrtIdx = result.indexOf('\\sqrt');
    if (sqrtIdx === -1) break;
    // Check next non-whitespace char after \sqrt
    let afterIdx = sqrtIdx + 5;
    while (afterIdx < result.length && /\s/.test(result[afterIdx])) afterIdx++;

    if (result[afterIdx] !== '{') {
      // Handle bare \sqrt3 or \sqrt x
      const m = result.slice(sqrtIdx).match(/^\\sqrt\s*([0-9a-zA-Z]+)/);
      if (m) {
        result = result.slice(0, sqrtIdx) + `sqrt(${m[1]})` + result.slice(sqrtIdx + m[0].length);
        continue;
      }
      break;
    }
    const open = afterIdx;
    let depth = 0;
    let close = -1;
    for (let i = open; i < result.length; i++) {
      if (result[i] === '{') depth++;
      else if (result[i] === '}') {
        depth--;
        if (depth === 0) {
          close = i;
          break;
        }
      }
    }
    if (close === -1) break;
    const inner = result.slice(open + 1, close);
    result = result.slice(0, sqrtIdx) + `sqrt(${inner})` + result.slice(close + 1);
  }
  return result;
}

/**
 * Normalizes input strings by converting common KaTeX/LaTeX patterns
 * and cleaning formatting, punctuation, units, etc.
 */
export function normalizeMathString(str: string): string {
  if (!str) return '';
  let s = str.trim();

  // Strip enclosing $ or $$ if user pasted LaTeX
  s = s.replace(/^\$+|\$+$/g, '').trim();

  // Normalize Unicode superscripts: ² -> ^2, ³ -> ^3
  s = s.replace(/²/g, '^2').replace(/³/g, '^3');

  // Common units and currency symbols to strip
  s = s.replace(/₹|Rs\.?|INR/gi, '');
  s = s.replace(/[°%]/g, '');

  // Normalize display LaTeX macros (\dfrac, \tfrac -> \frac, \Big/\big size hints, \text{...}, LaTeX thin spaces \,)
  s = s.replace(/\\(?:d|t)frac/g, '\\frac');
  s = s.replace(/\\(?:Bigg?|bigg?)[lrm]?/g, '');
  s = s.replace(/\\text\s*\{([^{}]*)\}/g, '$1');
  s = s.replace(/\\[,;:!]/g, ' ');

  // Mixed LaTeX fractions BEFORE replaceLatexFractions: e.g. 4\frac{1}{3} -> (4 + (1)/(3))
  s = s.replace(/(\d+)\s*\\frac\s*\{(\d+)\}\s*\{(\d+)\}/g, '($1 + ($2)/($3))');

  // Remove leading variable names or phrases like "x = ", "CI = ", "A = ", "Area = ", "Area of triangle = ", "ans = "
  s = s.replace(/^(?:area\s*(?:of\s*(?:triangle|parallelogram|polygon|quadrilateral|circle|\w+))?|volume|perimeter|circumference|ans|answer|ci|si|principal|p|r|n|t|x|y|z)\s*=\s*/gi, '');

  // Units attached to numbers (with or without space), e.g. "42cm^2", "42 cm^2", "42cm^{2}", "42cm2", "42 cm2", "42sq.cm", "10cm", "15m"
  s = s.replace(/(?<=\d|\))\s*(?:sq\.?\s*cm|cm\s*\^?\s*(?:2|\{2\})|sq\.?\s*m|m\s*\^?\s*(?:2|\{2\})|sq\.?\s*mm|mm\s*\^?\s*(?:2|\{2\})|sq\.?\s*km|km\s*\^?\s*(?:2|\{2\})|sq\.?\s*units?|units?\s*\^?\s*(?:2|\{2\}))(?=\b|\s|$|[,.;)])/gi, '');
  s = s.replace(/(?<=\d|\))\s*(?:cu\.?\s*cm|cm\s*\^?\s*(?:3|\{3\})|cubic\s*cm|cu\.?\s*m|m\s*\^?\s*(?:3|\{3\})|cubic\s*m|cu\.?\s*mm|mm\s*\^?\s*(?:3|\{3\})|units?\s*\^?\s*(?:3|\{3\})|litres?|liters?)(?=\b|\s|$|[,.;)])/gi, '');
  s = s.replace(/(?<=\d|\))\s*(?:km\/h|km\/hr|kmph|m\/s|degrees?|deg|years?|yrs?\.?|yr\.?|months?|days?|hours?|hrs?\.?|mins?|minutes?|seconds?|secs?)\b/gi, '');
  s = s.replace(/(?<=\d|\))\s*(?:cm|mm|km|units?|rupees?|paise)\b/gi, '');
  // Standalone 'm' (meters) attached to digits or followed by space/end:
  s = s.replace(/(?<=\d)\s*m(?=\s*$|[^\w^])/gi, '');
  // Loose standalone unit phrases
  s = s.replace(/\b(?:sq\.?\s*cm|cubic\s*cm|sq\s*units|degrees?)\b/gi, '');

  // Strip trailing periods from numeric sentences like "10."
  s = s.replace(/(?<=\d)\.\s*$/, '');

  // Strip thousands/lakhs separator commas (both International 1,250,000 and Indian 13,50,000 without spaces)
  while (/(\d),(\d{2})(?=,\d{3})/.test(s)) {
    s = s.replace(/(\d),(\d{2})(?=,\d{3})/g, '$1$2');
  }
  while (/(\d),(\d{3})(?=\D|$)/.test(s)) {
    s = s.replace(/(\d),(\d{3})(?=\D|$)/g, '$1$2');
  }

  // Unicode square root normalization
  s = s.replace(/√\s*\{([^{}]+)\}/g, 'sqrt($1)');
  s = s.replace(/√\s*\(([^()]+)\)/g, 'sqrt($1)');
  s = s.replace(/√\s*([0-9a-zA-Z]+)/g, 'sqrt($1)');
  s = s.replace(/√/g, 'sqrt');

  // LaTeX fraction and sqrt parsing with nested brace support
  s = replaceLatexFractions(s);
  s = replaceLatexSqrt(s);

  // Mixed fractions: 1 1/2 -> (1 + 1/2)
  s = s.replace(/(\d+)\s+(\d+)\/(\d+)/g, '($1 + $2/$3)');

  // Implicit multiplication: 2sqrt(3) -> 2*sqrt(3), 2(3) -> 2*(3)
  s = s.replace(/(\d)\s*sqrt\(/g, '$1*sqrt(');
  s = s.replace(/(\d)\s*\(/g, '$1*(');

  // LaTeX operators & symbols
  s = s.replace(/\\times|\\cdot/g, '*');
  s = s.replace(/\\div/g, '/');
  s = s.replace(/\\pm/g, '+-');
  s = s.replace(/\\pi/g, 'pi');
  s = s.replace(/\\left|\\right/g, '');

  // Note: Wait to strip generic leading single-var assignments until after variable assignment check in evaluateAnswer
  // (Keep equation LHS stripping for expressions like "Area = 42" handled above)

  // Replace unicode minus and multiplication
  s = s.replace(/[\u2212\u2013\u2014]/g, '-');
  s = s.replace(/[\u00D7\u22C5]/g, '*');

  // Collapse whitespaces
  s = s.replace(/\s+/g, ' ').trim();

  return s;
}

/**
 * Parses explicit variable assignments like "x = 2.5, y = 1" or "m = 3 and n = 2"
 */
function parseVariableAssignments(str: string): Record<string, number> | null {
  let s = str.replace(/^\$+|\$+$/g, '').replace(/\\(?:d|t)frac/g, '\\frac');
  s = replaceLatexFractions(s);
  s = replaceLatexSqrt(s);
  s = s.replace(/\\text\s*\{([^{}]*)\}/g, '$1').replace(/₹|Rs\.?|INR|[°%]/gi, '');
  const matches = [...s.matchAll(/\b([a-zA-Z])\s*=\s*([^,;]+?)(?=(?:\s*(?:,|;|and)\s*[a-zA-Z]\s*=|$))/gi)];
  if (matches.length < 2) return null;
  const map: Record<string, number> = {};
  for (const m of matches) {
    const varName = m[1].toLowerCase();
    try {
      const val = Number(math.evaluate(m[2].trim()));
      if (isNaN(val)) return null;
      map[varName] = val;
    } catch {
      return null;
    }
  }
  return map;
}

/**
 * Parses coordinate format: (x, y) or x, y
 */
function parseCoordinate(str: string): [number, number] | null {
  // Reject multiple pairs like "(1, 2), (3, 4)" so parseCoordinateList handles them
  if (/\)\s*(?:,|and)\s*\(/i.test(str)) return null;
  const cleaned = str.replace(/[()[\]]/g, '').trim();
  const parts = cleaned.split(',').map(p => p.trim());
  if (parts.length === 2) {
    try {
      const x = Number(math.evaluate(parts[0]));
      const y = Number(math.evaluate(parts[1]));
      if (!isNaN(x) && !isNaN(y)) {
        return [x, y];
      }
    } catch {
      return null;
    }
  }
  return null;
}

/**
 * Parses multiple coordinate pairs: e.g. "(26, 0), (-4, 0)" or "(0, 6) and (-9, 0)"
 */
function parseCoordinateList(str: string): [number, number][] | null {
  const matches = [...str.matchAll(/\(\s*([^(),]+)\s*,\s*([^(),]+)\s*\)/g)];
  if (matches.length < 2) return null;
  const coords: [number, number][] = [];
  for (const m of matches) {
    try {
      const x = Number(math.evaluate(m[1].trim()));
      const y = Number(math.evaluate(m[2].trim()));
      if (isNaN(x) || isNaN(y)) return null;
      coords.push([x, y]);
    } catch {
      return null;
    }
  }
  return coords.sort((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));
}

/**
 * Parses comma-separated values (roots, sets, etc.)
 * e.g., "x = 2, 3" or "2, -3" or "{0, 1}" or "5 and -3"
 */
function parseCommaSet(str: string): number[] | null {
  if (/\(\s*[^(),]+\s*,\s*[^(),]+\s*\)/.test(str)) return null;
  const cleaned = str
    .trim()
    .replace(/^\{|\}$/g, '')
    .replace(/^[a-zA-Z]\s*=\s*/, '')
    .replace(/\b(?:or|and)\b/gi, ',');
  const parts = cleaned.split(',').map(p => p.trim().replace(/^[a-zA-Z]\s*=\s*/, '')).filter(Boolean);
  if (parts.length > 1) {
    const nums: number[] = [];
    for (const p of parts) {
      try {
        const val = Number(math.evaluate(p));
        if (isNaN(val)) return null;
        nums.push(val);
      } catch {
        return null;
      }
    }
    return nums.sort((a, b) => a - b);
  }
  return null;
}

/**
 * Checks algebraic equivalence across random test points using mathjs
 */
function checkAlgebraicEquivalence(expr1: string, expr2: string): boolean {
  try {
    const node1 = math.parse(expr1);
    const node2 = math.parse(expr2);

    const compiled1 = node1.compile();
    const compiled2 = node2.compile();

    // Test across several non-trivial random points covering all ICSE algebra variables
    const testPoints = [
      { x: 2.3, y: 1.7, z: 0.8, a: 3.1, b: 2.2, c: 1.5, m: 2.7, n: 1.9, p: 2.4, q: 1.3, r: 0.9, k: 1.6, t: 2.1, A: 0.5, B: 0.7, C: 0.3 },
      { x: -1.8, y: 3.4, z: 2.6, a: -2.5, b: 4.1, c: -1.2, m: -1.4, n: 3.2, p: -2.1, q: 2.8, r: -1.7, k: 2.5, t: -1.3, A: 0.8, B: 0.4, C: 0.9 },
      { x: 0.7, y: -2.9, z: -1.1, a: 1.4, b: -3.3, c: 2.8, m: 3.3, n: -2.6, p: 1.8, q: -1.5, r: 2.2, k: -0.9, t: 1.4, A: 1.1, B: 0.6, C: 0.5 },
      { x: 3.5, y: 0.6, z: 1.9, a: -1.1, b: 0.9, c: 3.4, m: 0.8, n: 2.5, p: 3.1, q: 1.7, r: 1.2, k: 3.2, t: 0.7, A: 0.4, B: 1.2, C: 0.8 },
      { x: -2.1, y: -1.3, z: -0.7, a: 2.7, b: -1.8, c: -2.4, m: -2.2, n: -1.1, p: -1.6, q: -2.3, r: 2.9, k: -2.4, t: -1.9, A: 0.9, B: 0.3, C: 1.1 },
    ];

    let validComparisons = 0;
    for (const scope of testPoints) {
      try {
        const val1 = Number(compiled1.evaluate(scope));
        const val2 = Number(compiled2.evaluate(scope));

        if (isNaN(val1) || isNaN(val2)) continue;
        if (!isFinite(val1) || !isFinite(val2)) continue;

        validComparisons++;
        const diff = Math.abs(val1 - val2);
        const maxMag = Math.max(Math.abs(val1), Math.abs(val2), 1);
        if (diff / maxMag > 1e-4) {
          return false;
        }
      } catch {
        // If evaluation fails at a particular point (e.g. division by zero), continue to next
      }
    }
    return validComparisons >= 2;
  } catch {
    return false;
  }
}

/**
 * Main Answer Evaluation function
 */
export function evaluateAnswer(
  userAnswer: string,
  expectedAnswer: string,
  options: {
    tolerance?: number;
    acceptableAnswers?: string[];
    isExpression?: boolean;
  } = {}
): EvaluationResult {
  const normUser = normalizeMathString(userAnswer);
  const normExp = normalizeMathString(expectedAnswer);

  const result: EvaluationResult = {
    isCorrect: false,
    normalizedUserAnswer: normUser,
    normalizedExpectedAnswer: normExp
  };

  if (!normUser) {
    return result;
  }

  // 1. Direct normalized match
  if (normUser.toLowerCase() === normExp.toLowerCase()) {
    result.isCorrect = true;
    return result;
  }

  // 1b. Cleaned textual match (ignoring hyphens and punctuation for pure word classifications like "right-angled scalene")
  if (/^[a-zA-Z\s-]+$/.test(normExp.trim()) && /^[a-zA-Z\s-]+$/.test(normUser.trim())) {
    const cleanWordText = (t: string) => t.toLowerCase().replace(/[^a-z]/g, ' ').replace(/\s+/g, ' ').trim();
    const uWord = cleanWordText(normUser);
    const eWord = cleanWordText(normExp);
    if (uWord === eWord) {
      result.isCorrect = true;
      return result;
    }
    // Single-letter shorthand for boolean / yes-no when expected is True/False or Yes/No
    if ((eWord === 'true' && uWord === 't') || (eWord === 'false' && uWord === 'f') ||
        (eWord === 'yes' && uWord === 'y') || (eWord === 'no' && uWord === 'n')) {
      result.isCorrect = true;
      return result;
    }
  }

  // 1c. Ratio comparison (e.g. "3 : 5" vs "3:5" vs "6:10")
  if (normExp.includes(':') && normUser.includes(':')) {
    const parseRatio = (r: string) =>
      r.split(':').map((p) => {
        try {
          return Number(math.evaluate(p.trim()));
        } catch {
          return NaN;
        }
      });
    const rUser = parseRatio(normUser);
    const rExp = parseRatio(normExp);
    if (
      rUser.length === rExp.length &&
      rUser.length >= 2 &&
      rUser.every((v) => !isNaN(v) && v !== 0) &&
      rExp.every((v) => !isNaN(v) && v !== 0)
    ) {
      const k = rUser[0] / rExp[0];
      if (rUser.every((v, idx) => Math.abs(v / rExp[idx] - k) < 1e-4)) {
        result.isCorrect = true;
        return result;
      }
    }
  }

  // 2. Check acceptable alternative answers
  if (options.acceptableAnswers && options.acceptableAnswers.length > 0) {
    for (const alt of options.acceptableAnswers) {
      const normAlt = normalizeMathString(alt);
      if (normUser.toLowerCase() === normAlt.toLowerCase()) {
        result.isCorrect = true;
        return result;
      }
      if (/^[a-zA-Z\s-]+$/.test(normAlt.trim()) && /^[a-zA-Z\s-]+$/.test(normUser.trim())) {
        const cleanWordText = (t: string) => t.toLowerCase().replace(/[^a-z]/g, ' ').replace(/\s+/g, ' ').trim();
        if (cleanWordText(normUser) === cleanWordText(normAlt)) {
          result.isCorrect = true;
          return result;
        }
      }
    }
  }

  // 2b. Explicit multi-variable assignment matching ("x = 2.5, y = 1" vs "y = 1 and x = 2.5")
  const userVars = parseVariableAssignments(userAnswer);
  const expVars = parseVariableAssignments(expectedAnswer);
  if (userVars && expVars) {
    const keysU = Object.keys(userVars).sort();
    const keysE = Object.keys(expVars).sort();
    if (keysU.length === keysE.length && keysU.every((k, i) => k === keysE[i])) {
      const tol = options.tolerance ?? 1e-4;
      if (keysU.every((k) => Math.abs(userVars[k] - expVars[k]) <= tol)) {
        result.isCorrect = true;
        return result;
      }
    }
    return result; // Distinct variables/values failed to match; don't fall back to unordered set!
  }

  // 3. Coordinate comparison (single pair (2, -5) and multiple points (26, 0), (-4, 0))
  const userCoordList = parseCoordinateList(normUser);
  const expCoordList = parseCoordinateList(normExp);
  if (userCoordList && expCoordList && userCoordList.length === expCoordList.length) {
    const tol = options.tolerance ?? 1e-4;
    const allCoordsMatch = userCoordList.every(
      (c, idx) => Math.abs(c[0] - expCoordList[idx][0]) <= tol && Math.abs(c[1] - expCoordList[idx][1]) <= tol
    );
    if (allCoordsMatch) {
      result.isCorrect = true;
      return result;
    }
  }

  const userCoord = parseCoordinate(normUser);
  const expCoord = parseCoordinate(normExp);
  if (userCoord && expCoord) {
    const tol = options.tolerance ?? 1e-4;
    if (Math.abs(userCoord[0] - expCoord[0]) <= tol && Math.abs(userCoord[1] - expCoord[1]) <= tol) {
      result.isCorrect = true;
      return result;
    }
  }

  // 4. Set/Roots comparison (e.g. roots: "2, -3" vs "-3, 2")
  const userSet = parseCommaSet(normUser);
  const expSet = parseCommaSet(normExp);
  if (userSet && expSet && userSet.length === expSet.length) {
    const tol = options.tolerance ?? 1e-4;
    const allMatch = userSet.every((val, i) => Math.abs(val - expSet[i]) <= tol);
    if (allMatch) {
      result.isCorrect = true;
      return result;
    }
  }

  // 5. Algebraic expression equivalence (e.g. (x+2)(x-3) vs (x-3)(x+2))
  // Guard against plain English classification labels like "True", "False", "Rational", "Irrational"
  const isWordLabel = /^(?:true|false|yes|no|rational|irrational|terminating|non-terminating|right|acute|obtuse|isosceles|equilateral|scalene|parallel|perpendicular|collinear|none)$/i.test(normExp.trim());
  if (!isWordLabel && /[a-zA-Z]/.test(normExp) && !/^pi$/i.test(normExp)) {
    if (checkAlgebraicEquivalence(normUser, normExp)) {
      result.isCorrect = true;
      return result;
    }
    if (options.acceptableAnswers) {
      for (const alt of options.acceptableAnswers) {
        if (checkAlgebraicEquivalence(normUser, normalizeMathString(alt))) {
          result.isCorrect = true;
          return result;
        }
      }
    }
  }

  // 6. Numerical evaluation (fractions, surds, decimals, rounding tolerance)
  try {
    const userVal = Number(math.evaluate(normUser));
    const expVal = Number(math.evaluate(normExp));

    if (!isNaN(userVal) && !isNaN(expVal)) {
      const tol = options.tolerance ?? 0.01;
      const diff = Math.abs(userVal - expVal);
      if (diff <= tol) {
        result.isCorrect = true;
        return result;
      }
    }
  } catch {
    // If math.evaluate fails, keep isCorrect as false
  }

  // 7. Check acceptable answers numerically as fallback
  if (options.acceptableAnswers) {
    for (const alt of options.acceptableAnswers) {
      try {
        const userVal = Number(math.evaluate(normUser));
        const altVal = Number(math.evaluate(normalizeMathString(alt)));
        if (!isNaN(userVal) && !isNaN(altVal)) {
          const tol = options.tolerance ?? 0.01;
          if (Math.abs(userVal - altVal) <= tol) {
            result.isCorrect = true;
            return result;
          }
        }
      } catch {
        // continue
      }
    }
  }

  // 8. Robust numerical prefix/unit extraction fallback (strictly rejects math operators/variables in remainder)
  try {
    const expVal = Number(math.evaluate(normExp));
    if (!isNaN(expVal)) {
      const userNumMatch = normUser.match(/^([+-]?\d+(?:\.\d+)?)(.*)$/);
      if (userNumMatch) {
        const extractedUserVal = Number(userNumMatch[1]);
        const remainder = (userNumMatch[2] || '').trim();
        const isSafeUnitRemainder =
          remainder.length === 0 ||
          (!/[+\-*/()^=,]|\b(sqrt|pi|sin|cos|tan|cot|sec|cosec|log|[xyzabc])\b/i.test(remainder) &&
            /^[a-zA-Z\s^°.²³/]+$/.test(remainder));
        const tol = options.tolerance ?? 0.01;
        if (isSafeUnitRemainder && !isNaN(extractedUserVal) && Math.abs(extractedUserVal - expVal) <= tol) {
          result.isCorrect = true;
          return result;
        }
      }
    }
  } catch {
    // continue
  }

  return result;
}
