'use client';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useFilterStore } from '@/store/useFilterStore';
import CategoryFilter from '@/components/CategoryFilter';
import SearchBar from '@/components/SearchBar';
import FragranceCard from '@/components/FragranceCard';
import CreateYourOwn from '@/components/CreateYourOwn';

export default function Home() {
  const { category, search } = useFilterStore();

  const { data: products, isLoading } = useQuery({
    queryKey: ['products', category, search],
    queryFn: async () => {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/products`, {
        params: { category, search }
      });
      return res.data;
    }
  });

  return (
    <main className="min-h-screen bg-[#F3F2EE]">
      <header className="pt-20 pb-10 text-center">
        <p className="text-rev-gold uppercase tracking-[0.4em] text-sm font-bold">Our Signature Scents</p>
        <h1 className="text-6xl font-serif mt-4 text-rev-plum mb-8">Curated for the Scent Connoisseur</h1>
        <SearchBar />
        <CategoryFilter />
      </header>

      <CreateYourOwn />

      <div className="max-w-7xl mx-auto px-8 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products?.map((p: any) => (
            <FragranceCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </main>
  );
}