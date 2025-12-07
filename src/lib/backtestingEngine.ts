import { StockDataPoint, StrategyParams, BacktestResult, BacktestChartDataPoint, BacktestMetrics } from "@/types";

export function runBacktest(params: StrategyParams, data: StockDataPoint[]): BacktestResult {
    const { shortWindow, longWindow, initialCapital } = params;

    // Filter data by date range
    const filteredData = data.filter(d =>
        d.date >= params.startDate && d.date <= params.endDate
    );

    const equityCurve: BacktestChartDataPoint[] = [];
    let cash = initialCapital;
    let holdings = 0;
    let equity = initialCapital;

    // Pre-calculate moving averages
    // We need enough data before the start date if we really wanted to be precise, 
    // but here we just calculate based on available filtered data or full data?
    // Ideally we use full data to calc Moving Averages, then simulate trade on filtered range.
    // For simplicity, we calculate on the indices of the passed data (assuming data is sorted).

    const prices = data.map(d => d.close);
    const dates = data.map(d => d.date);

    // Helper for simple moving average
    const getSMA = (idx: number, period: number) => {
        if (idx < period - 1) return null;
        let sum = 0;
        for (let i = 0; i < period; i++) {
            sum += prices[idx - i];
        }
        return sum / period;
    };

    for (let i = 0; i < data.length; i++) {
        const currentPrice = prices[i];
        const currentDate = dates[i];

        // Only trade if within date range
        if (currentDate < params.startDate || currentDate > params.endDate) {
            continue;
        }

        const shortSMA = getSMA(i, shortWindow);
        const longSMA = getSMA(i, longWindow);

        // Crossover logic
        // Buy if Short > Long (Golden Cross)
        // Sell if Short < Long (Death Cross)
        // We compare with previous day to detect crossing
        // Be careful with i=0

        if (i > 0 && shortSMA && longSMA) {
            const prevShortSMA = getSMA(i - 1, shortWindow);
            const prevLongSMA = getSMA(i - 1, longWindow);

            if (prevShortSMA && prevLongSMA) {
                if (prevShortSMA <= prevLongSMA && shortSMA > longSMA) {
                    // Buy Signal
                    if (holdings === 0) {
                        const quantity = Math.floor(cash / currentPrice);
                        if (quantity > 0) {
                            holdings = quantity;
                            cash -= quantity * currentPrice;
                        }
                    }
                } else if (prevShortSMA >= prevLongSMA && shortSMA < longSMA) {
                    // Sell Signal
                    if (holdings > 0) {
                        cash += holdings * currentPrice;
                        holdings = 0;
                    }
                }
            }
        }

        // Update equity
        equity = cash + (holdings * currentPrice);

        equityCurve.push({
            date: currentDate,
            equity: parseFloat(equity.toFixed(2)),
            drawdown: 0 // Will calc later
        });
    }

    // Calculate High Water Mark and Drawdown
    let highWaterMark = initialCapital;
    for (const point of equityCurve) {
        if (point.equity > highWaterMark) {
            highWaterMark = point.equity;
        }
        const drawdown = ((highWaterMark - point.equity) / highWaterMark) * 100;
        point.drawdown = parseFloat(drawdown.toFixed(2));
    }

    // Metrics
    const totalReturn = ((equity - initialCapital) / initialCapital) * 100;
    const maxDrawdown = Math.max(...equityCurve.map(p => p.drawdown));

    // Sharpe Ratio (simplified: mean daily return / std dev of daily returns) * sqrt(252)
    // Calculate daily returns
    const dailyReturns: number[] = [];
    for (let i = 1; i < equityCurve.length; i++) {
        const prev = equityCurve[i - 1].equity;
        const curr = equityCurve[i].equity;
        dailyReturns.push((curr - prev) / prev);
    }

    const meanReturn = dailyReturns.length > 0 ? dailyReturns.reduce((a, b) => a + b, 0) / dailyReturns.length : 0;
    const variance = dailyReturns.length > 0 ? dailyReturns.reduce((a, b) => a + Math.pow(b - meanReturn, 2), 0) / dailyReturns.length : 0;
    const stdDev = Math.sqrt(variance);
    const sharpeRatio = stdDev > 0 ? (meanReturn / stdDev) * Math.sqrt(252) : 0;

    const metrics: BacktestMetrics = {
        totalReturn: parseFloat(totalReturn.toFixed(2)),
        sharpeRatio: parseFloat(sharpeRatio.toFixed(2)),
        maxDrawdown: parseFloat(maxDrawdown.toFixed(2)),
        finalEquity: parseFloat(equity.toFixed(2))
    };

    return {
        params,
        metrics,
        equityCurve
    };
}
