
import { PrestigeTier } from './types';

export const PRESTIGE_TIERS: PrestigeTier[] = [
  { minDays: 60, name: "Leyenda Local", color: "from-yellow-400 to-orange-600" },
  { minDays: 30, name: "Máquina del Gimnasio", color: "from-purple-500 to-pink-600" },
  { minDays: 14, name: "Atleta Disciplinado", color: "from-blue-500 to-indigo-600" },
  { minDays: 7, name: "Constante", color: "from-green-400 to-teal-500" },
  { minDays: 3, name: "Recluta del Hierro", color: "from-gray-400 to-slate-500" },
  { minDays: 0, name: "Novato del Metal", color: "from-slate-600 to-slate-800" },
];

export const MOCK_LEADERBOARD = [
  { name: "Carlos J.", streak: 82, tier: "Leyenda Local" },
  { name: "Marta G.", streak: 45, tier: "Máquina del Gimnasio" },
  { name: "Sergio P.", streak: 31, tier: "Máquina del Gimnasio" },
  { name: "Lucía R.", streak: 28, tier: "Atleta Disciplinado" },
  { name: "Iván M.", streak: 15, tier: "Atleta Disciplinado" },
];
