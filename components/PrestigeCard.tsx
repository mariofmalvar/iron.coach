
import React from 'react';
import { PRESTIGE_TIERS } from '../constants';
import { UserStats } from '../types';

interface PrestigeCardProps {
  stats: UserStats;
}

export const PrestigeCard: React.FC<PrestigeCardProps> = ({ stats }) => {
  const currentTier = PRESTIGE_TIERS.find(t => stats.streak >= t.minDays) || PRESTIGE_TIERS[PRESTIGE_TIERS.length - 1];
  const nextTierIndex = PRESTIGE_TIERS.findIndex(t => t === currentTier) - 1;
  const nextTier = nextTierIndex >= 0 ? PRESTIGE_TIERS[nextTierIndex] : null;
  
  const daysRemaining = nextTier ? nextTier.minDays - stats.streak : 0;
  const progressPercent = nextTier 
    ? Math.min(100, (stats.streak / nextTier.minDays) * 100)
    : 100;

  return (
    <div className={`glass p-6 rounded-3xl overflow-hidden relative shadow-xl`}>
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${currentTier.color} opacity-20 blur-3xl -mr-10 -mt-10`}></div>
      
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider">Rango Actual</h3>
          <p className={`text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${currentTier.color}`}>
            {currentTier.name}
          </p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-black text-white">{stats.streak}</p>
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-tighter">Días de Racha</p>
        </div>
      </div>

      {nextTier && (
        <div className="mt-6">
          <div className="flex justify-between text-xs font-medium mb-1.5 px-1">
            <span className="text-slate-400">Próximo: {nextTier.name}</span>
            <span className="text-blue-400">{daysRemaining} días más</span>
          </div>
          <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-700 ease-out bg-gradient-to-r ${nextTier.color}`} 
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
      )}

      <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-700/50 pt-4">
        <div>
          <p className="text-slate-500 text-[10px] uppercase font-bold">Máxima Racha</p>
          <p className="text-slate-200 font-bold">{stats.maxStreak} días</p>
        </div>
        <div>
          <p className="text-slate-500 text-[10px] uppercase font-bold">Entrenos Totales</p>
          <p className="text-slate-200 font-bold">{stats.totalDays}</p>
        </div>
      </div>
    </div>
  );
};
