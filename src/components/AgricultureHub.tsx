import React, { useState, useEffect } from 'react';
import { 
  Wheat, 
  TrendingUp, 
  Table, 
  LineChart, 
  Clipboard, 
  Calendar, 
  Coins, 
  Calculator, 
  Plus, 
  CheckCircle, 
  History, 
  X, 
  ArrowUpRight, 
  ArrowDownRight,
  Sparkles,
  Info
} from 'lucide-react';
import { MilkDelivery, MarketPrice } from '../types';

interface CropProfile {
  name: string;
  bestSeasons: string;
  durationMonths: number;
  expectedYield: string;
  soilNecessity: string;
  fertilizerGuide: string;
  icon: string;
}

const CROP_PROFILES: CropProfile[] = [
  {
    name: 'Irish Potatoes (Shangi)',
    bestSeasons: 'April - May (Sowing) • August - September (Harvest)',
    durationMonths: 4,
    expectedYield: '40 - 50 bags (50kg) per acre',
    soilNecessity: 'Highly porous loamy soils, fine volcanic ash mix. Thrives in cool, high altitude air.',
    fertilizerGuide: 'DAP (Diammonium Phosphate) at planting, followed by CAN top-dressing before tuber formation.',
    icon: '🥔'
  },
  {
    name: 'Highlands Tea',
    bestSeasons: 'Perennial (Cycle harvests every 7-14 days during wet breaks)',
    durationMonths: 12,
    expectedYield: '8,000 kg of green leaf per hectare annually',
    soilNecessity: 'Deep acidic well-drained red clay volcanic loam soils.',
    fertilizerGuide: 'NPK 25:5:5 compound fertilizer broadcasted during rainy seasonal breaks.',
    icon: '🍃'
  },
  {
    name: 'Pyrethrum Flowers',
    bestSeasons: 'May - July (Transplanting) • Multiple flower flushes monthly',
    durationMonths: 9,
    expectedYield: '300 - 400 kg dried flowers per acre',
    soilNecessity: 'Excellent elevation above 2,200m to induce uniform pyrethrins formation.',
    fertilizerGuide: 'Single Super Phosphate (SSP) during planting is highly recommended.',
    icon: '🌼'
  },
  {
    name: 'Highlands Maize (H614D)',
    bestSeasons: 'March (Sowing) • October - November (Harvest)',
    durationMonths: 8,
    expectedYield: '25 - 35 bags (90kg) per acre',
    soilNecessity: 'Rich, moist volcanic loam clay, deep till required.',
    fertilizerGuide: 'DAP at planting. CAN fertilizer top-dress when plant reaches knee-height.',
    icon: '🌽'
  }
];

const INITIAL_MARKET_PRICES: MarketPrice[] = [
  { id: 'mp-1', item: 'Irish Potatoes (Shangi)', unit: '90kg Bag', currentPriceKes: 3400, percentageChange: 8.5, trend: 'up' },
  { id: 'mp-2', item: 'Raw Pure Milk', currentPriceKes: 48, unit: 'Per Litre/KG', percentageChange: 2.1, trend: 'up' },
  { id: 'mp-3', item: 'White Cabbages', currentPriceKes: 1800, unit: 'Medium Crop Bag', percentageChange: -4.2, trend: 'down' },
  { id: 'mp-4', item: 'Pyrethrum Dried Flowers', currentPriceKes: 250, unit: 'Per KG (Premium)', percentageChange: 0, trend: 'stable' }
];

const INITIAL_DELIVERIES: MilkDelivery[] = [
  {
    id: 'md-1',
    farmerId: 'KM-F299',
    farmerName: 'Linus Kipchirchir',
    date: '2026-05-24',
    amountKg: 18.5,
    timeOfDay: 'morning',
    fatContentPercentage: 4.1
  },
  {
    id: 'md-2',
    farmerId: 'KM-F299',
    farmerName: 'Linus Kipchirchir',
    date: '2026-05-25',
    amountKg: 14.2,
    timeOfDay: 'evening',
    fatContentPercentage: 3.9
  }
];

export default function AgricultureHub() {
  const [activeCropIdx, setActiveCropIdx] = useState<number>(0);
  const [deliveries, setDeliveries] = useState<MilkDelivery[]>([]);
  const [prices] = useState<MarketPrice[]>(INITIAL_MARKET_PRICES);
  const [successMessage, setSuccessMessage] = useState('');

  // Form states for Milk Delivery Ledger
  const [farmerId, setFarmerId] = useState('KM-F299');
  const [farmerName, setFarmerName] = useState('Linus Kipchirchir');
  const [amountKg, setAmountKg] = useState('');
  const [timeOfDay, setTimeOfDay] = useState<'morning' | 'evening'>('morning');
  const [fatContent, setFatContent] = useState('4.0');

  useEffect(() => {
    const cached = localStorage.getItem('kimnai_milk_deliveries');
    if (cached) {
      try {
        setDeliveries(JSON.parse(cached));
      } catch (e) {
        setDeliveries(INITIAL_DELIVERIES);
      }
    } else {
      setDeliveries(INITIAL_DELIVERIES);
      localStorage.setItem('kimnai_milk_deliveries', JSON.stringify(INITIAL_DELIVERIES));
    }
  }, []);

  const handleAddMilkLog = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amountKg);
    const parsedFat = parseFloat(fatContent);
    if (isNaN(parsedAmount) || parsedAmount <= 0) return;

    const newLog: MilkDelivery = {
      id: `md-${Date.now()}`,
      farmerId,
      farmerName,
      date: new Date().toISOString().split('T')[0],
      amountKg: parsedAmount,
      timeOfDay,
      fatContentPercentage: parsedFat || 4.0
    };

    const updated = [newLog, ...deliveries];
    setDeliveries(updated);
    localStorage.setItem('kimnai_milk_deliveries', JSON.stringify(updated));

    setAmountKg('');
    setFatContent('4.0');
    setSuccessMessage(`Milk weight logged successfully: ${parsedAmount} KG recorded.`);
    setTimeout(() => {
      setSuccessMessage('');
    }, 4000);
  };

  const deleteDelivery = (id: string) => {
    const updated = deliveries.filter(d => d.id !== id);
    setDeliveries(updated);
    localStorage.setItem('kimnai_milk_deliveries', JSON.stringify(updated));
  };

  // Payout calculation parameters
  const PAYOUT_RATE_PER_KG = 48; // Standard payout rate in KES from the Cooperative
  const totalKg = deliveries.reduce((acc, curr) => acc + curr.amountKg, 0);
  const totalPayoutEst = totalKg * PAYOUT_RATE_PER_KG;
  const currentMonthName = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="space-y-10 animate-fade-in">
      {/* Header Info Banner */}
      <div className="bg-slate-900 text-white p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border border-slate-950">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 bg-slate-950 px-2.5 py-1 border border-slate-800 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            <Wheat className="w-3.5 h-3.5 text-slate-400" />
            Agricultural Advisory Division
          </div>
          <h2 className="text-2xl md:text-3xl font-sans font-light tracking-tight">
            Highlands <span className="font-bold">Agriculture & Dairy Hub</span>
          </h2>
          <p className="text-xs md:text-sm text-slate-400 font-light max-w-xl leading-relaxed">
            Welcome to the smallholder farmer empowerment console. Check current wholesale agricultural market metrics, trace crop cycles, and record daily cow milk dispatch weight to forecast cooperative earnings.
          </p>
        </div>

        <div className="bg-slate-950 p-5 border border-slate-800 text-xs space-y-1 w-full md:w-auto">
          <div className="font-bold text-[10px] text-white uppercase tracking-widest flex items-center gap-2">
            <Coins className="w-4 h-4 text-slate-400" />
            Current Milk Purchase Price
          </div>
          <p className="text-xl font-mono text-white font-bold">KES 48.00 <span className="text-xs font-normal text-slate-500">/ KG</span></p>
          <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Guaranteed Minimum Rate</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Crop Calendar & Market prices */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Crop Profile Navigation & Display */}
          <div className="bg-white rounded-2xl border border-stone-200/80 p-6 shadow-sm space-y-5">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-stone-800 flex items-center gap-1.5">
                <Calendar className="w-4.5 h-4.5 text-emerald-700" />
                Highlands Crop Breeding & Sowing Guide
              </h3>
              <p className="text-xs text-stone-500">
                Optimized parameters for farming at high altitude (2,400m - 2,800m). Select a crop to view agronomical cycles.
              </p>
            </div>

            {/* Quick selector bar */}
            <div className="flex flex-wrap gap-2 border-b border-stone-100 pb-3">
              {CROP_PROFILES.map((crop, idx) => (
                <button
                  key={idx}
                  id={`crop-select-btn-${idx}`}
                  onClick={() => setActiveCropIdx(idx)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                    activeCropIdx === idx
                    ? 'bg-emerald-700 text-white shadow-sm'
                    : 'bg-stone-50 text-stone-600 border border-stone-100 hover:bg-stone-100/50'
                  }`}
                >
                  <span>{crop.icon}</span>
                  <span>{crop.name}</span>
                </button>
              ))}
            </div>

            {/* Selected Crop Profile detail panel */}
            <div className="space-y-4 animate-fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3 bg-stone-50 rounded-xl space-y-0.5 border border-stone-100">
                  <span className="text-[10px] font-bold text-stone-400 uppercase">optimal seasons</span>
                  <p className="text-xs font-semibold text-stone-700 leading-tight">
                    {CROP_PROFILES[activeCropIdx].bestSeasons}
                  </p>
                </div>

                <div className="p-3 bg-stone-50 rounded-xl space-y-0.5 border border-stone-100">
                  <span className="text-[10px] font-bold text-stone-400 uppercase">growth timeline</span>
                  <p className="text-xs font-semibold text-stone-700">
                    ~ {CROP_PROFILES[activeCropIdx].durationMonths} Months to harvest maturity
                  </p>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div>
                  <span className="font-bold text-stone-700">Predicted Output Level: </span>
                  <span className="text-stone-600 font-light">{CROP_PROFILES[activeCropIdx].expectedYield}</span>
                </div>
                <div>
                  <span className="font-bold text-stone-700">Soil & Geography Suitability: </span>
                  <p className="text-stone-600 font-light leading-relaxed mt-0.5">
                    {CROP_PROFILES[activeCropIdx].soilNecessity}
                  </p>
                </div>
                <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-100/50">
                  <span className="font-bold text-emerald-800">Essential Fertilizer Applications:</span>
                  <p className="text-stone-600 font-light leading-relaxed mt-0.5">
                    {CROP_PROFILES[activeCropIdx].fertilizerGuide}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Market Price indicators */}
          <div className="bg-white rounded-2xl border border-stone-200/80 p-6 shadow-sm space-y-4">
            <div className="flex justify-between items-baseline">
              <h3 className="text-base font-bold text-stone-800 flex items-center gap-1.5">
                <TrendingUp className="w-4.5 h-4.5 text-emerald-700" />
                Kimnai Wholesale Commodity Price Index
              </h3>
              <span className="text-[10px] text-stone-400 font-mono">May 2026 Rates</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prices.map((p) => (
                <div key={p.id} className="p-4 rounded-xl border border-stone-100 bg-stone-50/40 flex justify-between items-center group hover:border-emerald-200 transition-colors">
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-stone-700 block tracking-tight group-hover:text-emerald-700 transition-colors">{p.item}</span>
                    <span className="text-[10px] text-stone-400 font-medium">Unit: {p.unit}</span>
                  </div>
                  <div className="text-right space-y-0.5">
                    <p className="text-sm font-semibold text-stone-800 font-mono">KES {p.currentPriceKes}</p>
                    
                    {p.percentageChange > 0 ? (
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-600 font-mono">
                        <ArrowUpRight className="w-3.5 h-3.5" />
                        +{p.percentageChange}%
                      </span>
                    ) : p.percentageChange < 0 ? (
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-rose-600 font-mono">
                        <ArrowDownRight className="w-3.5 h-3.5" />
                        {p.percentageChange}%
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-stone-400 font-mono">Stable</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Dairy Delivery Ledger */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-stone-200/80 p-6 shadow-sm space-y-5">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-stone-800 flex items-center gap-1.5">
                <Calculator className="w-4.5 h-4.5 text-emerald-700" />
                Sacco Milk Delivery Ledger
              </h3>
              <p className="text-xs text-stone-500">
                Log daily milk volumes delivered to the Kimnai Depot. Generates calculated payout projections for local accounts.
              </p>
            </div>

            {successMessage && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-3 py-2 rounded-xl flex items-center gap-2 text-xs font-semibold animate-fade-in">
                <CheckCircle className="w-4.5 h-4.5 text-emerald-600 flex-shrink-0" />
                <span>{successMessage}</span>
              </div>
            )}

            <form onSubmit={handleAddMilkLog} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-stone-700">Farmer Sacco Code</label>
                  <input 
                    id="farmer-id-input"
                    type="text" 
                    value={farmerId}
                    onChange={(e) => setFarmerId(e.target.value)}
                    placeholder="e.g., KM-F299"
                    className="w-full px-4 py-2 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 text-xs focus:bg-white focus:outline-none"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-stone-700">Registered Name</label>
                  <input 
                    id="farmer-name-input"
                    type="text" 
                    value={farmerName}
                    onChange={(e) => setFarmerName(e.target.value)}
                    placeholder="Farmer Name"
                    className="w-full px-4 py-2 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 text-xs focus:bg-white focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-stone-700">Milk Quantity (in KG) <span className="text-rose-500">*</span></label>
                  <input 
                    id="milk-weight-input"
                    type="number" 
                    step="0.1"
                    value={amountKg}
                    onChange={(e) => setAmountKg(e.target.value)}
                    placeholder="e.g., 15.5 kg"
                    className="w-full px-4 py-2 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 placeholder-stone-400"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-stone-700">Target Fat Content (%)</label>
                  <input 
                    id="milk-fat-input"
                    type="number" 
                    step="0.1"
                    value={fatContent}
                    onChange={(e) => setFatContent(e.target.value)}
                    placeholder="e.g., 4.0"
                    className="w-full px-4 py-2 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 text-xs focus:bg-white focus:outline-none placeholder-stone-400"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-stone-700">Delivery Schedule</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'morning', label: '☀️ Morning Dispatch' },
                    { id: 'evening', label: '🌙 Evening Dispatch' }
                  ].map(sched => (
                    <button
                      key={sched.id}
                      id={`sched-log-btn-${sched.id}`}
                      type="button"
                      onClick={() => setTimeOfDay(sched.id as any)}
                      className={`py-2 rounded-xl border text-[11px] font-semibold transition-all cursor-pointer ${
                        timeOfDay === sched.id
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800 ring-1 ring-emerald-600'
                        : 'border-stone-200 hover:bg-stone-50 bg-white text-stone-600'
                      }`}
                    >
                      {sched.label}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                id="btn-milk-log-submit"
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold active:scale-[0.98] transition-all cursor-pointer shadow-sm pt-3"
              >
                Log Dispatch weight
              </button>
            </form>
          </div>

          {/* Monthly Payout Prognosis */}
          <div className="bg-white rounded-2xl border border-stone-200/80 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-stone-800 uppercase tracking-wide">Monthly Sacco Earnings forecast</span>
              <span className="text-[11px] text-stone-500 font-medium">{currentMonthName}</span>
            </div>

            <div className="bg-stone-50 p-4 rounded-xl border border-stone-100 divide-y divide-stone-100 space-y-3">
              <div className="pb-3 flex justify-between items-baseline">
                <span className="text-xs text-stone-500">Total Dairy Yield</span>
                <span className="text-lg font-bold text-stone-800 font-mono">{totalKg.toFixed(1)} KG</span>
              </div>
              
              <div className="pt-3 pb-2 flex justify-between items-baseline">
                <span className="text-xs text-stone-500">Co-Op Payout estimate</span>
                <div className="text-right">
                  <span className="text-xl font-bold text-emerald-700 font-mono">KES {totalPayoutEst.toLocaleString()}</span>
                  <p className="text-[9px] text-stone-400">Calculated Gross @ KES {PAYOUT_RATE_PER_KG}/KG</p>
                </div>
              </div>
            </div>

            {/* Delivery log entries */}
            <div className="space-y-2 mt-4 pt-4 border-t border-stone-100">
              <h4 className="text-[11px] font-bold text-stone-700 uppercase tracking-widest flex items-center gap-1">
                <History className="w-3.5 h-3.5 text-stone-400" />
                Dispatch Audit logs
              </h4>

              {deliveries.length > 0 ? (
                <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                  {deliveries.map((del) => (
                    <div key={del.id} className="p-2.5 rounded-lg border border-stone-50 bg-stone-50/50 flex justify-between items-center text-xs">
                      <div>
                        <div className="flex items-center gap-1.5 font-medium text-stone-700">
                          <span>{del.amountKg.toFixed(1)} KG</span>
                          <span className="text-[9px] px-1.5 bg-stone-200 text-stone-600 rounded">BF: {del.fatContentPercentage}%</span>
                        </div>
                        <span className="text-[9px] text-stone-400 font-mono">
                          {del.date} • {del.timeOfDay.toUpperCase()}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-stone-700 font-mono">KES {(del.amountKg * PAYOUT_RATE_PER_KG).toFixed(0)}</span>
                        <button
                          id={`delete-milkhistory-${del.id}`}
                          onClick={() => deleteDelivery(del.id)}
                          className="text-stone-400 hover:text-stone-600 p-0.5 focus:outline-none"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[10px] text-stone-400 italic text-center py-4">No active delivery entries recorded on this terminal.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
