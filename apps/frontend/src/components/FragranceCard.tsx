'use client';

import { cn } from "@/lib/utils";

export default function FragranceCard({ product }: { product: any }) {
  return (
    <div className="bg-white border border-gray-100 p-10 flex flex-col items-center relative transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 group/card">
      {/* Background SKU Number */}
      <span className="absolute top-6 left-8 text-7xl font-serif text-gray-100/60 select-none group-hover/card:text-rev-gold/10 transition-colors">
        {product.sku}
      </span>

      {/* Header Info */}
      <div className="text-center z-10 mt-6">
        <h3 className="font-serif text-2xl text-[#4C0519] uppercase tracking-tight">
          {product.name}
        </h3>
        <p className="text-[9px] text-[#D97706] font-bold tracking-[0.4em] mt-2">
          OUR SIGNATURE SCENT
        </p>
      </div>

      {/* Ingredient Breakdown */}
      <div className="w-full mt-10 space-y-8">
        <NoteGroup label="Top Notes" items={product.topNotes} />
        <NoteGroup label="Middle Notes" items={product.middleNotes} />
        <NoteGroup label="Base Notes" items={product.baseNotes} />
      </div>
    </div>
  );
}

function NoteGroup({ label, items }: { label: string, items: string[] }) {
  return (
    <div className="flex flex-col items-center">
      <p className="text-[9px] uppercase tracking-[0.2em] text-gray-400 mb-4 font-bold italic">
        {label}
      </p>
      <div className="flex gap-4">
        {items.map((item, i) => (
          <div key={i} className="group/note relative flex flex-col items-center">
            <div className="w-11 h-11 rounded-full border border-gray-100 bg-[#FAFAFA] flex items-center justify-center text-[10px] font-bold text-gray-400 transition-all group-hover/note:border-[#D97706] group-hover/note:text-[#D97706] group-hover/note:bg-white">
              {item.substring(0, 2).toUpperCase()}
            </div>
            <span className="absolute -bottom-6 whitespace-nowrap text-[8px] uppercase tracking-widest text-[#4C0519] font-bold opacity-0 group-hover/note:opacity-100 transition-opacity">
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}