import { configureStore } from '@reduxjs/toolkit';
import tasksReducer from './slices/tasksSlice';
import userReducer from './slices/userSlice';
import inventoryReducer from './slices/inventorySlice';

// Load state from local storage
const loadState = () => {
  try {
    const serializedState = localStorage.getItem('life-rpg-state');
    if (serializedState === null) {
      return undefined;
    }
    return JSON.parse(serializedState);
  } catch (err) {
    return undefined;
  }
};

// Save state to local storage
const saveState = (state: any) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('life-rpg-state', serializedState);
  } catch {
    // ignore write errors
  }
};

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    user: userReducer,
    inventory: inventoryReducer,
  },
  preloadedState: loadState(),
});

// Subscribe to store updates to save state
store.subscribe(() => {
  saveState({
    tasks: store.getState().tasks,
    user: store.getState().user,
    inventory: store.getState().inventory,
  });
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
