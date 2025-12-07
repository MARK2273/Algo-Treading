import { StockDataPoint } from "@/types";

export const mockData: StockDataPoint[] = Array.from({ length: 365 }, (_, i) => {
    const date = new Date("2023-01-01");
    date.setDate(date.getDate() + i);
    // Simple sine wave + noise for trend
    const basePrice = 100 + Math.sin(i / 20) * 20 + i * 0.1;
    const random = (Math.random() - 0.5) * 5;
    const close = basePrice + random;

    return {
        date: date.toISOString().split("T")[0],
        open: close - (Math.random() * 2),
        high: close + (Math.random() * 2),
        low: close - (Math.random() * 2),
        close: parseFloat(close.toFixed(2)),
        volume: Math.floor(Math.random() * 10000) + 1000,
    };
});
