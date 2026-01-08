export enum Difficulty {
  EASY = 'Easy',
  MEDIUM = 'Medium',
  HARD = 'Hard',
}

export interface Task {
  id: string;
  title: string;
  difficulty: Difficulty;
  completed: boolean;
  rewardXP: number;
  rewardGold: number;
}

export enum ItemSlot {
  MAIN_HAND = 'mainHand',
  OFF_HAND = 'offHand',
  HEAD = 'head',
}

export interface Item {
  id: string;
  name: string;
  cost: number;
  slot: ItemSlot;
  icon: string; // Emoji or generic placeholder for now
  description: string;
  statBonus: string; // Flavour text e.g., "+5 Productivity"
}

export interface EquippedItems {
  [ItemSlot.HEAD]: string | null; // Item ID
  [ItemSlot.MAIN_HAND]: string | null;
  [ItemSlot.OFF_HAND]: string | null;
}

export interface UserStats {
  level: number;
  currentXP: number;
  xpToNextLevel: number;
  gold: number;
  equippedItems: EquippedItems;
}

export interface InventoryState {
  ownedItemIds: string[];
  shopItems: Item[];
}

export interface TasksState {
  items: Task[];
}

// Global Store State
export interface RootState {
  tasks: TasksState;
  user: UserStats;
  inventory: InventoryState;
}
