import { useState, useEffect } from 'react';
import { 
  MapPin, 
  Clock, 
  CloudSun, 
  Building, 
  Trophy, 
  Heart, 
  TrendingUp, 
  Map, 
  ChevronRight, 
  Sparkles,
  Info
} from 'lucide-react';

interface AboutHomeProps {
  onNavigate: (tab: string) => void;
}

export default function AboutHome({ onNavigate }: AboutHomeProps) {
  const [localTime, setLocalTime] = useState<string>('');
  
  useEffect(() => {
    // Keep local clock running (Simulate East Africa Time UTC+3)
    const updateTime = () => {
      const now = new Date();
      // Add 3 hours for East Africa Time (EAT) from UTC
      const eatOffset = 3 * 60 * 60 * 1000;
      const eatTime = new Date(now.getTime() + eatOffset);
      
      const timeString = eatTime.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
        timeZone: 'UTC'
      });
      setLocalTime(timeString);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { label: 'Altitude', value: '2,750m', desc: 'Thinned-air high altitude', icon: MapPin, color: 'text-slate-900 bg-white border border-slate-200' },
    { label: 'Primary Economy', value: 'Dairy & Potatoes', desc: 'Fertile volcanic soils', icon: TrendingUp, color: 'text-slate-900 bg-white border border-slate-200' },
    { label: 'Athletic Zone', value: 'Highlands camp', desc: 'Home of long-distance giants', icon: Trophy, color: 'text-slate-900 bg-white border border-slate-200' },
    { label: 'Primary Care', value: 'Kimnai Dispensary', desc: 'Maternal & general medical services', icon: Heart, color: 'text-slate-900 bg-white border border-slate-200' },
  ];

  const landmarks = [
    {
      name: 'Kimnai Community Dispensary',
      tag: 'Healthcare',
      description: 'The critical health provision facility in Kimnai. Offering comprehensive maternal services, child immunizations, and general outpatient diagnosis.',
      tab: 'health',
      phone: '+254 712 345678'
    },
    {
      name: 'Kimnai Dairy Co-operative Depot',
      tag: 'Agriculture',
      description: 'The focal point of regional dairy marketing. Hundreds of local smallholders aggregate daily milk yields for dispatch to commercial processors.',
      tab: 'farming',
      phone: '+254 723 456789'
    },
    {
      name: 'High-Altitude Athletics Dirt Loop',
      tag: 'Sports',
      description: 'The historical 400m red-dirt clay training loop where emerging local talents run parallel with world champions in thin air.',
      tab: 'sports',
      phone: 'Local Captain: +254 734 567890'
    },
    {
      name: 'Kimnai Town Market Day Place',
      tag: 'Economic',
      description: 'Boisterous market grounds hosting local traders. Weekly source of top-tier organic Irish potatoes, mutton, local vegetables, and knitwear.',
      tab: 'market',
      phone: 'Market Marshal Office'
    }
  ];

  return (
    <div className="space-y-12">
      {/* Hero Banner Section */}
      <section className="relative flex-1 flex items-center bg-white border border-slate-200 p-8 sm:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 w-full gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="mb-6 flex items-center gap-4">
              <div className="h-[1px] w-12 bg-slate-900"></div>
              <span className="text-xs uppercase tracking-[0.3em] font-semibold text-slate-400">Established 1994 • Elgeyo Marakwet</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-light text-slate-900 leading-[1.1] mb-8 font-sans">
              Where <span className="font-bold">Kimnai Highlands</span><br/>Find Its <span className="italic font-serif">Balance.</span>
            </h1>
            <p className="text-base text-slate-600 max-w-md leading-relaxed mb-10 font-sans font-light">
              Welcome to the digital heart of Kimnai. Situated high up in the magnificent Cherang'any hills at 2,750m, our town is a resilient community powered by rich volcanic soils, hard-working smallholders, and world-class runners.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                id="hero-go-farming"
                onClick={() => onNavigate('farming')}
                className="px-6 py-3 bg-slate-900 hover:bg-slate-850 text-white text-xs font-bold uppercase tracking-widest cursor-pointer transition-all active:scale-[0.98]"
              >
                Farming Portal
              </button>
              <button 
                id="hero-go-health"
                onClick={() => onNavigate('health')}
                className="px-6 py-3 border border-slate-200 hover:bg-slate-50 text-slate-905 text-xs font-bold uppercase tracking-widest cursor-pointer transition-all active:scale-[0.98]"
              >
                Health Center
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 flex items-center justify-center py-8 bg-slate-50 border-l border-slate-200 h-full min-h-[300px]">
            <div className="w-56 h-56 border-2 border-slate-900 rotate-45 flex items-center justify-center relative">
              <div className="w-40 h-40 bg-slate-900 flex items-center justify-center">
                <span className="text-white -rotate-45 text-3xl font-light tracking-tighter">K / C</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Regional Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Local Clock Widget */}
        <div className="bg-white p-6 border border-slate-200 flex flex-col justify-between space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-slate-500 text-[10px] font-bold tracking-widest uppercase">Local Time (EAT / East Africa)</span>
            <Clock className="w-5 h-5 text-slate-900" />
          </div>
          <div>
            <p className="text-3xl font-mono font-bold tracking-tight text-slate-900">{localTime || '00:00:00 AM'}</p>
            <p className="text-xs text-slate-400 mt-1 uppercase tracking-wide font-medium">UTC +3 Hours • Highlands Market Active</p>
          </div>
        </div>

        {/* Dynamic Weather */}
        <div className="bg-white p-6 border border-slate-200 flex flex-col justify-between space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-slate-500 text-[10px] font-bold tracking-widest uppercase">Highlands Weather</span>
            <CloudSun className="w-5 h-5 text-slate-900" />
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <p className="text-3xl font-bold tracking-tight text-slate-900">14°C</p>
              <span className="text-[10px] font-bold text-slate-900 bg-slate-100 border border-slate-200 px-2 py-0.5 uppercase tracking-wider">Mist & Crisp</span>
            </div>
            <p className="text-xs text-slate-400 mt-1 uppercase tracking-wide font-medium">Hilly breezes ideal for agriculture</p>
          </div>
        </div>

        {/* Info Alert */}
        <div className="bg-slate-900 text-slate-100 p-6 border border-slate-800 flex flex-col justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-2 text-slate-100 font-bold text-xs uppercase tracking-wider">
            <Info className="w-4 h-4 text-slate-300 flex-shrink-0" />
            Empowering Kimnai Locally
          </div>
          <p className="text-xs text-slate-400 leading-relaxed font-light">
            This workspace serves as a digital directory and self-management portal to keep track of announcements, milk payouts, running times, and clinic bookings locally.
          </p>
          <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Chief Office: Wilson K. Kipkosgei</div>
        </div>
      </div>

      {/* Key Highland Stats Grid */}
      <div className="space-y-4">
        <h2 className="text-2xl font-serif font-bold text-stone-800 tracking-tight">Regional Vital Indicators</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white p-5 rounded-2xl border border-stone-100 shadow-[0_1px_3px_rgba(0,0,0,0.02)] space-y-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <p className="text-xs text-stone-400 font-medium">{stat.label}</p>
                <h3 className="text-lg font-bold text-stone-800">{stat.value}</h3>
                <p className="text-[11px] text-stone-500 leading-tight">{stat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hub Landmark Directory */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-2xl font-serif font-bold text-slate-900 tracking-tight">Kimnai Centre Local Directory</h2>
            <p className="text-xs text-slate-500 mt-0.5">Explore the pillars that hold our trading center together.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {landmarks.map((landmark, idx) => (
            <div 
              key={idx} 
              className="bg-white p-6 border border-slate-200 hover:border-slate-900 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold tracking-widest py-0.5 px-2 bg-slate-100 border border-slate-200 text-slate-800">
                    {landmark.tag}
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono select-none">
                    {landmark.phone}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 tracking-tight group-hover:text-slate-800 transition-colors">
                  {landmark.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-light">
                  {landmark.description}
                </p>
              </div>
              
              <div className="flex items-center justify-end pt-5">
                <button 
                  id={`landmark-nav-${idx}`}
                  onClick={() => onNavigate(landmark.tab)}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-900 hover:text-slate-950 font-bold uppercase tracking-widest cursor-pointer group/btn"
                >
                  Manage Services 
                  <ChevronRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform text-slate-900" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Geography Callout */}
      <div className="bg-slate-100 p-6 border border-slate-200 flex flex-col lg:flex-row gap-6 items-center">
        <div className="w-12 h-12 bg-white text-slate-900 flex items-center justify-center flex-shrink-0 border border-slate-200">
          <Map className="w-6 h-6" />
        </div>
        <div className="space-y-1 text-center lg:text-left flex-grow">
          <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Embobut & Lelan Ward Intersection</h4>
          <p className="text-xs text-slate-600 leading-relaxed max-w-2xl font-light">
            Kimnai serves as the vital high-altitude link between Elgeyo Marakwet and Trans Nzoia County borders. Commuters rely on the Kimnai-Kapsabet road for dispatching massive harvests of high-quality red-shell Irish potatoes to regional markets across Western Kenya.
          </p>
        </div>
        <div className="text-slate-400 text-xs font-mono select-none hidden lg:block uppercase font-medium tracking-wider">EM / TF Border</div>
      </div>
    </div>
  );
}
