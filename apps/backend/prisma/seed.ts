import { PrismaClient } from '@prisma/client';
import { faker } from '@faker-js/faker';

const prisma = new PrismaClient();

// Luxury scent ingredients for realistic randomization
const TOP_NOTES = ['Bergamot', 'Lemon', 'Mandarin', 'Neroli', 'Pink Pepper', 'Lavender', 'Mint'];
const MIDDLE_NOTES = ['Jasmine', 'Damask Rose', 'Agarwood (Oud)', 'Geranium', 'Cinnamon', 'Cardamom', 'Iris'];
const BASE_NOTES = ['Sandalwood', 'Vanilla', 'Amber', 'White Musk', 'Patchouli', 'Cedarwood', 'Vetiver', 'Tonka Bean'];
const CATEGORIES = ['Woody', 'Fruity', 'Floral', 'Oriental', 'Fresh', 'Gourmand'];

async function main() {
  console.log('Clearing old data...');
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  console.log('Seeding categories...');
  const categoryRecords = await Promise.all(
    CATEGORIES.map((name) =>
      prisma.category.create({ data: { name } })
    )
  );

  console.log('Seeding 50 luxury fragrances...');
  for (let i = 1; i <= 50; i++) {
    const randomCategory = faker.helpers.arrayElement(categoryRecords);
    
    // Generate a luxury-sounding name
    const adjective = faker.commerce.productAdjective();
    const material = faker.helpers.arrayElement([...TOP_NOTES, ...MIDDLE_NOTES, ...BASE_NOTES]);
    const productName = `${adjective} ${material}`;

    await prisma.product.create({
      data: {
        productNum: i.toString().padStart(2, '0'),
        name: productName,
        description: faker.commerce.productDescription(),
        price: parseFloat(faker.commerce.price({ min: 80, max: 350 })),
        categoryId: randomCategory.id,
        // Pick 2-3 random notes for each layer
        topNotes: faker.helpers.arrayElements(TOP_NOTES, { min: 2, max: 3 }),
        middleNotes: faker.helpers.arrayElements(MIDDLE_NOTES, { min: 2, max: 3 }),
        baseNotes: faker.helpers.arrayElements(BASE_NOTES, { min: 2, max: 3 }),
        imageUrl: `https://picsum.photos/seed/${faker.string.uuid()}/400/600`,
      },
    });
  }

  console.log('Seeding complete! 🌱');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });