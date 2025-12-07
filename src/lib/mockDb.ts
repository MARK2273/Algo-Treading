import { BacktestResult } from "@/types";

// Global storage to persist across hot reloads if possible, 
// though essentially just needs to work for the session.
const globalStore = global as unknown as { mockDb: BacktestResult[] };

if (!globalStore.mockDb) {
    globalStore.mockDb = [];
}

export const mockDb = {
    save: (result: BacktestResult) => {
        // Generate simple ID
        const id = globalStore.mockDb.length + 1;
        const newRecord = { ...result, id };
        globalStore.mockDb.push(newRecord);
        return newRecord;
    },

    get: (id: number) => {
        return globalStore.mockDb.find(r => r.id === id) || null;
    },

    getAll: () => {
        return globalStore.mockDb;
    }
};
