import { Product } from '@/lib/api';

export default function FragranceCard({ product }: { product: Product }) {
  return (
    <div className="group relative bg-[#121212] border border-zinc-800 rounded-none overflow-hidden hover:border-zinc-400 transition-all duration-500">
      <div className="aspect-[3/4] overflow-hidden">
        <img 
          src={product.imageUrl || '/placeholder.png'} 
          alt={product.name}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
        />
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">#{product.productNum}</span>
          <span className="text-[10px] uppercase tracking-widest px-2 py-1 bg-zinc-900 text-zinc-300">
            {product.category.name}
          </span>
        </div>
        <h3 className="text-xl font-light text-white mb-1 tracking-tight">{product.name}</h3>
        <p className="text-zinc-500 text-sm mb-4 line-clamp-1 italic">
          Notes: {product.topNotes.slice(0, 2).join(', ')}...
        </p>
        <div className="flex justify-between items-center">
          <span className="text-lg font-medium text-white">${product.price}</span>
          <button className="text-[10px] uppercase tracking-[0.3em] text-white border-b border-white pb-1 hover:text-zinc-400 hover:border-zinc-400 transition-colors">
            Discover
          </button>
        </div>
      </div>
    </div>
  );
}