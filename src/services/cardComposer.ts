import { randomInt } from 'node:crypto';

const ODDS = [
  { value: 0, threshold: 50 }, // 50%
  { value: 1, threshold: 80 }, // 30%
  { value: 10, threshold: 95 }, // 15%
  { value: 100, threshold: 99 }, // 4%
  { value: 1000, threshold: 100 }, // 1%
];

/*
 * API endpoint to fetch a scratchcard.
 *
 * Generates an array of values for the scratchcard.
 * Each value represents the reward amount for a specific scratch area.
 */

export function getValues(): number[] {
  // Array to store the generated values
  const values: number[] = [];

  // Generate values for each position on the scratchcard
  for (let i = 0; i < 4; i++) {
    // Generates a whole number between 0 and 99
    const roll = randomInt(0, 100);

    const result = ODDS.find((o) => roll < o.threshold);
    values.push(result ? result.value : 0);
  }

  return values;
}
