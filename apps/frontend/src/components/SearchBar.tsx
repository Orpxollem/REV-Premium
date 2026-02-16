'use client';
import { useFilterStore } from '@/store/useFilterStore';
import { Search } from 'lucide-react';

export default function SearchBar() {
  const { search, setSearch } = useFilterStore();

  return (
    <div className="relative max-w-[300px] mx-auto mb-6">
      <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
        <Search className="h-3 w-3 text-gray-400" />
      </div>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search ....."
        className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-sm text-black text-sm uppercase tracking-tighter focus:outline-none focus:border-rev-gold transition-colors font-light placeholder:text-gray-400"
      />
    </div>
  );
}