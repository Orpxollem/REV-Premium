'use client';
import { useEffect, useState } from 'react';
import { getProducts, Product } from '@/lib/api';
import FragranceCard from '@/components/FragranceCard';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts().then(setProducts).finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-white tracking-[1em] animate-pulse uppercase text-xs">Loading Rev Premium...</div>
    </div>
  );

  return (
    <main className="min-h-screen bg-black text-white px-6 py-20">
      {/* Header Section */}
      <section className="max-w-7xl mx-auto mb-20 text-center">
        <h1 className="text-6xl md:text-8xl font-serif mb-6 tracking-tighter">The Collection</h1>
        <p className="text-zinc-500 max-w-xl mx-auto text-sm leading-relaxed tracking-wide">
          An olfactory journey through the rarest ingredients. Expertly crafted, 
          bottled in limited quantities for the discerning few.
        </p>
      </section>

      {/* Grid Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {products.map((product) => (
          <FragranceCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}