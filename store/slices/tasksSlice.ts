import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Task, Difficulty } from '../../types';
import { calculateTaskRewards } from '../../utils/gameLogic';
import { v4 as uuidv4 } from 'uuid';

interface TasksState {
  items: Task[];
}

const initialRewards = calculateTaskRewards(Difficulty.EASY);

const initialState: TasksState = {
  items: [
    {
      id: '1',
      title: 'Setup Life RPG',
      difficulty: Difficulty.EASY,
      completed: false,
      rewardXP: initialRewards.xp,
      rewardGold: initialRewards.gold,
    }
  ],
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<{ title: string; difficulty: Difficulty }>) => {
      const { title, difficulty } = action.payload;
      const rewards = calculateTaskRewards(difficulty);
      const newTask: Task = {
        id: uuidv4(),
        title,
        difficulty,
        completed: false,
        rewardXP: rewards.xp,
        rewardGold: rewards.gold,
      };
      state.items.push(newTask);
    },
    removeTask: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(task => task.id !== action.payload);
    },
    // The actual rewards logic is handled in userSlice via extraReducers
    toggleTaskCompletion: (state, action: PayloadAction<string>) => {
      const task = state.items.find(t => t.id === action.payload);
      if (task) {
        // We only allow completing a task once for rewards in this simple RPG version
        // If unchecking, we don't take away rewards (to keep it positive), 
        // but for this prototype, we'll assume tasks are just "Done" and deleted or archived.
        // However, to support toggling:
        task.completed = !task.completed;
      }
    },
    // Specific action to mark done, used to trigger rewards
    completeTask: (state, action: PayloadAction<string>) => {
       const task = state.items.find(t => t.id === action.payload);
       if(task && !task.completed) {
           task.completed = true;
       }
    }
  },
});

export const { addTask, removeTask, toggleTaskCompletion, completeTask } = tasksSlice.actions;
export default tasksSlice.reducer;