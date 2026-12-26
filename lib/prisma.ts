import { PrismaClient } from "@prisma/client";

// نمنع فتح اتصالات جديدة بقاعدة البيانات مع كل hot-reload في وضع التطوير
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
