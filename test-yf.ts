import defaultExport from 'yahoo-finance2';

async function main() {
    console.log("Testing imports...");

    // Try 1: default export as Singleton (failed previously)
    // Try 2: default export as Class
    try {
        console.log("Try 2: new defaultExport()");
        // @ts-ignore
        const yf = new defaultExport();
        const result = await yf.historical('AAPL', { period1: '2023-01-01', interval: '1d' });
        console.log("Success with new defaultExport()! Count:", result.length);
        return;
    } catch (e: any) {
        console.log("Try 2 failed:", e.message);
    }
}

main();
