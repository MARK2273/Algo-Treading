"use client";

import { BacktestResult, BacktestChartDataPoint, BacktestMetrics, StrategyParams } from "@/types";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { TrendingUp, Activity, AlertCircle, DollarSign, Calendar } from "lucide-react";

interface BacktestResultsProps {
  result: {
    id: number;
    params: StrategyParams;
    metrics: BacktestMetrics;
    equityCurve: BacktestChartDataPoint[];
  };
}

export default function BacktestResults({ result }: BacktestResultsProps) {
  const { metrics, equityCurve, params } = result;

  // Format currency
  const formatMoney = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(value);
  };

  return (
    <div className="space-y-8">
      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl shadow-lg hover:border-emerald-500/50 transition-all group">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-zinc-400">Total Return</h3>
            <div className="p-2 bg-emerald-500/10 rounded-lg group-hover:bg-emerald-500/20 transition-all">
              <TrendingUp size={20} className="text-emerald-500" />
            </div>
          </div>
          <div className="text-3xl font-bold text-white mb-1">
            {metrics.totalReturn}%
          </div>
          <p className="text-xs text-zinc-500">Return on initial capital</p>
        </div>

        <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl shadow-lg hover:border-blue-500/50 transition-all group">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-zinc-400">Final Equity</h3>
            <div className="p-2 bg-blue-500/10 rounded-lg group-hover:bg-blue-500/20 transition-all">
              <DollarSign size={20} className="text-blue-500" />
            </div>
          </div>
          <div className="text-3xl font-bold text-white mb-1">
            {formatMoney(metrics.finalEquity)}
          </div>
          <p className="text-xs text-zinc-500">Ending balance</p>
        </div>

        <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl shadow-lg hover:border-purple-500/50 transition-all group">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-zinc-400">Sharpe Ratio</h3>
            <div className="p-2 bg-purple-500/10 rounded-lg group-hover:bg-purple-500/20 transition-all">
              <Activity size={20} className="text-purple-500" />
            </div>
          </div>
          <div className="text-3xl font-bold text-white mb-1">
            {metrics.sharpeRatio}
          </div>
          <p className="text-xs text-zinc-500">Risk-adjusted return</p>
        </div>

        <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl shadow-lg hover:border-rose-500/50 transition-all group">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-zinc-400">Max Drawdown</h3>
            <div className="p-2 bg-rose-500/10 rounded-lg group-hover:bg-rose-500/20 transition-all">
              <AlertCircle size={20} className="text-rose-500" />
            </div>
          </div>
          <div className="text-3xl font-bold text-white mb-1">
            {metrics.maxDrawdown}%
          </div>
          <p className="text-xs text-zinc-500">Maximum loss from peak</p>
        </div>
      </div>

      {/* Equity Curve Chart */}
      <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
           Equity Curve
        </h3>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={equityCurve} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorEquity" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis 
                dataKey="date" 
                stroke="#71717a" 
                fontSize={12} 
                tickMargin={10} 
                tickFormatter={(date) => new Date(date).toLocaleDateString()} 
              />
              <YAxis 
                stroke="#71717a" 
                fontSize={12} 
                tickFormatter={(val) => `$${val}`} 
                domain={['auto', 'auto']}
              />
              <Tooltip
                contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: "8px" }}
                itemStyle={{ color: "#fff" }}
                formatter={(value: number) => [formatMoney(value), "Equity"]}
                labelFormatter={(label) => new Date(label).toLocaleDateString()}
              />
              <Area 
                type="monotone" 
                dataKey="equity" 
                stroke="#10b981" 
                strokeWidth={2} 
                fillOpacity={1} 
                fill="url(#colorEquity)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Params Summary */}
      <div className="p-6 bg-zinc-950 border border-zinc-900 rounded-xl">
        <h4 className="text-sm font-medium text-zinc-500 mb-4 uppercase tracking-wider">Strategy Parameters</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-sm">
           <div>
              <span className="block text-zinc-600">Symbol</span>
              <span className="text-white font-medium">{params.symbol}</span>
           </div>
           <div>
              <span className="block text-zinc-600">Date Range</span>
              <span className="text-white font-medium">{params.startDate} - {params.endDate}</span>
           </div>
           <div>
              <span className="block text-zinc-600">Short SMA</span>
              <span className="text-white font-medium">{params.shortWindow}</span>
           </div>
           <div>
              <span className="block text-zinc-600">Long SMA</span>
              <span className="text-white font-medium">{params.longWindow}</span>
           </div>
           <div>
              <span className="block text-zinc-600">Initial Capital</span>
              <span className="text-white font-medium">{formatMoney(params.initialCapital)}</span>
           </div>
        </div>
      </div>
    </div>
  );
}
