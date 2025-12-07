import { NextRequest, NextResponse } from "next/server";
import { mockDb } from "@/lib/mockDb";
import { runBacktest } from "@/lib/backtestingEngine";
import { mockData } from "@/data/mockData";
import { StrategyParams } from "@/types";

export async function POST(req: NextRequest) {
    try {
        const body: StrategyParams = await req.json();

        // Validate body (basic check)
        console.log("Received backtest request:", body);
        if (!body.symbol || !body.startDate || !body.endDate) {
            console.error("Invalid parameters:", body);
            return NextResponse.json({ error: "Invalid parameters" }, { status: 400 });
        }

        // Run the backtest
        console.log("Running backtest logic...");
        const result = runBacktest(body, mockData);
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
