/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Building, 
  MapPin, 
  Users, 
  HeartPulse, 
  Wheat, 
  Trophy, 
  Menu, 
  X,
  Map,
  ChevronRight,
  Phone
} from 'lucide-react';
import AboutHome from './components/AboutHome';
import NoticeBoard from './components/NoticeBoard';
import DispensaryHub from './components/DispensaryHub';
import AgricultureHub from './components/AgricultureHub';
import SportsHub from './components/SportsHub';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const navigationItems = [
    { id: 'home', label: 'Home Gateway', icon: Building, color: 'text-stone-700' },
    { id: 'bulletin', label: 'Notice Board', icon: Users, color: 'text-indigo-600' },
    { id: 'health', label: 'Dispensary Clinic', icon: HeartPulse, color: 'text-rose-600' },
    { id: 'farming', label: 'Cooperative Farming', icon: Wheat, color: 'text-amber-600' },
    { id: 'sports', label: 'Athletics Training', icon: Trophy, color: 'text-blue-600' }
  ];

  const handleNavigate = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans antialiased">
      
      {/* Top Welcome Ribbon / Auxiliary bar */}
      <div className="bg-slate-950 text-slate-200 text-[11px] font-medium py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1.5 sm:gap-4 font-mono uppercase tracking-wider">
          <div className="flex items-center gap-1.5 text-slate-400">
            <span className="w-1.5 h-1.5 bg-slate-200"></span>
            Kimnai Highlands Sacco Network active
          </div>
          <div className="flex items-center gap-4 text-[10px] text-slate-400">
            <span>altitude: 2,750m asL</span>
            <span className="hidden md:inline">|</span>
            <span className="hidden md:inline">Lelan Ward, Elgeyo Marakwet</span>
          </div>
        </div>
      </div>

      {/* Main Header / Navigation */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Branding Logo */}
            <div 
              onClick={() => handleNavigate('home')}
              className="flex items-center gap-2.5 cursor-pointer selection:bg-transparent"
            >
              <div className="w-8 h-8 bg-slate-900 text-white flex items-center justify-center font-bold text-xs uppercase tracking-wider">
                K/C
              </div>
              <div>
                <span className="text-base font-bold text-slate-900 tracking-tighter uppercase block">Kimnai Centre</span>
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-[0.2em] block -mt-1">Community Hub</span>
              </div>
            </div>

            {/* Desktop Nav Items */}
            <nav className="hidden lg:flex items-center gap-2">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`nav-tab-${item.id}`}
                    onClick={() => handleNavigate(item.id)}
                    className={`px-4 py-2 border text-[11px] font-bold uppercase tracking-widest flex items-center gap-1.5 transition-all cursor-pointer ${
                      isActive 
                      ? 'bg-slate-900 text-white border-slate-900 shadow-none'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 border-transparent font-semibold'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Mobile Menu Actions Button */}
            <div className="flex items-center lg:hidden">
              <button
                id="btn-mobile-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-slate-600 hover:text-slate-950 focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-slate-200 bg-white/95 backdrop-blur-md absolute top-full left-0 right-0 py-4 px-6 space-y-1 shadow-md animate-fade-in">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`mobile-nav-tab-${item.id}`}
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full px-4 py-3 text-xs uppercase tracking-wider font-bold flex items-center gap-3 transition-colors ${
                    isActive
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {activeTab === 'home' && <AboutHome onNavigate={handleNavigate} />}
        {activeTab === 'bulletin' && <NoticeBoard />}
        {activeTab === 'health' && <DispensaryHub />}
        {activeTab === 'farming' && <AgricultureHub />}
        {activeTab === 'sports' && <SportsHub />}
      </main>

      {/* Corporate Solid Footer */}
      <footer className="bg-stone-900 text-stone-400 border-t border-stone-800 text-xs py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <h4 className="text-white font-serif font-bold text-sm tracking-wide">Kimnai Community Secretariat</h4>
              <p className="text-stone-400 font-light leading-relaxed text-[11px] max-w-xs">
                A localized digital catalog curated to empower smallholders, monitor health diagnostic bookings, support high altitude athletics, and sustain county solidarity.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-white font-serif font-bold text-sm tracking-wide">Emergency Hotlines</h4>
              <ul className="space-y-2 text-[11px] font-mono">
                <li className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-rose-500" />
                  Dispensary Emergency: +254 756 123000
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-500"></span>
                  Lelan Ward Chief Office: +254 712 345678
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-white font-serif font-bold text-sm tracking-wide">Local Alliances</h4>
              <p className="text-stone-400 font-light leading-relaxed text-[11px] max-w-xs">
                Sustained in coordination with the Cherangany Agricultural Research Center, Kenya Ministry of Health (Elgeyo Marakwet Office), and the Local Dairy Sacco Consortium.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-stone-500 font-mono">
            <span>© 2026 Kimnai Community Development. Fully localized.</span>
            <span className="flex items-center gap-1">
              <Map className="w-3.5 h-3.5" />
              Latitude 1°08\'N • Longitude 35°29\'E
            </span>
          </div>

        </div>
      </footer>

    </div>
  );
}
