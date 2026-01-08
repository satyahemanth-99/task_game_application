import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { InventoryState, Item } from '../../types';
import { SHOP_ITEMS } from '../../constants';

const initialState: InventoryState = {
  ownedItemIds: [],
  shopItems: SHOP_ITEMS,
};

const inventorySlice = createSlice({
  name: 'inventory',
  initialState,
  reducers: {
    buyItem: (state, action: PayloadAction<string>) => {
      const itemId = action.payload;
      if (!state.ownedItemIds.includes(itemId)) {
        state.ownedItemIds.push(itemId);
      }
    },
  },
});

export const { buyItem } = inventorySlice.actions;
export default inventorySlice.reducer;
