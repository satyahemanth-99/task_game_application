import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UserStats, ItemSlot } from '../../types';
import { calculateNextLevelXp, processLevelUp } from '../../utils/gameLogic';
import { completeTask } from './tasksSlice';
import { buyItem } from './inventorySlice';
import { SHOP_ITEMS } from '../../constants';

const initialState: UserStats = {
  level: 1,
  currentXP: 0,
  xpToNextLevel: calculateNextLevelXp(1),
  gold: 0,
  equippedItems: {
    [ItemSlot.HEAD]: null,
    [ItemSlot.MAIN_HAND]: null,
    [ItemSlot.OFF_HAND]: null,
  },
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    equipItem: (state, action: PayloadAction<{ slot: ItemSlot; itemId: string }>) => {
      const { slot, itemId } = action.payload;
      state.equippedItems[slot] = itemId;
    },
    unequipItem: (state, action: PayloadAction<ItemSlot>) => {
      state.equippedItems[action.payload] = null;
    }
  },
  extraReducers: (builder) => {
    // Handle rewards when a task is completed
    builder.addCase(completeTask, (state, action) => {
      // Note: In a real app, we might need access to the task data here.
      // Since completeTask only passes ID, and we can't easily access tasksSlice state here inside the reducer,
      // we usually use a Thunk or pass the reward data in the payload.
      // TO FIX THIS FOR THE PROTOTYPE WITHOUT THUNKS:
      // We will rely on the UI dispatching an action that includes reward data, 
      // OR we assume the action payload contains the needed data.
      
      // However, to strictly follow the prompt "TaskItem... dispatch the completeTask action",
      // we need a way to get the reward.
      
      // *Correction*: We will assume the action payload for `completeTask` 
      // is modified to include the reward details for the sake of the reducer, 
      // or we handle this in a `rewardUser` action. 
      
      // Ideally: dispatch(completeTask({ id, xp, gold }))
      // Let's adjust this behavior. We will catch a generic action or use a specific one.
      // For now, let's assume the UI sends the necessary data in a separate action 
      // or we modify the pattern slightly for robustness.
      
      // *Strategy*: We'll listen to a specific action `user/grantReward` dispatched alongside `completeTask`.
    });

    // Handle Gold deduction when buying items
    builder.addCase(buyItem, (state, action) => {
      const item = SHOP_ITEMS.find(i => i.id === action.payload);
      if (item && state.gold >= item.cost) {
        state.gold -= item.cost;
      }
    });
  },
});

// We need a specific action to grant rewards that carries the amounts
export const grantReward = createSlice({
    name: 'rewards',
    initialState: {},
    reducers: {
        trigger: (state, action: PayloadAction<{xp: number, gold: number}>) => {}
    }
});

// Re-creating the slice to include the reward logic properly
const finalUserSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
      equipItem: (state, action: PayloadAction<{ slot: ItemSlot; itemId: string }>) => {
        const { slot, itemId } = action.payload;
        state.equippedItems[slot] = itemId;
      },
      addRewards: (state, action: PayloadAction<{ xp: number; gold: number }>) => {
          const { xp, gold } = action.payload;
          state.gold += gold;
          
          let newXP = state.currentXP + xp;
          let currentLevel = state.level;
          let xpNeeded = state.xpToNextLevel;

          const levelUpData = processLevelUp(newXP, currentLevel, xpNeeded);
          
          if (levelUpData) {
              state.level = levelUpData.newLevel;
              state.currentXP = levelUpData.newCurrentXP;
              state.xpToNextLevel = levelUpData.newNextLevelXP;
          } else {
              state.currentXP = newXP;
          }
      }
    },
    extraReducers: (builder) => {
        builder.addCase(buyItem, (state, action) => {
            const item = SHOP_ITEMS.find(i => i.id === action.payload);
            if (item && state.gold >= item.cost) {
              state.gold -= item.cost;
            }
          });
    }
});

export const { equipItem, addRewards } = finalUserSlice.actions;
export default finalUserSlice.reducer;
