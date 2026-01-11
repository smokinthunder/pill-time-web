import React from "react";
import { Lock, Server, BrainCircuit, Smartphone, ArrowRight } from "lucide-react";

export const PrivacyFlow = () => {
  return (
    <div className="w-full py-20 bg-zinc-950 flex flex-col items-center justify-center">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold text-zinc-100">
          How we keep you <span className="text-blue-500">Safe.</span>
        </h2>
        <p className="text-zinc-400 mt-4">Data flows through an encrypted anonymity layer.</p>
      </div>

      {/* The Diagram */}
      <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 relative z-10">
        
        {/* Node 1: User */}
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-2xl shadow-blue-900/20 z-20">
            <Smartphone className="w-10 h-10 text-blue-500" />
          </div>
          <p className="mt-4 text-zinc-300 font-mono text-sm">Your Device</p>
          <span className="text-xs text-zinc-500">Data Source</span>
        </div>

        {/* Connector 1 */}
        <div className="h-16 w-1 md:w-24 md:h-1 bg-zinc-800 relative overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-blue-500 to-transparent w-1/2 h-full animate-[shimmer_2s_infinite]" />
        </div>

        {/* Node 2: Cloudflare Proxy */}
        <div className="flex flex-col items-center relative">
          <div className="absolute -inset-4 bg-green-500/20 blur-xl rounded-full" />
          <div className="w-24 h-24 rounded-2xl bg-zinc-900 border border-green-500/30 flex items-center justify-center z-20 relative">
            <Server className="w-10 h-10 text-green-500" />
            <div className="absolute -top-3 -right-3 bg-green-600 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
              PROXY
            </div>
          </div>
          <p className="mt-4 text-zinc-300 font-mono text-sm">Cloudflare</p>
          <span className="text-xs text-zinc-500">Keys Masked</span>
        </div>

        {/* Connector 2 */}
        <div className="h-16 w-1 md:w-24 md:h-1 bg-zinc-800 relative overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-purple-500 to-transparent w-1/2 h-full animate-[shimmer_2s_infinite_0.5s]" />
        </div>

        {/* Node 3: AI */}
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center z-20">
            <BrainCircuit className="w-10 h-10 text-purple-500" />
          </div>
          <p className="mt-4 text-zinc-300 font-mono text-sm">Gemini AI</p>
          <span className="text-xs text-zinc-500">Processing</span>
        </div>
      </div>
    </div>
  );
};