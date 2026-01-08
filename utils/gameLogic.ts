import { Difficulty } from '../types';

/**
 * Calculates XP required to reach the NEXT level.
 * Formula: Base (100) * (Level ^ 1.5)
 */
export const calculateNextLevelXp = (level: number): number => {
  const baseXP = 100;
  return Math.floor(baseXP * Math.pow(level, 1.5));
};

/**
 * Calculates rewards based on difficulty.
 */
export const calculateTaskRewards = (difficulty: Difficulty): { xp: number; gold: number } => {
  switch (difficulty) {
    case Difficulty.HARD:
      return { xp: 50, gold: 30 };
    case Difficulty.MEDIUM:
      return { xp: 20, gold: 15 };
    case Difficulty.EASY:
    default:
      return { xp: 10, gold: 5 };
  }
};

/**
 * Checks if user levels up.
 * Returns new stats if level up occurs, otherwise null.
 */
export const processLevelUp = (
  currentXP: number,
  currentLevel: number,
  xpToNext: number
): { newLevel: number; newCurrentXP: number; newNextLevelXP: number } | null => {
  if (currentXP >= xpToNext) {
    let remainingXP = currentXP - xpToNext;
    let nextLevel = currentLevel + 1;
    let nextLevelReq = calculateNextLevelXp(nextLevel);

    // Handle multiple level ups at once (rare but possible)
    while (remainingXP >= nextLevelReq) {
      remainingXP -= nextLevelReq;
      nextLevel++;
      nextLevelReq = calculateNextLevelXp(nextLevel);
    }

    return {
      newLevel: nextLevel,
      newCurrentXP: remainingXP,
      newNextLevelXP: nextLevelReq,
    };
  }
  return null;
};
