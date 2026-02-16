import { PrismaClient } from '@prisma/client';
import { faker } from '@faker-js/faker';

const prisma = new PrismaClient();

const TOP_NOTES = ['Bergamot', 'Lemon', 'Mandarin', 'Neroli', 'Pink Pepper', 'Lavender', 'Mint'];
const MIDDLE_NOTES = ['Jasmine', 'Damask Rose', 'Agarwood', 'Geranium', 'Cinnamon', 'Cardamom', 'Iris'];
const BASE_NOTES = ['Sandalwood', 'Vanilla', 'Amber', 'White Musk', 'Patchouli', 'Cedarwood', 'Vetiver'];
const CATEGORIES = ['Floral', 'Fruity', 'Woody', 'Vanilla'];

const perfumeImages = [
  'https://images.unsplash.com/photo-1587039012996-26418b356345?w=400&q=80',
  'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80',
  'https://images.unsplash.com/photo-1594035918259-4364852a6a0a?w=400&q=80',
  'https://images.unsplash.com/photo-1623326511598-c5a5d8b6ab0c?w=400&q=80',
  'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&q=80',
  'https://images.unsplash.com/photo-1523293182-7c5053b31740?w=400&q=80',
  'https://images.unsplash.com/photo-1619994848981-2aed8b62c1c5?w=400&q=80',
  'https://images.unsplash.com/photo-1558525761-447e134b281f?w=400&q=80'
];

async function main() {
  console.log('Clearing database...');
  await prisma.product.deleteMany();

  console.log('Seeding 50 luxury fragrances...');
  for (let i = 1; i <= 50; i++) {
    const category = faker.helpers.arrayElement(CATEGORIES);
    
    // Create more "Perfume House" style names
    const productName = `${category} ${faker.helpers.arrayElement(BASE_NOTES)}`;

    await prisma.product.create({
      data: {
        name: productName,
        brand: "REV Premium",
        description: faker.lorem.paragraph(),
        category: category,
        price: parseFloat(faker.commerce.price({ min: 120, max: 450 })),
        sku: i.toString().padStart(2, '0'), // This is your "Search by Number" field
        topNotes: faker.helpers.arrayElements(TOP_NOTES, { min: 2, max: 3 }),
        middleNotes: faker.helpers.arrayElements(MIDDLE_NOTES, { min: 2, max: 3 }),
        baseNotes: faker.helpers.arrayElements(BASE_NOTES, { min: 2, max: 3 }),
        imageUrl: faker.helpers.arrayElement(perfumeImages),
      },
    });
  }
  console.log('Seeding complete! 🌿');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });