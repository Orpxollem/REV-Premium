import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.product.findMany({
      include: { category: true },
    });
  }

  async findByCategory(categoryName: string) {
    return this.prisma.product.findMany({
      where: {
        category: { name: categoryName }
      },
      include: { category: true }
    });
  }
}