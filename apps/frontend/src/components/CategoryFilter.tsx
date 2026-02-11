'use client';
import { useFilterStore } from '@/store/useFilterStore';
import { cn } from '@/lib/utils';

const categories = ['All', 'Floral', 'Fruity', 'Woody', 'Vanilla'];

export default function CategoryFilter() {
  const { category, setCategory } = useFilterStore();

  return (
    <div className="flex flex-wrap justify-center gap-3 py-4">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setCategory(cat)}
          className={cn(
            "px-6 py-2 text-[10px] uppercase tracking-[0.2em] font-bold transition-all border",
            category === cat 
              ? "bg-rev-plum border-rev-plum text-white" 
              : "bg-white border-gray-200 text-gray-400 hover:border-rev-gold hover:text-rev-gold"
          )}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}