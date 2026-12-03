import type { MathQuestion, TechniqueDefinition, TechniqueId } from "@/types/game";

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function makeId(): string {
  return Math.random().toString(36).slice(2, 10);
}

export const TECHNIQUES: Record<TechniqueId, TechniqueDefinition> = {
  "number-basics": {
    id: "number-basics",
    name: "Complements from 100",
    sanskritName: "Nikhilam Navatashcaramam Dashatah",
    shortExplanation:
      "Subtract every digit from 9, and the last non-zero digit from 10, to find the complement to 100.",
    example: {
      problem: "100 − 37",
      steps: [
        "Subtract 3 from 9 → 6",
        "Subtract 7 from 10 → 3",
        "Combine the digits → 63",
      ],
      answer: 63,
    },
  },
  "mult-near-10": {
    id: "mult-near-10",
    name: "Multiplication Near 10",
    sanskritName: "Nikhilam Sutra (Base 10)",
    shortExplanation:
      "Find how far each number is from 10, cross-add or cross-subtract for the left part, and multiply the deficits for the right.",
    example: {
      problem: "8 × 9",
      steps: [
        "Deficits from 10: 8 is −2, 9 is −1",
        "Cross-subtract: 8 − 1 = 7 (left digit)",
        "Multiply deficits: 2 × 1 = 2 (right digit)",
        "Result → 72",
      ],
      answer: 72,
    },
  },
  "mult-near-100": {
    id: "mult-near-100",
    name: "Multiplication Near 100",
    sanskritName: "Nikhilam Sutra (Base 100)",
    shortExplanation:
      "Calculate each number's deficit from 100, cross-subtract for the first two digits, and multiply the deficits for the last two.",
    example: {
      problem: "97 × 96",
      steps: [
        "Deficits from 100: 97 is −3, 96 is −4",
        "Cross-subtract: 97 − 4 = 93",
        "Multiply deficits: 3 × 4 = 12",
        "Combine → 9312",
      ],
      answer: 9312,
    },
  },
  "mult-near-1000": {
    id: "mult-near-1000",
    name: "Multiplication Near 1000",
    sanskritName: "Nikhilam Sutra (Base 1000)",
    shortExplanation:
      "Use 1000 as the base: cross-subtract the deficit for the left part and pad the product of deficits to 3 digits.",
    example: {
      problem: "996 × 997",
      steps: [
        "Deficits from 1000: 996 is −4, 997 is −3",
        "Cross-subtract: 996 − 3 = 993",
        "Multiply deficits (3 digits): 4 × 3 = 012",
        "Combine → 993012",
      ],
      answer: 993012,
    },
  },
  "squares-ending-5": {
    id: "squares-ending-5",
    name: "Squares Ending in 5",
    sanskritName: "Ekadhikena Purvena",
    shortExplanation:
      "Multiply the tens digit by one more than itself, then append 25.",
    example: {
      problem: "35²",
      steps: [
        "Take the tens digit: 3",
        "Multiply by (3 + 1): 3 × 4 = 12",
        "Append 25 → 1225",
      ],
      answer: 1225,
    },
  },
  "squares-near-base": {
    id: "squares-near-base",
    name: "Squares Near 100",
    sanskritName: "Yavadunam Tavadunikritya",
    shortExplanation:
      "Subtract the deficit from the number, then append the square of the deficit (padded to 2 digits).",
    example: {
      problem: "94²",
      steps: [
        "Deficit from 100: 100 − 94 = 6",
        "Subtract deficit: 94 − 6 = 88",
        "Square the deficit: 6² = 36",
        "Combine → 8836",
      ],
      answer: 8836,
    },
  },
  "crosswise-mult": {
    id: "crosswise-mult",
    name: "Crosswise Multiplication",
    sanskritName: "Urdhva Tiryagbhyam",
    shortExplanation:
      "Multiply vertically and crosswise: units×units, then cross-products added, then tens×tens with carries.",
    example: {
      problem: "23 × 14",
      steps: [
        "Units: 3 × 4 = 12 (write 2, carry 1)",
        "Crosswise: (2×4) + (3×1) + 1 = 12 (write 2, carry 1)",
        "Tens: (2×1) + 1 = 3",
        "Result → 322",
      ],
      answer: 322,
    },
  },
  "compound-mult": {
    id: "compound-mult",
    name: "Compound Multiplication & Proportion",
    sanskritName: "Anurupyena Sutra",
    shortExplanation:
      "Use proportion to scale numbers to a convenient working base, then multiply.",
    example: {
      problem: "48 × 46",
      steps: [
        "Working base 50 (half of 100): deficits −2 and −4",
        "Cross-subtract: 48 − 4 = 44; halve it → 22",
        "Multiply deficits: 2 × 4 = 08",
        "Result → 2208",
      ],
      answer: 2208,
    },
  },
  "nikhilam-division": {
    id: "nikhilam-division",
    name: "Division by Nikhilam",
    sanskritName: "Nikhilam Navatashcaramam Dashatah",
    shortExplanation:
      "Divide by numbers just below a power of 10 by using the complement of the divisor.",
    example: {
      problem: "124 ÷ 9 (Quotient)",
      steps: [
        "Complement of 9 from 10 is 1",
        "Bring down 1, add 1×1=1 to 2 → 3",
        "Quotient → 13 (Remainder 7)",
      ],
      answer: 13,
    },
  },
  "paravartya-division": {
    id: "paravartya-division",
    name: "Division by Parāvartya",
    sanskritName: "Parāvartya Yojayet (Transpose & Apply)",
    shortExplanation:
      "Divide by numbers just above a base (like 11 or 12) by transposing the remaining digits.",
    example: {
      problem: "144 ÷ 12",
      steps: [
        "Base 10, divisor 12 → transpose +2 to −2",
        "Bring down 1, 4 − 2(1) = 2",
        "Quotient → 12",
      ],
      answer: 12,
    },
  },
  "argumental-division": {
    id: "argumental-division",
    name: "Argumental Division",
    sanskritName: "Dhvajanka (Flag Method)",
    shortExplanation:
      "Perform mental division cleanly by separating the flag digit and adjusting partial dividends.",
    example: {
      problem: "156 ÷ 13",
      steps: [
        "15 ÷ 13 = 1 remainder 2",
        "Bring down 6 → 26 ÷ 13 = 2",
        "Quotient → 12",
      ],
      answer: 12,
    },
  },
};

export function generateQuestion(techniqueId: TechniqueId): MathQuestion {
  const id = makeId();

  switch (techniqueId) {
    case "number-basics": {
      const n = randInt(11, 89);
      const answer = 100 - n;
      const tens = Math.floor(n / 10);
      const ones = n % 10;
      return {
        id,
        techniqueId,
        prompt: `100 − ${n} = ?`,
        answer,
        hint: `Subtract ${tens} from 9, and ${ones === 0 ? 0 : ones} from 10.`,
        explanationSteps: [
          `9 − ${tens} = ${9 - tens}`,
          ones === 0 ? `10 − 0 → 0 (carry 1)` : `10 − ${ones} = ${10 - ones}`,
          `Answer = ${answer}`,
        ],
      };
    }

    case "mult-near-10": {
      const a = randInt(6, 9);
      const b = randInt(6, 9);
      const answer = a * b;
      const da = 10 - a;
      const db = 10 - b;
      return {
        id,
        techniqueId,
        prompt: `${a} × ${b} = ?`,
        answer,
        hint: `Deficits from 10 are ${da} and ${db}. Cross-subtract ${a} − ${db}.`,
        explanationSteps: [
          `Deficits from 10: ${a} (−${da}), ${b} (−${db})`,
          `Left part: ${a} − ${db} = ${a - db}`,
          `Right part: ${da} × ${db} = ${da * db}`,
          `Answer = ${answer}`,
        ],
      };
    }

    case "mult-near-100": {
      const a = randInt(91, 99);
      const b = randInt(91, 99);
      const answer = a * b;
      const da = 100 - a;
      const db = 100 - b;
      const left = a - db;
      const right = da * db;
      return {
        id,
        techniqueId,
        prompt: `${a} × ${b} = ?`,
        answer,
        hint: `Deficits from 100 are ${da} and ${db}. Start with ${a} − ${db} = ${left}.`,
        explanationSteps: [
          `Deficits from 100: ${a} (−${da}), ${b} (−${db})`,
          `Cross-subtract: ${a} − ${db} = ${left}`,
          `Multiply deficits: ${da} × ${db} = ${String(right).padStart(2, "0")}`,
          `Answer = ${answer}`,
        ],
      };
    }

    case "mult-near-1000": {
      const a = randInt(991, 999);
      const b = randInt(991, 999);
      const answer = a * b;
      const da = 1000 - a;
      const db = 1000 - b;
      const left = a - db;
      const right = String(da * db).padStart(3, "0");
      return {
        id,
        techniqueId,
        prompt: `${a} × ${b} = ?`,
        answer,
        hint: `Deficits from 1000 are ${da} and ${db}. Left part is ${a} − ${db} = ${left}.`,
        explanationSteps: [
          `Deficits from 1000: ${a} (−${da}), ${b} (−${db})`,
          `Cross-subtract: ${a} − ${db} = ${left}`,
          `Multiply deficits (3 digits): ${da} × ${db} = ${right}`,
          `Answer = ${answer}`,
        ],
      };
    }

    case "squares-ending-5": {
      const tens = randInt(1, 9);
      const n = tens * 10 + 5;
      const answer = n * n;
      return {
        id,
        techniqueId,
        prompt: `${n}² = ?`,
        answer,
        hint: `Multiply ${tens} by ${tens + 1}, then append 25.`,
        explanationSteps: [
          `Tens digit: ${tens}`,
          `${tens} × (${tens} + 1) = ${tens * (tens + 1)}`,
          `Append 25 → ${answer}`,
        ],
      };
    }

    case "squares-near-base": {
      const n = randInt(91, 99);
      const answer = n * n;
      const d = 100 - n;
      return {
        id,
        techniqueId,
        prompt: `${n}² = ?`,
        answer,
        hint: `Deficit from 100 is ${d}. Subtract ${d} from ${n}, then append ${d}².`,
        explanationSteps: [
          `Deficit from 100: ${d}`,
          `${n} − ${d} = ${n - d}`,
          `${d}² = ${String(d * d).padStart(2, "0")}`,
          `Answer = ${answer}`,
        ],
      };
    }

    case "crosswise-mult": {
      const a = randInt(12, 34);
      const b = randInt(12, 34);
      const answer = a * b;
      const a1 = Math.floor(a / 10);
      const a0 = a % 10;
      const b1 = Math.floor(b / 10);
      const b0 = b % 10;
      return {
        id,
        techniqueId,
        prompt: `${a} × ${b} = ?`,
        answer,
        hint: `Units: ${a0}×${b0}, Crosswise: (${a1}×${b0})+(${a0}×${b1}), Tens: ${a1}×${b1}.`,
        explanationSteps: [
          `Units: ${a0} × ${b0} = ${a0 * b0}`,
          `Crosswise: (${a1}×${b0}) + (${a0}×${b1}) = ${a1 * b0 + a0 * b1}`,
          `Tens: ${a1} × ${b1} = ${a1 * b1}`,
          `Combine with carries → ${answer}`,
        ],
      };
    }

    case "compound-mult": {
      const a = randInt(46, 49);
      const b = randInt(46, 49);
      const answer = a * b;
      const da = 50 - a;
      const db = 50 - b;
      return {
        id,
        techniqueId,
        prompt: `${a} × ${b} = ?`,
        answer,
        hint: `Use base 50 (half of 100). Deficits are ${da} and ${db}.`,
        explanationSteps: [
          `Cross-subtract from 50-base: ${a} − ${db} = ${a - db}`,
          `Halve for base 50: ${(a - db) / 2}`,
          `Multiply deficits: ${da} × ${db} = ${da * db}`,
          `Answer = ${answer}`,
        ],
      };
    }

    case "nikhilam-division": {
      const q = randInt(11, 24);
      const dividend = q * 9;
      return {
        id,
        techniqueId,
        prompt: `${dividend} ÷ 9 = ?`,
        answer: q,
        hint: `Use Nikhilam base 10: complement of 9 is 1.`,
        explanationSteps: [
          `Divisor 9 has complement 1 from 10`,
          `Divide ${dividend} by 9 → ${q}`,
        ],
      };
    }

    case "paravartya-division": {
      const divisor = randInt(11, 13);
      const q = randInt(11, 22);
      const dividend = divisor * q;
      return {
        id,
        techniqueId,
        prompt: `${dividend} ÷ ${divisor} = ?`,
        answer: q,
        hint: `Transpose the last digit of ${divisor} and apply.`,
        explanationSteps: [
          `Divisor ${divisor} → transpose +${divisor - 10} to −${divisor - 10}`,
          `${dividend} ÷ ${divisor} = ${q}`,
        ],
      };
    }

    case "argumental-division": {
      const divisor = randInt(12, 19);
      const q = randInt(11, 19);
      const dividend = divisor * q;
      return {
        id,
        techniqueId,
        prompt: `${dividend} ÷ ${divisor} = ?`,
        answer: q,
        hint: `Use the flag digit ${divisor % 10} to adjust partial dividends.`,
        explanationSteps: [
          `Flag digit is ${divisor % 10}, base digit is 1`,
          `${dividend} ÷ ${divisor} = ${q}`,
        ],
      };
    }
  }
}

export function validateAnswer(question: MathQuestion, userAnswer: number): boolean {
  return Number.isFinite(userAnswer) && userAnswer === question.answer;
}

export function generateQuestionSet(
  techniqueId: TechniqueId,
  count: number,
  bossTechniques?: TechniqueId[]
): MathQuestion[] {
  const pool = bossTechniques && bossTechniques.length > 0 ? bossTechniques : [techniqueId];
  const questions: MathQuestion[] = [];
  for (let i = 0; i < count; i++) {
    const chosen = pool[i % pool.length] ?? techniqueId;
    questions.push(generateQuestion(chosen));
  }
  return questions;
}
