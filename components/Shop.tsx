import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store/store';
import { buyItem } from '../store/slices/inventorySlice';
import { equipItem } from '../store/slices/userSlice';
import { SHOP_ITEMS } from '../constants';

export const Shop: React.FC = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.user);
  const inventory = useSelector((state: RootState) => state.inventory);

  const handleBuy = (itemId: string) => {
    dispatch(buyItem(itemId));
  };

  const handleEquip = (item: typeof SHOP_ITEMS[0]) => {
    dispatch(equipItem({ slot: item.slot, itemId: item.id }));
  };

  const isOwned = (id: string) => inventory.ownedItemIds.includes(id);
  const isEquipped = (id: string) => Object.values(user.equippedItems).includes(id);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {SHOP_ITEMS.map((item) => {
        const owned = isOwned(item.id);
        const equipped = isEquipped(item.id);
        const canAfford = user.gold >= item.cost;

        return (
          <div key={item.id} className="bg-rpg-card border border-slate-700 rounded-lg p-4 flex flex-col justify-between hover:border-slate-500 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <div className="text-4xl bg-slate-900 p-2 rounded-lg">{item.icon}</div>
              <span className="text-xs font-mono text-slate-500 px-2 py-1 bg-slate-900 rounded">
                {item.slot}
              </span>
            </div>
            
            <h3 className="font-bold text-lg text-white">{item.name}</h3>
            <p className="text-sm text-slate-400 mb-2">{item.description}</p>
            <p className="text-xs text-rpg-xp mb-4">{item.statBonus}</p>

            <div className="mt-auto">
              {!owned ? (
                <button
                  onClick={() => handleBuy(item.id)}
                  disabled={!canAfford}
                  className={`w-full py-2 rounded font-bold transition-all ${
                    canAfford 
                      ? 'bg-rpg-gold text-slate-900 hover:bg-yellow-300' 
                      : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  Buy ({item.cost}g)
                </button>
              ) : (
                <button
                  onClick={() => handleEquip(item)}
                  disabled={equipped}
                  className={`w-full py-2 rounded font-bold border-2 ${
                    equipped
                      ? 'bg-slate-700 border-slate-700 text-slate-400 cursor-default'
                      : 'bg-transparent border-rpg-success text-rpg-success hover:bg-rpg-success/10'
                  }`}
                >
                  {equipped ? 'Equipped' : 'Equip'}
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
