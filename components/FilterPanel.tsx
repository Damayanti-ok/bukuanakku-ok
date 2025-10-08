
import React, { useState } from 'react';
import { AgeGroup, BookType, StoryTheme, LearningObjective, Filters } from '../types';

interface FilterPanelProps {
  filters: Filters;
  onFilterChange: <K extends keyof Filters>(category: K, value: Filters[K] extends Set<infer U> ? U : never) => void;
  onResetFilters: () => void;
}

const FilterCheckbox = <T,>({ label, isChecked, onChange }: { label: string, isChecked: boolean, onChange: (checked: boolean) => void }) => (
  <label className="flex items-center space-x-3 cursor-pointer">
    <div className="relative">
      <input type="checkbox" className="sr-only" checked={isChecked} onChange={(e) => onChange(e.target.checked)} />
      <div className={`w-5 h-5 rounded-md border-2 transition-all duration-200 ${isChecked ? 'bg-brand-green border-brand-green' : 'bg-white border-gray-300'}`}></div>
      {isChecked && (
        <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      )}
    </div>
    <span className="text-brand-brown select-none">{label}</span>
  </label>
);

const FilterSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="py-4 border-b border-brand-pink/50">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center text-left">
        <h3 className="font-bold text-lg text-brand-brown">{title}</h3>
         <svg className={`w-5 h-5 text-brand-brown transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div className={`mt-3 space-y-2 overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
        {children}
      </div>
    </div>
  );
};

const FilterPanel: React.FC<FilterPanelProps> = ({ filters, onFilterChange, onResetFilters }) => {
  return (
    <aside className="w-full lg:w-72 xl:w-80 bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg self-start">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-display text-brand-brown">Filter Buku</h2>
        <button onClick={onResetFilters} className="text-sm text-brand-brown/70 hover:text-brand-brown underline transition">Reset</button>
      </div>
      
      <FilterSection title="Kelompok Usia">
        {Object.values(AgeGroup).map(value => (
          <FilterCheckbox key={value} label={value} isChecked={filters.ageGroup.has(value)} onChange={() => onFilterChange('ageGroup', value)} />
        ))}
      </FilterSection>

      <FilterSection title="Jenis Buku">
        {Object.values(BookType).map(value => (
          <FilterCheckbox key={value} label={value} isChecked={filters.bookType.has(value)} onChange={() => onFilterChange('bookType', value)} />
        ))}
      </FilterSection>

      <FilterSection title="Tema Cerita">
        {Object.values(StoryTheme).map(value => (
          <FilterCheckbox key={value} label={value} isChecked={filters.storyTheme.has(value)} onChange={() => onFilterChange('storyTheme', value)} />
        ))}
      </FilterSection>

      <FilterSection title="Tujuan Pembelajaran">
        {Object.values(LearningObjective).map(value => (
          <FilterCheckbox key={value} label={value} isChecked={filters.learningObjective.has(value)} onChange={() => onFilterChange('learningObjective', value)} />
        ))}
      </FilterSection>
    </aside>
  );
};

export default FilterPanel;
