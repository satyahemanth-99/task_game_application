import React from 'react';
import { useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { Task, Difficulty } from '../types';
import { completeTask, removeTask } from '../store/slices/tasksSlice';
import { addRewards } from '../store/slices/userSlice';
import { AppDispatch } from '../store/store';

interface TaskItemProps {
  task: Task;
}

export const TaskItem: React.FC<TaskItemProps> = ({ task }) => {
  const dispatch = useDispatch<AppDispatch>();

  const handleComplete = () => {
    if (!task.completed) {
      // Dispatch rewards first so user sees updates
      dispatch(addRewards({ xp: task.rewardXP, gold: task.rewardGold }));
      // Mark as complete (and potentially remove or move to bottom)
      dispatch(completeTask(task.id));
      
      // Auto-remove after short delay for cleanup (optional UX choice)
      setTimeout(() => {
         dispatch(removeTask(task.id));
      }, 800);
    }
  };

  const getDifficultyColor = (diff: Difficulty) => {
    switch (diff) {
      case Difficulty.HARD: return 'bg-red-900/50 text-red-200 border-red-800';
      case Difficulty.MEDIUM: return 'bg-yellow-900/50 text-yellow-200 border-yellow-800';
      case Difficulty.EASY: return 'bg-green-900/50 text-green-200 border-green-800';
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className={`p-4 mb-3 rounded-lg border border-slate-700 bg-slate-800 shadow-lg flex items-center justify-between group relative overflow-hidden`}
    >
      <div className="flex items-center gap-4 z-10">
        <button
          onClick={handleComplete}
          className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-200 
            ${task.completed ? 'bg-rpg-success border-rpg-success' : 'border-slate-500 hover:border-rpg-gold'}
          `}
        >
          {task.completed && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-white font-bold"
            >
              ✓
            </motion.span>
          )}
        </button>
        
        <div>
          <h3 className={`font-semibold text-lg ${task.completed ? 'line-through text-slate-500' : 'text-slate-100'}`}>
            {task.title}
          </h3>
          <div className="flex gap-2 text-xs mt-1">
            <span className={`px-2 py-0.5 rounded border ${getDifficultyColor(task.difficulty)}`}>
              {task.difficulty}
            </span>
            <span className="text-rpg-xp flex items-center gap-1">
              +{task.rewardXP} XP
            </span>
            <span className="text-rpg-gold flex items-center gap-1">
              +{task.rewardGold} G
            </span>
          </div>
        </div>
      </div>

      {/* Rewards Popup Animation on Complete */}
      <AnimatePresence>
        {task.completed && (
          <motion.div
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: -20 }}
            exit={{ opacity: 0 }}
            className="absolute right-4 top-2 text-yellow-400 font-bold z-20 pointer-events-none"
          >
            +{task.rewardGold}g <br/> +{task.rewardXP}xp
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
