import React, { useState, useEffect, useRef } from 'react';
import { 
  Trophy, 
  Flame, 
  Play, 
  Pause, 
  RotateCcw, 
  MapPin, 
  TrendingUp, 
  Plus, 
  CheckCircle, 
  History, 
  X, 
  Star, 
  Timer, 
  Info,
  Calendar
} from 'lucide-react';
import { AthleteLog } from '../types';

const INITIAL_ATHLETE_LOGS: AthleteLog[] = [
  {
    id: 'al-1',
    runnerName: 'Evans Kiprop (Elite)',
    category: 'elite',
    distanceKm: 21.1,
    elevationGainM: 450,
    durationMinutes: 67, // Half-marathon in altitude! 
    avgPace: '3:10 min/km',
    date: '2026-05-25'
  },
  {
    id: 'al-2',
    runnerName: 'Faith Jeruto (Intermediate)',
    category: 'intermediate',
    distanceKm: 12.0,
    elevationGainM: 280,
    durationMinutes: 48,
    avgPace: '4:00 min/km',
    date: '2026-05-24'
  }
];

export default function SportsHub() {
  const [logs, setLogs] = useState<AthleteLog[]>([]);
  const [successMessage, setSuccessMessage] = useState('');

  // Runner Form details
  const [runnerName, setRunnerName] = useState('');
  const [category, setCategory] = useState<AthleteLog['category']>('elite');
  const [distance, setDistance] = useState('');
  const [elevation, setElevation] = useState('');
  const [duration, setDuration] = useState('');

  // Ticking stopwatch state
  const [timeMs, setTimeMs] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef<any>(null);
  const startTimeRef = useRef<number>(0);
  const accumulatedTimeRef = useRef<number>(0);

  useEffect(() => {
    const cached = localStorage.getItem('kimnai_athlete_logs');
    if (cached) {
      try {
        setLogs(JSON.parse(cached));
      } catch (e) {
        setLogs(INITIAL_ATHLETE_LOGS);
      }
    } else {
      setLogs(INITIAL_ATHLETE_LOGS);
      localStorage.setItem('kimnai_athlete_logs', JSON.stringify(INITIAL_ATHLETE_LOGS));
    }
  }, []);

  // Cleaning up stopwatch timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleStartStop = () => {
    if (isRunning) {
      // Pause
      clearInterval(timerRef.current);
      accumulatedTimeRef.current += Date.now() - startTimeRef.current;
      setIsRunning(false);
    } else {
      // Start
      startTimeRef.current = Date.now();
      setIsRunning(true);
      timerRef.current = setInterval(() => {
        const delta = Date.now() - startTimeRef.current;
        setTimeMs(accumulatedTimeRef.current + delta);
      }, 10);
    }
  };

  const handleReset = () => {
    clearInterval(timerRef.current);
    setIsRunning(false);
    setTimeMs(0);
    accumulatedTimeRef.current = 0;
  };

  const formatStopwatch = (totalMs: number) => {
    const minutes = Math.floor(totalMs / 60000);
    const seconds = Math.floor((totalMs % 60000) / 1000);
    const centiseconds = Math.floor((totalMs % 1000) / 10);

    const mStr = minutes.toString().padStart(2, '0');
    const sStr = seconds.toString().padStart(2, '0');
    const cStr = centiseconds.toString().padStart(2, '0');

    return `${mStr}:${sStr}.${cStr}`;
  };

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    const dKm = parseFloat(distance);
    const eGain = parseInt(elevation) || 0;
    const durMin = parseFloat(duration);

    if (!runnerName || isNaN(dKm) || isNaN(durMin) || dKm <= 0 || durMin <= 0) return;

    // Calculate pace
    // Pace = durationMinutes / distance
    const totalSecs = durMin * 60;
    const secsPerKm = totalSecs / dKm;
    const paceMins = Math.floor(secsPerKm / 60);
    const paceSecs = Math.round(secsPerKm % 60);
    const paceString = `${paceMins}:${paceSecs.toString().padStart(2, '0')} min/km`;

    const newLog: AthleteLog = {
      id: `al-${Date.now()}`,
      runnerName,
      category,
      distanceKm: dKm,
      elevationGainM: eGain,
      durationMinutes: durMin,
      avgPace: paceString,
      date: new Date().toISOString().split('T')[0]
    };

    const updated = [newLog, ...logs];
    setLogs(updated);
    localStorage.setItem('kimnai_athlete_logs', JSON.stringify(updated));

    // Clear form
    setRunnerName('');
    setDistance('');
    setElevation('');
    setDuration('');

    setSuccessMessage(`Session logged for ${runnerName}! Pace calculated: ${paceString}`);
    setTimeout(() => {
      setSuccessMessage('');
    }, 4000);
  };

  const deleteLog = (id: string) => {
    const updated = logs.filter(l => l.id !== id);
    setLogs(updated);
    localStorage.setItem('kimnai_athlete_logs', JSON.stringify(updated));
  };

  return (
    <div className="space-y-10 animate-fade-in">
      {/* Athletics header banner */}
      <div className="bg-slate-900 text-white p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border border-slate-950">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 bg-slate-950 px-2.5 py-1 border border-slate-800 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            <Trophy className="w-3.5 h-3.5 text-slate-400" />
            High Altitude Athletics Track
          </div>
          <h2 className="text-2xl md:text-3xl font-sans font-light tracking-tight">
            Kimnai <span className="font-bold">Athletics & Training Lab</span>
          </h2>
          <p className="text-xs md:text-sm text-slate-400 font-light max-w-xl leading-relaxed">
            Sited in Elgeyo Marakwet, the absolute breeding ground of national marathon legends. Thin mountain air stimulates natural red blood cell counts, allowing runners to push cardiopulmonary VO2 limits.
          </p>
        </div>

        <div className="bg-slate-950 p-5 border border-slate-800 text-xs space-y-1 w-full md:w-auto">
          <div className="font-bold text-[10px] text-white uppercase tracking-widest flex items-center gap-2">
            <MapPin className="w-4 h-4 text-slate-400" />
            Altitude Adaptability
          </div>
          <p className="text-xl font-mono text-white font-bold">2,750 Meters <span className="text-xs font-normal text-slate-500">ASL</span></p>
          <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Home of Champions Territory</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left column: Coach's Stop watch, Altitude acclimatization advice */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Coach stopwatch */}
          <div className="bg-white rounded-2xl border border-stone-200/80 p-6 shadow-sm space-y-6">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-stone-800 flex items-center gap-1.5">
                <Timer className="w-4.5 h-4.5 text-emerald-700" />
                Coach\'s Training Stop Watch
              </h3>
              <p className="text-xs text-stone-500 font-light">
                Record exact trail splits during hill repeats and interval loops. Click split to automatically calculate pace boundaries.
              </p>
            </div>

            {/* Stopwatch visual display block */}
            <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 md:p-8 flex flex-col items-center justify-center space-y-5 shadow-inner">
              <p className="text-5xl md:text-6xl font-mono font-bold tracking-wider text-emerald-400 leading-none">
                {formatStopwatch(timeMs)}
              </p>
              
              <div className="flex gap-4">
                <button
                  id="stopwatch-start"
                  onClick={handleStartStop}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    isRunning 
                    ? 'bg-rose-600 hover:bg-rose-500 text-white' 
                    : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                  }`}
                >
                  {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {isRunning ? 'Pause Loop' : 'Start Timer'}
                </button>
                
                <button
                  id="stopwatch-reset"
                  onClick={handleReset}
                  className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white text-xs font-semibold hover:border-white/20 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-stone-300" />
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* Training guidelines */}
          <div className="bg-white rounded-2xl border border-stone-200/80 p-6 shadow-sm space-y-4">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-stone-800 flex items-center gap-1.5">
                <Flame className="w-4.5 h-4.5 text-emerald-700" />
                Altitude Training Acclimatization Rules
              </h3>
              <p className="text-xs text-stone-500">
                Coaches recommend these safety metrics for foreign or junior runners starting out at the Kimnai high altitude.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-emerald-50/50 rounded-xl space-y-1 border border-emerald-100/40">
                <span className="text-xs font-bold text-emerald-800 block">Hydration Double Up</span>
                <p className="text-[11px] text-stone-600 leading-relaxed font-light">
                  Thin mountain mountain air increases respiratory water loss. Target 4-5 Litres of pure spring water daily.
                </p>
              </div>

              <div className="p-4 bg-amber-50/50 rounded-xl space-y-1 border border-amber-100/40">
                <span className="text-xs font-bold text-amber-800 block">Rest Period (Week 1)</span>
                <p className="text-[11px] text-stone-600 leading-relaxed font-light">
                  Limit intensive fartleks during the first 6 days. Focus purely on light morning aerobic jogs below 130 bpm.
                </p>
              </div>

              <div className="p-4 bg-stone-50 rounded-xl space-y-1 border border-stone-100">
                <span className="text-xs font-bold text-stone-800 block">Trail Elevation Caution</span>
                <p className="text-[11px] text-stone-600 leading-relaxed font-light">
                  Dirt tracks around forest reserves contain extreme hills. Start on flat cooperative feeder roads.
                </p>
              </div>
            </div>

            {/* Champions roster */}
            <div className="bg-stone-50 p-4 rounded-xl border border-stone-100 space-y-2 mt-4 text-xs font-light">
              <h4 className="text-xs font-bold text-stone-800 flex items-center gap-1">
                <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
                Legendary Athletes of the Region
              </h4>
              <p className="text-stone-600 leading-relaxed">
                Elite runners like <strong className="font-semibold">Brimin Kipruto</strong> (3000m Steeplechase Gold Medalist), <strong className="font-semibold">Sally Kipyego</strong> (Olympic Silver medalist), and multiple marathon champions maintain elite or ancestral training lineage here.
              </p>
            </div>
          </div>
        </div>

        {/* Right column: Log Workout form & workout stats */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-stone-200/80 p-6 shadow-sm space-y-5">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-stone-800 flex items-center gap-1.5">
                <Plus className="w-4.5 h-4.5 text-emerald-700" />
                Register Endurance Session
              </h3>
              <p className="text-xs text-stone-500">
                Log completed runs. The system auto-calculates splits and pace vectors to assess thin-air speed.
              </p>
            </div>

            {successMessage && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-3 py-2 rounded-xl flex items-center gap-2 text-xs font-semibold animate-fade-in">
                <CheckCircle className="w-4.5 h-4.5 text-emerald-600 flex-shrink-0" />
                <span>{successMessage}</span>
              </div>
            )}

            <form onSubmit={handleAddLog} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-stone-700">Runner\'s Name <span className="text-rose-500">*</span></label>
                  <input 
                    id="runner-name-input"
                    type="text" 
                    value={runnerName}
                    onChange={(e) => setRunnerName(e.target.value)}
                    placeholder="e.g., Linus Kemboi"
                    className="w-full px-4 py-2 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 text-xs focus:bg-white focus:outline-none"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-stone-700">Athlete Grade</label>
                  <select 
                    id="runner-category-select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as AthleteLog['category'])}
                    className="w-full px-4 py-2 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 text-xs focus:bg-white focus:outline-none"
                  >
                    <option value="elite">⚡ Elite Professional</option>
                    <option value="intermediate">🏃 Intermediate Runner</option>
                    <option value="junior">🌱 Emerging Junior</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-stone-700 uppercase">distance (km)</label>
                  <input 
                    id="runner-distance-input"
                    type="number" 
                    step="0.1"
                    value={distance}
                    onChange={(e) => setDistance(e.target.value)}
                    placeholder="e.g., 15"
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 text-xs focus:bg-white focus:outline-none placeholder-stone-400"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-stone-700 uppercase">elev gain (m)</label>
                  <input 
                    id="runner-elevation-input"
                    type="number" 
                    value={elevation}
                    onChange={(e) => setElevation(e.target.value)}
                    placeholder="e.g., 300"
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 text-xs focus:bg-white focus:outline-none placeholder-stone-400"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-stone-700 uppercase">time (mins)</label>
                  <input 
                    id="runner-duration-input"
                    type="number" 
                    step="0.1"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    placeholder="e.g., 55"
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 text-xs focus:bg-white focus:outline-none placeholder-stone-400"
                    required
                  />
                </div>
              </div>

              <button 
                id="btn-workout-submit"
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold active:scale-[0.98] transition-all cursor-pointer shadow-sm pt-3"
              >
                Log Training Session
              </button>
            </form>
          </div>

          {/* Log list */}
          <div className="bg-white rounded-2xl border border-stone-200/80 p-5 shadow-sm space-y-4">
            <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wider flex items-center gap-1 border-b border-stone-100 pb-2.5">
              <History className="w-4 h-4 text-stone-500" />
              Kimnai Track Session Ledger
            </h4>

            {logs.length > 0 ? (
              <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                {logs.map((log) => (
                  <div key={log.id} className="p-3 rounded-xl border border-stone-100 bg-stone-50/50 flex justify-between items-start gap-4 hover:bg-stone-50 transition-colors text-xs">
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-stone-800 truncate">{log.runnerName}</span>
                        <span className={`text-[9px] font-mono font-bold uppercase px-1.5 rounded ${
                          log.category === 'elite' 
                          ? 'bg-amber-100 text-amber-800' 
                          : log.category === 'intermediate' 
                          ? 'bg-blue-100 text-blue-800' 
                          : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {log.category}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[10px] text-stone-500 font-light">
                        <span className="font-semibold text-stone-700">{log.distanceKm} KM</span>
                        <span>•</span>
                        <span>{log.durationMinutes} Mins</span>
                        <span>•</span>
                        <span>+{log.elevationGainM}m Vert</span>
                      </div>

                      <div className="flex items-center gap-1 text-[10px] text-emerald-700 font-semibold font-mono">
                        <TrendingUp className="w-3.5 h-3.5" />
                        Avg Pace: {log.avgPace}
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                      <span className="text-[9px] text-stone-400 font-mono flex items-center gap-0.5">
                        <Calendar className="w-3 h-3" />
                        {log.date}
                      </span>
                      <button
                        id={`delete-workoutlog-${log.id}`}
                        onClick={() => deleteLog(log.id)}
                        className="text-stone-400 hover:text-stone-600 p-0.5 focus:outline-none"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[10px] text-stone-400 italic text-center py-4">No sports track records indexed under this cache.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
