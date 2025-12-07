import yahooFinance from "yahoo-finance2";
import { StockDataPoint } from "@/types";

export async function getHistoricalData(symbol: string, startDate: string, endDate: string): Promise<StockDataPoint[]> {
    try {
        const queryOptions = {
            period1: startDate, // "2023-01-01"
            period2: endDate,   // "2023-12-31"
            interval: "1d" as const,
        };

        // Instantiate the library (fix for default export issue)
        // @ts-ignore
        const yf = new yahooFinance();

        const result = await yf.historical(symbol, queryOptions);
        console.log(result, "result");

        // Validate result is an array
        if (!Array.isArray(result)) {
            return [];
        }

        // Map Yahoo Finance result to our StockDataPoint interface
        return result.map((quote: any) => ({
            date: quote.date.toISOString().split("T")[0],
            open: quote.open,
            high: quote.high,
            low: quote.low,
            close: quote.close,
            volume: quote.volume,
        }));
    } catch (error) {
        console.error(`Failed to fetch data for ${symbol}:`, error);
        return [];
    }
}
