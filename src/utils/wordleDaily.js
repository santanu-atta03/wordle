import { DAILY_WORDS } from "../data/dailyWords";

const EPOCH_UTC_MS = Date.UTC(2025, 0, 1);
const MS_PER_DAY = 86_400_000;
export const WORD_LENGTH = 5;
export const MAX_GUESSES = 6;

export function getTodayPuzzle(timeZone = "Asia/Kolkata") {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  const dateKey = formatter.format(new Date());
  const [year, month, day] = dateKey.split("-").map(Number);
  const currentUtcMidnight = Date.UTC(year, month - 1, day);
  const dayNumber = Math.max(
    0,
    Math.floor((currentUtcMidnight - EPOCH_UTC_MS) / MS_PER_DAY),
  );

  const index = dayNumber % DAILY_WORDS.length;
  const entry = DAILY_WORDS[index] || {
    word: "CRANE",
    hint: "A tall machine for lifting heavy loads—or a bird with long legs.",
  };

  return {
    dateKey,
    dayNumber,
    word: entry.word.toUpperCase(),
    hint: entry.hint,
  };
}

export function evaluateGuess(guessRaw, targetRaw) {
  const guess = guessRaw.toUpperCase();
  const target = targetRaw.toUpperCase();

  const statuses = Array(WORD_LENGTH).fill("grey");
  const remainingCounts = {};

  // Pass 1: Exact letter & position -> green
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guess[i] === target[i]) {
      statuses[i] = "green";
    } else {
      const ch = target[i];
      remainingCounts[ch] = (remainingCounts[ch] || 0) + 1;
    }
  }

  // Pass 2: Correct letter, wrong position -> orange
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (statuses[i] !== "green") {
      const ch = guess[i];
      if (remainingCounts[ch] > 0) {
        statuses[i] = "orange";
        remainingCounts[ch] -= 1;
      }
    }
  }

  return guess.split("").map((letter, idx) => ({
    letter,
    status: statuses[idx],
  }));
}