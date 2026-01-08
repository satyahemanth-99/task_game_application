import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { ProgressBar } from './ui/ProgressBar';
import { SHOP_ITEMS } from '../constants';
import { ItemSlot } from '../types';

export const UserProfile: React.FC = () => {
  const user = useSelector((state: RootState) => state.user);

  // Helper to find item details from ID
  const getItem = (id: string | null) => SHOP_ITEMS.find(i => i.id === id);

  const headItem = getItem(user.equippedItems[ItemSlot.HEAD]);
  const mainHandItem = getItem(user.equippedItems[ItemSlot.MAIN_HAND]);
  const offHandItem = getItem(user.equippedItems[ItemSlot.OFF_HAND]);

  return (
    <div className="bg-rpg-card rounded-xl p-6 shadow-xl border border-slate-700 mb-6">
      <div className="flex flex-col md:flex-row gap-6 items-center">
        
        {/* Avatar Representation */}
        <div className="relative w-32 h-32 bg-slate-900 rounded-full border-4 border-rpg-gold flex items-center justify-center shrink-0">
          <div className="text-6xl">🧑‍🚀</div>
          {/* Equipment Overlays (Simple Emoji placement) */}
          {headItem && <div className="absolute -top-4 text-4xl animate-bounce">{headItem.icon}</div>}
          {mainHandItem && <div className="absolute -left-2 bottom-0 text-3xl">{mainHandItem.icon}</div>}
          {offHandItem && <div className="absolute -right-2 bottom-0 text-3xl">{offHandItem.icon}</div>}
          
          <div className="absolute -bottom-3 bg-rpg-gold text-slate-900 text-xs font-bold px-3 py-1 rounded-full">
            Lvl {user.level}
          </div>
        </div>

        {/* Stats */}
        <div className="flex-1 w-full space-y-4">
          <div className="flex justify-between items-end">
            <h2 className="text-2xl font-bold text-white">Adventurer</h2>
            <div className="text-rpg-gold font-mono text-xl flex items-center gap-2">
              <span>💰</span> {user.gold}
            </div>
          </div>

          <ProgressBar 
            current={user.currentXP} 
            max={user.xpToNextLevel} 
            label="Experience" 
            colorClass="bg-gradient-to-r from-purple-500 to-pink-500" 
          />

          <div className="grid grid-cols-3 gap-2 mt-4 text-xs text-slate-400">
             <div className="bg-slate-900 p-2 rounded text-center border border-slate-700">
               <span className="block text-slate-500 uppercase text-[10px]">Head</span>
               <span className="text-white">{headItem?.name || 'Empty'}</span>
             </div>
             <div className="bg-slate-900 p-2 rounded text-center border border-slate-700">
               <span className="block text-slate-500 uppercase text-[10px]">Main Hand</span>
               <span className="text-white">{mainHandItem?.name || 'Empty'}</span>
             </div>
             <div className="bg-slate-900 p-2 rounded text-center border border-slate-700">
               <span className="block text-slate-500 uppercase text-[10px]">Off Hand</span>
               <span className="text-white">{offHandItem?.name || 'Empty'}</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
