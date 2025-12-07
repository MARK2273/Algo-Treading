import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
    datasources: {
        db: {
            url: "postgresql://postgres:postgres@localhost:5432/algotrade?schema=public"
        }
    },
    log: ['query', 'info', 'warn', 'error']
});

async function main() {
    try {
        console.log('Connecting to database...');
        await prisma.$connect();
        console.log('Connected successfully.');

        console.log('Creating test user...');
        // Try to create a dummy user or just query to verify
        // We don't have a user creation flow in the app yet but we can query count
        const count = await prisma.backtestResult.count();
        console.log(`Current backtest results count: ${count}`);

    } catch (e) {
        console.error('DB Connection Failed:', e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
