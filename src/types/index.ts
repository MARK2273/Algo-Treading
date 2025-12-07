export interface StockDataPoint {
    date: string;
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
}

export interface StrategyParams {
    symbol: string;
    startDate: string;
    endDate: string;
    shortWindow: number;
    longWindow: number;
    initialCapital: number;
}

export interface BacktestChartDataPoint {
    date: string;
    equity: number;
    drawdown: number;
}

export interface BacktestMetrics {
    totalReturn: number; // percentage
    sharpeRatio: number;
    maxDrawdown: number; // percentage
    finalEquity: number;
}

export interface BacktestResult {
    id: number;
    params: StrategyParams;
    metrics: BacktestMetrics;
    equityCurve: BacktestChartDataPoint[];
}
