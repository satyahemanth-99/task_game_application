import { Item, ItemSlot } from './types';

export const SHOP_ITEMS: Item[] = [
  {
    id: 'wood_sword',
    name: 'Wooden Sword',
    cost: 50,
    slot: ItemSlot.MAIN_HAND,
    icon: '🗡️',
    description: 'A beginner\'s weapon.',
    statBonus: '+1 Focus'
  },
  {
    id: 'iron_shield',
    name: 'Iron Shield',
    cost: 120,
    slot: ItemSlot.OFF_HAND,
    icon: '🛡️',
    description: 'Blocks distractions.',
    statBonus: '+2 Defense'
  },
  {
    id: 'wizard_hat',
    name: 'Wizard Hat',
    cost: 200,
    slot: ItemSlot.HEAD,
    icon: '🧙‍♂️',
    description: 'Magical thinking cap.',
    statBonus: '+5 Intelligence'
  },
  {
    id: 'golden_sword',
    name: 'Excalibur',
    cost: 500,
    slot: ItemSlot.MAIN_HAND,
    icon: '⚔️',
    description: 'Slay the hardest tasks.',
    statBonus: '+10 Power'
  },
  {
    id: 'crown',
    name: 'King\'s Crown',
    cost: 1000,
    slot: ItemSlot.HEAD,
    icon: '👑',
    description: 'Rule your schedule.',
    statBonus: '+50 Charisma'
  },
  {
    id: 'potion',
    name: 'Coffee Potion',
    cost: 15,
    slot: ItemSlot.OFF_HAND,
    icon: '☕',
    description: 'Temporary energy boost.',
    statBonus: '+5 Speed'
  }
];
