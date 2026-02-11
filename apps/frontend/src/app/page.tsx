'use client';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useFilterStore } from '@/store/useFilterStore';
import CategoryFilter from '@/components/CategoryFilter';
import SearchBar from '@/components/SearchBar';
import FragranceCard from '@/components/FragranceCard';

export default function Home() {
  const { category, search } = useFilterStore();

  const { data: products, isLoading } = useQuery({
    queryKey: ['products', category, search],
    queryFn: async () => {
      const res = await axios.get(`http://localhost:3001/products`, {
        params: { category, search }
      });
      return res.data;
    }
  });

  return (
    <main className="min-h-screen bg-[#F3F2EE]">
      <header className="pt-20 pb-10 text-center">
        <p className="text-[#D97706] uppercase tracking-[0.4em] text-[10px] font-bold">Our Signature Scents</p>
        <h1 className="text-5xl font-serif mt-4 text-[#4C0519] mb-8">Curated for the Scent Connoisseur</h1>
        <SearchBar />
        <CategoryFilter />
      </header>

      {/* Neon Section matching Figma */}
      <section className="bg-[#4C0519] py-24 my-16 text-center relative overflow-hidden">
        <h2 className="text-6xl font-serif text-[#00FFD1] drop-shadow-[0_0_15px_rgba(0,255,209,0.7)] mb-4">
          Make your own Perfume.
        </h2>
        <p className="text-white uppercase tracking-[0.5em] text-[10px] font-light">Let your smell be unforgettable.</p>
        <div className="flex justify-center gap-4 mt-12">
          {['Royal', 'Noble', 'Elegance'].map(tier => (
            <button key={tier} className="px-10 py-3 border border-white/20 text-white text-[10px] uppercase tracking-widest hover:bg-white hover:text-[#4C0519] transition-all">
              {tier}
            </button>
          ))}
        </div>
      </section>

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