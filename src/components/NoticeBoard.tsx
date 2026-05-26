import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  MapPin, 
  Calendar, 
  Phone, 
  MessageSquare, 
  User, 
  AlertCircle,
  CheckCircle,
  Tag
} from 'lucide-react';
import { Announcement } from '../types';

const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Subsidized DAP & CAN Fertilizer Distribution',
    category: 'farming',
    date: '2026-05-25',
    author: 'Agronomist Philip Kiprop',
    content: 'Eligible local smallholders can now collect subsidized DAP fertilizers (max 3 bags per farmer) at the Kimnai Depot starting Wednesday morning. Carry your Cooperative membership ID Card and M-Pesa receipt.',
    phone: '+254 711 987654',
    isImportant: true
  },
  {
    id: 'ann-2',
    title: 'Polio Vaccination & Vitamin A Outreach',
    category: 'health',
    date: '2026-05-24',
    author: 'Community Nurse Mercy Bett',
    content: 'Kimnai Community Dispensary will host a free immunisation outreach for babies under 5 years old. The mobile clinic and staff will be stationed next to the Market square on Thursday from 8:00 AM to 4:00 PM.',
    phone: '+254 722 123456',
    isImportant: true
  },
  {
    id: 'ann-3',
    title: 'High-Altitude Athletics Sports Day Support',
    category: 'education',
    date: '2026-05-22',
    author: 'Principal K. J. Bett (Kimnai Secondary)',
    content: 'All parents and community sports leaders are invited to Kimnai Secondary Sports grounds this Friday for the Inter-Schools Athletics qualifiers. We are scouting young talents for the upcoming national training camps.',
    phone: '+254 733 345678'
  },
  {
    id: 'ann-4',
    title: 'Weekly Chief\'s Public Baraza Meeting',
    category: 'general',
    date: '2026-05-26',
    author: 'Chief Wilson Kipkosgei',
    content: 'All residents of Kimnai town and neighboring sub-locations are called to attend the security booster baraza meeting at the Chief\'s office boundary this Friday at 10:00 AM. Key topic: Road maintenance & boundary disputes.',
    phone: '+254 712 345678'
  },
  {
    id: 'ann-5',
    title: 'Potato Seed Tubers (Shangi Variety) for Sale',
    category: 'market',
    date: '2026-05-23',
    author: 'Farmer Kiprono Chelimo',
    content: 'High-generation certified clean Shangi seed potato tubers ready for pickup. Matured in thin soil, disease resistant. Minimum order 1 bag (50kg) at KES 2,200. Located 200m from Kimnai Road crossroads.',
    phone: '+254 725 555666'
  }
];

export default function NoticeBoard() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isAddingMode, setIsAddingMode] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Form Fields
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Announcement['category']>('general');
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');
  const [phone, setPhone] = useState('');
  const [isImportant, setIsImportant] = useState(false);

  useEffect(() => {
    const cached = localStorage.getItem('kimnai_announcements');
    if (cached) {
      try {
        setAnnouncements(JSON.parse(cached));
      } catch (e) {
        setAnnouncements(INITIAL_ANNOUNCEMENTS);
      }
    } else {
      setAnnouncements(INITIAL_ANNOUNCEMENTS);
      localStorage.setItem('kimnai_announcements', JSON.stringify(INITIAL_ANNOUNCEMENTS));
    }
  }, []);

  const handleCreateNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !author || !content) return;

    const newAnnouncement: Announcement = {
      id: `ann-${Date.now()}`,
      title,
      category,
      date: new Date().toISOString().split('T')[0],
      author,
      content,
      phone: phone || undefined,
      isImportant
    };

    const updated = [newAnnouncement, ...announcements];
    setAnnouncements(updated);
    localStorage.setItem('kimnai_announcements', JSON.stringify(updated));

    // Clear form
    setTitle('');
    setCategory('general');
    setAuthor('');
    setContent('');
    setPhone('');
    setIsImportant(false);
    
    setIsAddingMode(false);
    setSuccessMessage('Your community announcement was posted successfully!');
    setTimeout(() => {
      setSuccessMessage('');
    }, 4000);
  };

  const filteredNotices = announcements.filter(ann => {
    const matchesSearch = 
      ann.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      ann.content.toLowerCase().includes(searchTerm.toLowerCase()) || 
      ann.author.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCat = selectedCategory === 'all' || ann.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const getCategoryTheme = (cat: Announcement['category']) => {
    switch (cat) {
      case 'farming': 
        return { bg: 'bg-emerald-50 text-emerald-800 border-emerald-100', dot: 'bg-emerald-500' };
      case 'health': 
        return { bg: 'bg-rose-50 text-rose-800 border-rose-100', dot: 'bg-rose-500' };
      case 'education': 
        return { bg: 'bg-blue-50 text-blue-800 border-blue-100', dot: 'bg-blue-500' };
      case 'market': 
        return { bg: 'bg-amber-50 text-amber-800 border-amber-100', dot: 'bg-amber-500' };
      default: 
        return { bg: 'bg-stone-50 text-stone-700 border-stone-200', dot: 'bg-stone-500' };
    }
  };

  return (
    <div className="space-y-8">
      {/* Notice Board Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-100 pb-4">
        <div>
          <h2 className="text-2xl font-serif font-bold text-stone-800 tracking-tight">Kimnai Community Notice Board</h2>
          <p className="text-xs text-stone-500 mt-1">
            Official alerts, bulletins, barazas, and grassroots smallholder advertisements in Kimnai.
          </p>
        </div>
        
        <button 
          id="btn-add-notice"
          onClick={() => setIsAddingMode(!isAddingMode)}
          className="inline-flex items-center gap-2 px-4.5 py-2.5 bg-emerald-700 hover:bg-emerald-600 active:scale-[0.98] text-white rounded-xl text-xs font-semibold shadow-sm transition-all cursor-pointer self-start sm:self-center"
        >
          {isAddingMode ? 'View Notice Board' : 'Post Community Notice'}
          <Plus className={`w-4 h-4 transform transition-transform ${isAddingMode ? 'rotate-45' : ''}`} />
        </button>
      </div>

      {successMessage && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3.5 rounded-xl flex items-center gap-3 animate-fade-in text-xs font-medium">
          <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          {successMessage}
        </div>
      )}

      {isAddingMode ? (
        /* Form Card */
        <div className="bg-white rounded-2xl border border-stone-200/80 p-6 md:p-8 shadow-sm space-y-6 max-w-2xl mx-auto">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-stone-800 tracking-tight">Post onto the Public Bulletin</h3>
            <p className="text-xs text-stone-500">
              Please enter accurate parameters. Content is shared publically with Kimnai sub-locations.
            </p>
          </div>

          <form onSubmit={handleCreateNotice} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-stone-700">Notice Title <span className="text-rose-500">*</span></label>
                <input 
                  id="notice-title-input"
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Subsidized Irish Potato Seeds Available" 
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 placeholder-stone-400"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-stone-700">Category <span className="text-rose-500">*</span></label>
                <select 
                  id="notice-category-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Announcement['category'])}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                >
                  <option value="general">📢 General / Alert</option>
                  <option value="farming">🌾 Agriculture & Farming</option>
                  <option value="health">🏥 Dispensary & Health</option>
                  <option value="education">🏫 School & Youth</option>
                  <option value="market">🛒 Trade & Potatoes Price</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-stone-700">Publisher Name <span className="text-rose-500">*</span></label>
                <input 
                  id="notice-author-input"
                  type="text" 
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g., Elder Benjamin Toroitich" 
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 placeholder-stone-400"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-stone-700">Contact Phone (Optional)</label>
                <input 
                  id="notice-phone-input"
                  type="text" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g., +254 7XX XXX XXX" 
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 placeholder-stone-400"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-stone-700">Announcement Details <span className="text-rose-500">*</span></label>
              <textarea 
                id="notice-content-input"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write clear steps. For example: what event, location, required assets, and targeted groups..." 
                rows={4}
                className="w-full px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 placeholder-stone-400 resize-none"
                required
              ></textarea>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <input 
                id="notice-important-check"
                type="checkbox" 
                checked={isImportant}
                onChange={(e) => setIsImportant(e.target.checked)}
                className="h-4.5 w-4.5 rounded border-stone-300 text-emerald-600 focus:ring-emerald-500 focus:ring-offset-0"
              />
              <label htmlFor="notice-important-check" className="text-xs font-medium text-stone-700 select-none">
                Mark as high-priority alert (Places amber warning symbol)
              </label>
            </div>

            <div className="flex gap-3 justify-end pt-4 border-t border-stone-100">
              <button 
                id="btn-notice-cancel"
                type="button"
                onClick={() => setIsAddingMode(false)}
                className="px-5 py-2.5 rounded-xl border border-stone-200 text-stone-600 text-xs font-medium bg-stone-50/50 hover:bg-stone-50 active:scale-[0.98] transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button 
                id="btn-notice-submit"
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-medium active:scale-[0.98] transition-all cursor-pointer"
              >
                Publish Announcement
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* Filters + Notices Grid */
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:max-w-xs">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-stone-400">
                <Search className="w-4 h-4" />
              </span>
              <input 
                id="notice-search-input"
                type="text"
                placeholder="Search bulletins..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-stone-200 bg-white text-stone-800 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 placeholder-stone-400 shadow-sm"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
              {[
                { id: 'all', label: 'All Notices' },
                { id: 'farming', label: '🌾 Agriculture' },
                { id: 'health', label: '🏥 Medical' },
                { id: 'education', label: '🏫 School' },
                { id: 'market', label: '🛒 Trade' },
                { id: 'general', label: '📢 General' }
              ].map(cat => (
                <button
                  key={cat.id}
                  id={`filter-notice-${cat.id}`}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap active:scale-[0.98] transition-all cursor-pointer ${
                    selectedCategory === cat.id 
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                    : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Notices Grid */}
          {filteredNotices.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredNotices.map((ann, idx) => {
                const theme = getCategoryTheme(ann.category);
                return (
                  <div 
                    key={ann.id} 
                    className={`bg-white rounded-2xl border p-5 md:p-6 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.01)] hover:shadow-md flex flex-col justify-between ${
                      ann.isImportant 
                      ? 'border-amber-200 ring-2 ring-amber-500/5' 
                      : 'border-stone-100 hover:border-emerald-200'
                    }`}
                  >
                    <div className="space-y-4">
                      {/* Header with tags */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${theme.bg}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${theme.dot}`} />
                            {ann.category.toUpperCase()}
                          </span>
                          
                          {ann.isImportant && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-100 px-2.5 py-0.5 rounded-full uppercase">
                              <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                              Urgent Alert
                            </span>
                          )}
                        </div>

                        <span className="text-[11px] text-stone-400 flex items-center gap-1 font-mono">
                          <Calendar className="w-3.5 h-3.5" />
                          {ann.date}
                        </span>
                      </div>

                      {/* Main Message Content */}
                      <div className="space-y-1.5">
                        <h4 className="text-base font-bold text-stone-800 tracking-tight leading-snug">
                          {ann.title}
                        </h4>
                        <p className="text-xs text-stone-600 leading-relaxed font-light">
                          {ann.content}
                        </p>
                      </div>
                    </div>

                    {/* Metadata Footer */}
                    <div className="border-t border-stone-50 pt-4 mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-stone-500 text-xs">
                      {/* Publisher */}
                      <div className="flex items-center gap-1.5 min-w-0">
                        <div className="w-6 h-6 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 flex-shrink-0">
                          <User className="w-3.5 h-3.5" />
                        </div>
                        <span className="font-semibold text-stone-700 truncate">{ann.author}</span>
                      </div>

                      {/* Connect Phone */}
                      {ann.phone && (
                        <a 
                          id={`contact-author-${ann.id}`}
                          href={`tel:${ann.phone}`}
                          className="inline-flex items-center gap-1 text-[11px] font-mono font-medium text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-2 py-0.5 rounded-lg transition-colors cursor-pointer self-start sm:self-center"
                        >
                          <Phone className="w-3 h-3" />
                          {ann.phone}
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-stone-50 rounded-2xl border border-dashed border-stone-200 py-16 text-center space-y-3">
              <Search className="w-8 h-8 text-stone-300 mx-auto" />
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-stone-700">No notices matched your query</h4>
                <p className="text-xs text-stone-500 max-w-xs mx-auto">
                  Try adjusting filters or checking the spelling of search terms.
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
