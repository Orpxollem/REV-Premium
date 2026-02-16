import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async findAll(category?: string, search?: string) {
    const where: Prisma.ProductWhereInput = {};

    
    if (category && category !== 'All') {
      where.category = { equals: category, mode: 'insensitive' };
    }

    
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } } 
      ];
    }

    return this.prisma.product.findMany({
      where,
      orderBy: { id: 'asc' },
      select: {
        id: true,
        name: true,
        brand: true,
        description: true,
        category: true,
        price: true,
        sku: true,
        topNotes: true,
        middleNotes: true,
        baseNotes: true,
        imageUrl: true,
        createdAt: true,
      },
    });
  }
}