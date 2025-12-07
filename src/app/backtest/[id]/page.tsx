import { mockDb } from "@/lib/mockDb";
import BacktestResults from "@/components/BacktestResults";
import { notFound } from "next/navigation";
import { BacktestMetrics, StrategyParams, BacktestChartDataPoint } from "@/types";

export default async function ResultPage({ params }: { params: { id: string } }) {
  const resolvedParams = await params;
  const id = parseInt(resolvedParams.id);
  
  if (isNaN(id)) return notFound();

  const result = mockDb.get(id);

  if (!result) return notFound();

  // Cast Json to Typed Objects
  const typedResult = {
    id: result.id,
    params: result.params as unknown as StrategyParams,
    metrics: result.metrics as unknown as BacktestMetrics,
    equityCurve: result.equityCurve as unknown as BacktestChartDataPoint[],
  };

  return (
    <div className="min-h-screen bg-black text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
         <div className="mb-8 flex items-center justify-between">
           <h1 className="text-3xl font-bold text-white">Backtest Results</h1>
           <a href="/strategy/new" className="text-emerald-500 hover:text-emerald-400 text-sm font-medium">
              + New Backtest
           </a>
         </div>
         <BacktestResults result={typedResult} />
      </div>
    </div>
  );
}
