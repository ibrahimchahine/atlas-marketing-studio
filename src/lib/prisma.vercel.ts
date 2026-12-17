import { PrismaNeon } from '@prisma/adapter-neon';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@/generated/prisma/neon';

const connectionString = process.env.DATABASE_URL?.trim();
if (!connectionString) {
  throw new Error('DATABASE_URL is required when using PostgreSQL');
}

const globalForPrisma = globalThis as unknown as {
  prismaPostgres?: PrismaClient;
};

const adapter =
  process.env.DATABASE_DRIVER === 'pg'
    ? new PrismaPg({ connectionString })
    : new PrismaNeon({ connectionString });

export const prisma =
  globalForPrisma.prismaPostgres ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prismaPostgres = prisma;
}
