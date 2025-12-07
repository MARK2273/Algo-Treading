import { NextRequest, NextResponse } from "next/server";
import { mockDb } from "@/lib/mockDb";
import { runBacktest } from "@/lib/backtestingEngine";
import { mockData } from "@/data/mockData";
import { getHistoricalData } from "@/lib/marketData";
import { StrategyParams, StockDataPoint } from "@/types";

export async function POST(req: NextRequest) {
    try {
        const body: StrategyParams = await req.json();

        // Validate body
        console.log("Received backtest request:", body);
        if (!body.symbol || !body.startDate || !body.endDate) {
            console.error("Invalid parameters:", body);
            return NextResponse.json({ error: "Invalid parameters" }, { status: 400 });
        }

        // Fetch Data (Mock vs Real)
        let stockData: StockDataPoint[] = [];

        if (body.symbol.toUpperCase() === "MOCK") {
            console.log("Using Mock Data");
            stockData = mockData;
        } else {
            console.log(`Fetching real data for ${body.symbol}...`);
            stockData = await getHistoricalData(body.symbol, body.startDate, body.endDate);
            console.log(stockData, "====");
        }

        if (stockData.length === 0) {
            return NextResponse.json({ error: "No data found for symbol/dates" }, { status: 404 });
        }

        // Run the backtest
        console.log(`Running backtest on ${stockData.length} data points...`);
        const result = runBacktest(body, stockData);
        console.log("Backtest complete. Metrics:", result.metrics);

        // Save to database
        console.log("Saving to Mock DB...");
        const savedResult = mockDb.save(result);
        console.log("Saved to Mock DB with ID:", savedResult.id);

        return NextResponse.json(savedResult);
    } catch (error) {
        console.error("Backtest error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function GET() {
    return NextResponse.json(mockDb.getAll());
}
