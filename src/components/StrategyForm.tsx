"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { StrategyParams } from "@/types";
import { ArrowRight, Activity, Calendar, DollarSign, Search } from "lucide-react";

const POPULAR_SYMBOLS = [
    "AAPL", "MSFT", "GOOGL", "AMZN", "NVDA", "TSLA", "META", "BRK-B", "LLY", "V",
    "BTC-USD", "ETH-USD", "SOL-USD", "BNB-USD", "XRP-USD", "ADA-USD",
    "SPY", "QQQ", "IWM", "DIA", "GLD", "SLV", "TLT"
];

export default function StrategyForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [formData, setFormData] = useState<StrategyParams>({
    symbol: "",
    startDate: "2023-01-01",
    endDate: "2023-12-31",
    shortWindow: 10,
    longWindow: 50,
    initialCapital: 10000,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name.includes("Window") || name === "initialCapital" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/backtest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Backtest failed");

      const data = await res.json();
      router.push(`/backtest/${data.id}`);
    } catch (error) {
      console.error(error);
      alert("Failed to run backtest");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-zinc-900 rounded-xl border border-zinc-800 shadow-2xl">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <Activity className="text-emerald-500" />
          New Strategy Backtest
        </h2>
        <p className="text-zinc-400">Configure your Moving Average Crossover strategy.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2 relative">
            <label className="text-sm font-medium text-zinc-300">Symbol</label>
            <div className="relative group">
              <input
                type="text"
                name="symbol"
                value={formData.symbol}
                onChange={(e) => {
                  handleChange(e);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                className="w-full px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg focus:ring-2 focus:ring-emerald-500 text-white outline-none transition-all"
                placeholder="Search symbol (e.g. AAPL)"
                autoComplete="off"
                required
              />
              {/* Suggestions Dropdown */}
              {showSuggestions && (
                <div className="absolute z-10 w-full mt-1 bg-zinc-900 border border-zinc-700 rounded-lg shadow-xl max-h-60 overflow-y-auto">
                    {POPULAR_SYMBOLS.filter(s => s.toLowerCase().includes(formData.symbol.toLowerCase())).map((sym) => (
                        <div 
                            key={sym}
                            className="px-4 py-2 hover:bg-zinc-800 cursor-pointer text-zinc-300 hover:text-white transition-colors flex justify-between items-center"
                            onClick={() => {
                                setFormData(prev => ({ ...prev, symbol: sym }));
                                setShowSuggestions(false);
                            }}
                        >
                            <span>{sym}</span>
                            {/* Optional: Add asset name if available */}
                        </div>
                    ))}
                    {POPULAR_SYMBOLS.filter(s => s.toLowerCase().includes(formData.symbol.toLowerCase())).length === 0 && (
                        <div className="px-4 py-2 text-zinc-500 text-sm">No matches found</div>
                    )}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-300 flex items-center gap-2">
              <DollarSign size={14} /> Initial Capital
            </label>
            <input
              type="number"
              name="initialCapital"
              value={formData.initialCapital}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg focus:ring-2 focus:ring-emerald-500 text-white outline-none transition-all"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-300 flex items-center gap-2">
              <Calendar size={14} /> Start Date
            </label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg focus:ring-2 focus:ring-emerald-500 text-white outline-none transition-all"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-300 flex items-center gap-2">
              <Calendar size={14} /> End Date
            </label>
            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg focus:ring-2 focus:ring-emerald-500 text-white outline-none transition-all"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-300">Short Window (SMA)</label>
            <input
              type="number"
              name="shortWindow"
              value={formData.shortWindow}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg focus:ring-2 focus:ring-emerald-500 text-white outline-none transition-all"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-300">Long Window (LMA)</label>
            <input
              type="number"
              name="longWindow"
              value={formData.longWindow}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg focus:ring-2 focus:ring-emerald-500 text-white outline-none transition-all"
              required
            />
          </div>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold rounded-lg shadow-lg flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
            ) : (
              <>
                Run Backtest <ArrowRight size={18} />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
