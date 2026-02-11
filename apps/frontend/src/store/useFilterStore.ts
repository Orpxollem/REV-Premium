import { create } from 'zustand';

interface FilterState {
  category: string;
  search: string;
  setCategory: (cat: string) => void;
  setSearch: (val: string) => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  category: 'All',
  search: '',
  setCategory: (cat) => set({ category: cat }),
  setSearch: (val) => set({ search: val }),
}));