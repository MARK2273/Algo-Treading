import StrategyForm from "@/components/StrategyForm";

export default function NewStrategyPage() {
  return (
    <div className="min-h-screen bg-black text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 mb-4">
            Algorithmic Trading Platform
          </h1>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Design, test, and analyze your trading strategies with our advanced backtesting engine.
          </p>
        </div>
        
        <StrategyForm />
      </div>
    </div>
  );
}
