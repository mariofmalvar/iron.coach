
import React, { useState, useEffect, useRef } from 'react';
import { UserStats, UserPreferences, ChatMessage } from './types';
import { PrestigeCard } from './components/PrestigeCard';
import { WorkoutForm } from './components/WorkoutForm';
import { getCoachResponse } from './services/geminiService';
import { MOCK_LEADERBOARD, PRESTIGE_TIERS } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'workout' | 'stats' | 'chat'>('home');
  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem('iron_coach_stats');
    return saved ? JSON.parse(saved) : {
      streak: 0,
      maxStreak: 0,
      lastTrained: null,
      totalDays: 0,
      missedDays: 0
    };
  });

  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [workoutRoutine, setWorkoutRoutine] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('iron_coach_stats', JSON.stringify(stats));
  }, [stats]);

  const handleTrain = async () => {
    const today = new Date().toISOString().split('T')[0];
    
    if (stats.lastTrained === today) {
      alert("¡Ya has registrado tu entreno de hoy! Descansa un poco.");
      return;
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    let newStreak = stats.streak;
    let newMissed = stats.missedDays;

    if (stats.lastTrained === yesterdayStr) {
      newStreak += 1;
    } else if (stats.lastTrained === null) {
      newStreak = 1;
    } else {
      newStreak = 1;
      newMissed += 1;
    }

    setStats(prev => ({
      ...prev,
      streak: newStreak,
      maxStreak: Math.max(newStreak, prev.maxStreak),
      lastTrained: today,
      totalDays: prev.totalDays + 1,
      missedDays: newMissed
    }));

    const coachWords = await getCoachResponse("Acabo de terminar mi entrenamiento. ¡Súmame esa racha!", undefined, { ...stats, streak: newStreak });
    setChatHistory(prev => [...prev, { role: 'assistant', content: coachWords }]);
    setView('chat');
  };

  const generateRoutine = async (prefs: UserPreferences) => {
    setIsLoading(true);
    const routine = await getCoachResponse(
      `Genérame una rutina semanal para mi nivel ${prefs.level} con ${prefs.daysPerWeek} días a la semana. Objetivo: ${prefs.goal}. Tengo acceso a ${prefs.equipment}.`,
      prefs,
      stats
    );
    setWorkoutRoutine(routine);
    setIsLoading(false);
  };

  const renderRoutineText = (text: string) => {
    return text.split('\n').map((line, i) => {
      const trimmed = line.trim();
      if (!trimmed) return <div key={i} className="h-4" />;
      
      const isTitle = (trimmed === trimmed.toUpperCase() && trimmed.length > 3) || trimmed.includes('DÍA') || trimmed.includes('RECOMENDACIÓN');
      const isListItem = trimmed.startsWith('-');

      if (isTitle) {
        return <h4 key={i} className="text-blue-400 font-black text-sm uppercase tracking-widest mt-4 mb-2">{trimmed}</h4>;
      }
      if (isListItem) {
        return <p key={i} className="text-slate-200 text-sm ml-2 border-l-2 border-slate-700 pl-3 py-1 my-0.5">{trimmed.substring(1).trim()}</p>;
      }
      return <p key={i} className="text-slate-400 text-xs italic leading-relaxed">{trimmed}</p>;
    });
  };

  // Helper for consistency calculation
  const consistencyRate = stats.totalDays + stats.missedDays > 0 
    ? Math.round((stats.totalDays / (stats.totalDays + stats.missedDays)) * 100)
    : 0;

  const currentTier = PRESTIGE_TIERS.find(t => stats.streak >= t.minDays) || PRESTIGE_TIERS[PRESTIGE_TIERS.length - 1];

  return (
    <div className="min-h-screen pb-24 max-w-md mx-auto relative px-4 pt-6">
      <header className="flex justify-between items-center mb-8 px-2">
        <div>
          <h1 className="text-2xl font-black text-white italic tracking-tighter">IRON<span className="text-blue-500">COACH</span></h1>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Gimnasio & Prestigio</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center overflow-hidden">
          <img src="https://picsum.photos/100/100" alt="Avatar" />
        </div>
      </header>

      <main className="space-y-6">
        {view === 'home' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <PrestigeCard stats={stats} />
            
            <div className="grid grid-cols-2 gap-4">
              <button onClick={handleTrain} className="glass p-6 rounded-3xl flex flex-col items-center justify-center gap-3 active:scale-95 transition-all border-b-4 border-b-blue-600 group">
                <span className="text-4xl group-hover:scale-110 transition-transform">🔥</span>
                <span className="font-bold text-slate-200">Entrenar Hoy</span>
              </button>
              <button onClick={() => setView('workout')} className="glass p-6 rounded-3xl flex flex-col items-center justify-center gap-3 active:scale-95 transition-all border-b-4 border-b-emerald-600 group">
                <span className="text-4xl group-hover:scale-110 transition-transform">📋</span>
                <span className="font-bold text-slate-200">Pedir Rutina</span>
              </button>
            </div>

            <div className="glass p-5 rounded-3xl">
              <h3 className="text-sm font-bold text-slate-400 uppercase mb-4 flex items-center gap-2">
                <span className="w-1.5 h-4 bg-blue-500 rounded-full"></span>
                Top Local del Gimnasio
              </h3>
              <div className="space-y-3">
                {MOCK_LEADERBOARD.map((user, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-2xl bg-slate-800/40 border border-slate-700/30">
                    <div className="flex items-center gap-3">
                      <span className={`w-6 text-center font-bold ${idx < 3 ? 'text-yellow-500' : 'text-slate-500'}`}>{idx + 1}</span>
                      <div>
                        <p className="text-sm font-bold text-slate-100">{user.name}</p>
                        <p className="text-[10px] text-slate-500 uppercase font-medium">{user.tier}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-black text-blue-400">{user.streak}</p>
                      <p className="text-[8px] text-slate-500 uppercase font-bold">Racha</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {view === 'workout' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <WorkoutForm onGenerate={generateRoutine} isLoading={isLoading} />
            {workoutRoutine && (
              <div className="glass p-6 rounded-3xl shadow-inner bg-slate-900/40">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-black text-white uppercase tracking-tighter">Plan de Entrenamiento</h3>
                  <button onClick={() => setWorkoutRoutine(null)} className="text-[10px] text-rose-500 font-bold uppercase tracking-widest bg-rose-500/10 px-3 py-1 rounded-full">Reiniciar</button>
                </div>
                <div className="space-y-1">
                  {renderRoutineText(workoutRoutine)}
                </div>
              </div>
            )}
            <button onClick={() => setView('home')} className="w-full py-4 text-slate-500 text-sm font-bold uppercase tracking-widest hover:text-white transition-colors">Volver al inicio</button>
          </div>
        )}

        {view === 'chat' && (
          <div className="flex flex-col h-[70vh] animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
              {chatHistory.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-blue-600 text-white rounded-br-none shadow-lg font-medium' 
                      : 'bg-slate-800 text-slate-100 border border-slate-700 rounded-bl-none font-normal'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-4 flex gap-2">
              <input 
                type="text"
                placeholder="Escribe a tu entrenador..."
                className="flex-1 bg-slate-800 border border-slate-700 rounded-2xl px-4 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
                onKeyDown={async (e) => {
                  if (e.key === 'Enter' && e.currentTarget.value) {
                    const text = e.currentTarget.value;
                    e.currentTarget.value = '';
                    setChatHistory(prev => [...prev, { role: 'user', content: text }]);
                    const resp = await getCoachResponse(text, undefined, stats);
                    setChatHistory(prev => [...prev, { role: 'assistant', content: resp }]);
                  }
                }}
              />
            </div>
            <button onClick={() => setView('home')} className="mt-4 w-full py-2 text-slate-500 text-xs font-bold uppercase">Cerrar Chat</button>
          </div>
        )}

        {view === 'stats' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="relative overflow-hidden glass p-6 rounded-3xl border-b-4 border-blue-500/30">
                <div className={`absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br ${currentTier.color} opacity-10 blur-3xl`}></div>
                <h2 className="text-2xl font-black text-white uppercase tracking-tighter mb-1">Tu Progreso</h2>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-6">Puesto #12 en tu gimnasio</p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/30">
                    <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Racha Actual</p>
                    <p className="text-2xl font-black text-white">{stats.streak} <span className="text-xs text-slate-500">días</span></p>
                  </div>
                  <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/30">
                    <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Máxima Racha</p>
                    <p className="text-2xl font-black text-blue-500">{stats.maxStreak} <span className="text-xs text-slate-500">días</span></p>
                  </div>
                  <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/30">
                    <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Entrenos Totales</p>
                    <p className="text-2xl font-black text-emerald-500">{stats.totalDays}</p>
                  </div>
                  <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/30">
                    <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Días Fallidos</p>
                    <p className="text-2xl font-black text-rose-500">{stats.missedDays}</p>
                  </div>
                </div>
             </div>

             <div className="glass p-6 rounded-3xl">
                <div className="flex justify-between items-end mb-4">
                  <div>
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Consistencia</h3>
                    <p className="text-3xl font-black text-white">{consistencyRate}%</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-500 font-bold uppercase">Meta Semanal</p>
                    <p className="text-xs font-bold text-slate-300">4 / 7 entrenos</p>
                  </div>
                </div>
                <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden flex">
                  <div className="h-full bg-blue-500" style={{ width: `${consistencyRate}%` }}></div>
                  <div className="h-full bg-rose-500/30" style={{ width: `${100 - consistencyRate}%` }}></div>
                </div>
                <p className="text-[10px] text-slate-500 mt-3 italic leading-tight text-center">
                  "La disciplina pesa gramos, el arrepentimiento pesa toneladas."
                </p>
             </div>

             <div className="glass p-6 rounded-3xl">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Última Actividad</h3>
                <div className="flex justify-between gap-1">
                  {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((day, idx) => {
                    const isToday = new Date().getDay() === (idx + 1) % 7;
                    const isActive = idx < 4; // Mock logic for visual representation
                    return (
                      <div key={idx} className="flex flex-col items-center gap-2">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-black border ${
                          isActive 
                            ? 'bg-blue-600 border-blue-400 text-white' 
                            : 'bg-slate-800 border-slate-700 text-slate-600'
                        } ${isToday ? 'ring-2 ring-white/20' : ''}`}>
                          {isActive ? '✓' : ''}
                        </div>
                        <span className={`text-[10px] font-bold ${isToday ? 'text-blue-400' : 'text-slate-600'}`}>{day}</span>
                      </div>
                    )
                  })}
                </div>
             </div>

             <button onClick={() => setView('home')} className="w-full py-4 text-slate-500 text-sm font-bold uppercase tracking-widest hover:text-white transition-colors">Volver al Dashboard</button>
          </div>
        )}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-slate-900/90 backdrop-blur-xl border-t border-slate-800 p-4 flex justify-around items-center z-50 rounded-t-3xl shadow-2xl">
        <NavButton icon="🏠" label="Inicio" active={view === 'home'} onClick={() => setView('home')} />
        <NavButton icon="📋" label="Rutina" active={view === 'workout'} onClick={() => setView('workout')} />
        <NavButton icon="💬" label="Coach" active={view === 'chat'} onClick={() => setView('chat')} />
        <NavButton icon="📊" label="Stats" active={view === 'stats'} onClick={() => setView('stats')} />
      </nav>
    </div>
  );
};

interface NavButtonProps {
  icon: string;
  label: string;
  active: boolean;
  onClick: () => void;
}

const NavButton: React.FC<NavButtonProps> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-blue-500 scale-110' : 'text-slate-500'}`}
  >
    <span className="text-xl">{icon}</span>
    <span className="text-[10px] font-bold uppercase tracking-tighter">{label}</span>
    {active && <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-0.5 shadow-lg shadow-blue-500/50"></div>}
  </button>
);

export default App;
