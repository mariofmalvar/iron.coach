
import React, { useState } from 'react';
import { UserPreferences } from '../types';

interface WorkoutFormProps {
  onGenerate: (prefs: UserPreferences) => void;
  isLoading: boolean;
}

export const WorkoutForm: React.FC<WorkoutFormProps> = ({ onGenerate, isLoading }) => {
  const [prefs, setPrefs] = useState<UserPreferences>({
    level: 'intermedio',
    daysPerWeek: 4,
    goal: 'hipertrofia',
    equipment: 'ambos',
    timePerSession: 60
  });

  return (
    <div className="glass p-6 rounded-3xl space-y-6">
      <h2 className="text-xl font-bold text-white flex items-center gap-2">
        <span className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center text-sm">🏋️</span>
        Diseña tu Rutina
      </h2>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs text-slate-400 font-bold uppercase ml-1">Nivel</label>
          <select 
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all appearance-none"
            value={prefs.level}
            onChange={e => setPrefs({...prefs, level: e.target.value as any})}
          >
            <option value="principiante">Principiante</option>
            <option value="intermedio">Intermedio</option>
            <option value="avanzado">Avanzado</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs text-slate-400 font-bold uppercase ml-1">Días/Semana</label>
          <input 
            type="number" 
            min="1" max="7"
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            value={prefs.daysPerWeek}
            onChange={e => setPrefs({...prefs, daysPerWeek: parseInt(e.target.value)})}
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs text-slate-400 font-bold uppercase ml-1">Objetivo</label>
          <select 
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all appearance-none"
            value={prefs.goal}
            onChange={e => setPrefs({...prefs, goal: e.target.value as any})}
          >
            <option value="fuerza">Fuerza</option>
            <option value="hipertrofia">Hipertrofia</option>
            <option value="definición">Definición</option>
            <option value="forma">Mantenimiento</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs text-slate-400 font-bold uppercase ml-1">Material</label>
          <select 
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all appearance-none"
            value={prefs.equipment}
            onChange={e => setPrefs({...prefs, equipment: e.target.value as any})}
          >
            <option value="maquinas">Sólo Máquinas</option>
            <option value="peso libre">Peso Libre</option>
            <option value="ambos">Híbrido (Ambos)</option>
          </select>
        </div>
      </div>

      <button 
        onClick={() => onGenerate(prefs)}
        disabled={isLoading}
        className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-900/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Analizando rutina...
          </span>
        ) : (
          "Generar Mi Rutina"
        )}
      </button>
    </div>
  );
};
