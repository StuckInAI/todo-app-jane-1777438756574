'use client';

import { useState } from 'react';
import TodoList from '@/components/TodoList';
import AddTodo from '@/components/AddTodo';
import FilterTabs from '@/components/FilterTabs';

export type FilterType = 'all' | 'active' | 'completed';

export type Todo = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');

  const addTodo = (text: string) => {
    if (!text.trim()) return;
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text: text.trim(),
      completed: false,
      createdAt: new Date(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const editTodo = (id: string, newText: string) => {
    if (!newText.trim()) return;
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: newText.trim() } : todo
      )
    );
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <main className="min-h-screen bg-gradient-to-br from-violet-100 via-purple-50 to-indigo-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600 mb-2">
            My Todos
          </h1>
          <p className="text-gray-500 text-lg">
            Stay organized and get things done
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 text-center shadow-sm border border-white/50">
            <div className="text-3xl font-bold text-gray-800">{todos.length}</div>
            <div className="text-sm text-gray-500 font-medium mt-1">Total</div>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 text-center shadow-sm border border-white/50">
            <div className="text-3xl font-bold text-violet-600">{activeCount}</div>
            <div className="text-sm text-gray-500 font-medium mt-1">Active</div>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 text-center shadow-sm border border-white/50">
            <div className="text-3xl font-bold text-emerald-500">{completedCount}</div>
            <div className="text-sm text-gray-500 font-medium mt-1">Done</div>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/60 overflow-hidden">
          <div className="p-6">
            <AddTodo onAdd={addTodo} />
          </div>

          <div className="px-6 pb-2">
            <FilterTabs
              filter={filter}
              onFilterChange={setFilter}
              activeCount={activeCount}
              completedCount={completedCount}
            />
          </div>

          <div className="px-4 pb-4">
            <TodoList
              todos={filteredTodos}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={editTodo}
            />
          </div>

          {completedCount > 0 && filter !== 'active' && (
            <div className="px-6 py-4 border-t border-gray-100 flex justify-end">
              <button
                onClick={clearCompleted}
                className="text-sm text-red-400 hover:text-red-600 font-medium transition-colors duration-200"
              >
                Clear completed ({completedCount})
              </button>
            </div>
          )}
        </div>

        <p className="text-center text-gray-400 text-sm mt-6">
          {activeCount === 0 && todos.length > 0
            ? '🎉 All tasks completed!'
            : activeCount > 0
            ? `${activeCount} task${activeCount !== 1 ? 's' : ''} remaining`
            : 'Add your first task above'}
        </p>
      </div>
    </main>
  );
}
