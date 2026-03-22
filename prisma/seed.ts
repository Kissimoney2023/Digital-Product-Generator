import { PrismaClient } from '@prisma/client';
import { seedProducts } from '../lib/mock-data';

const prisma = new PrismaClient();

async function main() {
  await prisma.product.deleteMany();

  for (const product of seedProducts) {
    await prisma.product.create({
      data: {
        ...product,
        titleOptions: product.titleOptions,
        subtitleOptions: product.subtitleOptions,
        outline: product.outline,
        upsells: product.upsells,
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
