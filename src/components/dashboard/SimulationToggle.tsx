import React from 'react';
import { Zap } from 'lucide-react';

interface SimulationToggleProps {
  active: boolean;
  onToggle: (active: boolean) => void;
}

export function SimulationToggle({ active, onToggle }: SimulationToggleProps) {
  return (
    <button
      onClick={() => onToggle(!active)}
      className={`relative overflow-hidden group flex items-center justify-between w-full p-4 rounded-xl border transition-all duration-300 ${
        active 
          ? 'bg-red-500/10 border-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.2)]' 
          : 'bg-white/5 border-white/10 hover:bg-white/10'
      }`}
    >
      <div className="flex items-center gap-3 relative z-10">
        <Zap className={`w-5 h-5 transition-colors ${active ? 'text-red-400 animate-pulse' : 'text-white/40'}`} />
        <div className="text-left">
          <p className={`font-bold transition-colors text-sm ${active ? 'text-red-400' : 'text-white/80'}`}>
            Simulate High Waste Scenario
          </p>
          <p className="text-xs text-white/40">Stress test routing & predictions</p>
        </div>
      </div>
      
      {/* Toggle visual */}
      <div className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 relative z-10 shrink-0 ${active ? 'bg-red-500' : 'bg-black/50'}`}>
        <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-300 shadow-sm ${active ? 'translate-x-6' : 'translate-x-0'}`} />
      </div>

      {active && (
        <div className="absolute inset-0 bg-red-500/5 animate-pulse rounded-xl pointer-events-none" />
      )}
    </button>
  );
}
