import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-4">
      <div className="text-center space-y-6 max-w-2xl">
        <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
          AlgoTrade
        </h1>
        <p className="text-xl text-zinc-400">
          Advanced algorithmic trading backtesting platform.
          <br />
          Built with Next.js 14, TypeScript & Tailwind.
        </p>
        
        <div className="pt-8">
          <Link 
            href="/strategy/new" 
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-zinc-200 transition-all transform hover:scale-105"
          >
            Start Backtesting <ArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
}
