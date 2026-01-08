import React, { useState } from 'react';
import { Provider, useSelector, useDispatch } from 'react-redux';
import { store, RootState } from './store/store';
import { UserProfile } from './components/UserProfile';
import { TaskItem } from './components/TaskItem';
import { Shop } from './components/Shop';
import { addTask } from './store/slices/tasksSlice';
import { Difficulty } from './types';
import { v4 as uuidv4 } from 'uuid';

const GameContainer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'tasks' | 'shop'>('tasks');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDifficulty, setNewTaskDifficulty] = useState<Difficulty>(Difficulty.EASY);

  const tasks = useSelector((state: RootState) => state.tasks.items);
  const dispatch = useDispatch();

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTaskTitle.trim()) {
      dispatch(addTask({ title: newTaskTitle, difficulty: newTaskDifficulty }));
      setNewTaskTitle('');
    }
  };

  return (
    <div className="min-h-screen p-4 sm:p-8 max-w-4xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-rpg-gold to-rpg-xp mb-2">
          CREATIVE PULSE
        </h1>
        <p className="text-slate-400">Level up your life, one task at a time.</p>
      </header>

      <UserProfile />

      {/* Navigation Tabs */}
      <div className="flex space-x-2 mb-6 border-b border-slate-700 pb-1">
        <button
          onClick={() => setActiveTab('tasks')}
          className={`flex-1 py-3 text-center font-bold rounded-t-lg transition-colors ${activeTab === 'tasks'
            ? 'bg-slate-700 text-white border-b-2 border-rpg-gold'
            : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'
            }`}
        >
          Quest Log ({tasks.filter(t => !t.completed).length})
        </button>
        <button
          onClick={() => setActiveTab('shop')}
          className={`flex-1 py-3 text-center font-bold rounded-t-lg transition-colors ${activeTab === 'shop'
            ? 'bg-slate-700 text-white border-b-2 border-rpg-gold'
            : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'
            }`}
        >
          Item Shop
        </button>
      </div>

      <div className="min-h-[400px]">
        {activeTab === 'tasks' && (
          <div className="space-y-6">
            {/* Add Task Form */}
            <form onSubmit={handleAddTask} className="bg-slate-900 p-4 rounded-lg border border-slate-700 flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="New Quest Title..."
                className="flex-1 bg-slate-800 border-none rounded px-4 py-2 text-white focus:ring-2 focus:ring-rpg-xp outline-none"
              />
              <select
                value={newTaskDifficulty}
                onChange={(e) => setNewTaskDifficulty(e.target.value as Difficulty)}
                className="bg-slate-800 text-white rounded px-4 py-2 outline-none cursor-pointer"
              >
                {Object.values(Difficulty).map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
              <button
                type="submit"
                className="bg-rpg-xp hover:bg-purple-500 text-white font-bold px-6 py-2 rounded transition-colors"
              >
                Add
              </button>
            </form>

            {/* Task List */}
            <div>
              {tasks.length === 0 ? (
                <div className="text-center text-slate-500 py-12">
                  No active quests. Add one above!
                </div>
              ) : (
                tasks.map(task => (
                  <TaskItem key={task.id} task={task} />
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'shop' && (
          <Shop />
        )}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <GameContainer />
    </Provider>
  );
};

export default App;
