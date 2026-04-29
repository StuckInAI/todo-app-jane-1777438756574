'use client';

import type { FilterType } from '@/app/page';

type FilterTabsProps = {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
  completedCount: number;
};

export default function FilterTabs({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
}: FilterTabsProps) {
  const tabs: { label: string; value: FilterType; count?: number }[] = [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'active', count: activeCount },
    { label: 'Completed', value: 'completed', count: completedCount },
  ];

  return (
    <div className="flex gap-1 bg-gray-100/80 rounded-2xl p-1">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onFilterChange(tab.value)}
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-xl text-sm font-medium transition-all duration-200 ${
            filter === tab.value
              ? 'bg-white text-violet-600 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {tab.label}
          {tab.count !== undefined && tab.count > 0 && (
            <span
              className={`text-xs px-1.5 py-0.5 rounded-full font-semibold ${
                filter === tab.value
                  ? 'bg-violet-100 text-violet-600'
                  : 'bg-gray-200 text-gray-500'
              }`}
            >
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
