import { PrismaClient } from "@prisma/client";

const globalForPrisma = global as unknown as { prisma: PrismaClient };

console.log("Initializing Prisma Client. DB URL present:", !!process.env.DATABASE_URL);

export const prisma = globalForPrisma.prisma || new PrismaClient({
    datasources: {
        db: {
            url: "postgresql://postgres:postgres@127.0.0.1:5432/algotrade?schema=public",
        },
    },
});

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
