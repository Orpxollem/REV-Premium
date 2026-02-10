export interface Product {
  id: string;
  productNum: string;
  name: string;
  price: number;
  description: string;
  topNotes: string[];
  middleNotes: string[];
  baseNotes: string[];
  imageUrl: string;
  category: { name: string };
}

export async function getProducts(): Promise<Product[]> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`);
  if (!res.ok) throw new Error('Failed to fetch fragrances');
  return res.json();
}