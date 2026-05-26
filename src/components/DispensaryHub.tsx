import React, { useState, useEffect } from 'react';
import { 
  HeartPulse, 
  Calendar, 
  Clock, 
  User, 
  ShieldAlert, 
  CheckCircle, 
  Phone, 
  Activity, 
  Info, 
  Sparkles, 
  BookOpen, 
  ChevronRight,
  AlertTriangle,
  History,
  X
} from 'lucide-react';
import { ClinicBooking, HealthSymptomAdvice } from '../types';

const SYMPTOM_ADVISORIES: HealthSymptomAdvice[] = [
  {
    symptom: 'high_fever',
    symptomName: 'High Fever & Chills',
    recommendation: 'In Elgeyo Marakwet, high fevers in children under 5 should be prioritized to test for Malaria or Pneumonia. Please visit the outpatient diagnostic room immediately for free blood smear testing. Keep hydrated.',
    urgency: 'high',
    department: 'Outpatient Triage'
  },
  {
    symptom: 'stomach_pains',
    symptomName: 'Severe Stomach Pain / Diarrhea',
    recommendation: 'Ensure all home drinking spring water is thoroughly boiled. Register for a typhoid assessment and stool culture. Seek oral rehydration salts (ORS) immediately at our pharmacy counter.',
    urgency: 'moderate',
    department: 'General Consulting'
  },
  {
    symptom: 'pregnancy_check',
    symptomName: 'Maternal Prenatal / Ante-Natal Care',
    recommendation: 'Welcome to our specialized ANC department. Beatrice Toroitich (Midwife) conducts examinations. Routine tetanus toxoid (TT) injections, iron/folate supplementation, and fetal growth monitoring occur.',
    urgency: 'low',
    department: 'Maternal Child Health (MCH)'
  },
  {
    symptom: 'chest_cough',
    symptomName: 'Persistent Chest Cough (> 2 weeks)',
    recommendation: 'A productive cough enduring more than two weeks requires a Tuberculosis (GeneXpert) sputum check. Fully sponsored diagnostics are available. Please wear a protective clinical mask in waiting areas.',
    urgency: 'high',
    department: 'Chest Clinical Unit'
  }
] as HealthSymptomAdvice[];

const INITIAL_BOOKINGS: ClinicBooking[] = [
  {
    id: 'cb-1',
    patientName: 'Kiplagat Chemweno',
    age: 42,
    reason: 'General Consultation - Chronic Back Pain from Potato Harvests',
    date: '2026-05-28',
    timeSlot: '10:00 AM - 10:30 AM',
    contact: '+254 712 111222',
    status: 'confirmed'
  },
  {
    id: 'cb-2',
    patientName: 'Deborah Jeruto (ANC)',
    age: 26,
    reason: 'Maternal Prenatal - Third Trimester routine assessment',
    date: '2026-05-29',
    timeSlot: '09:00 AM - 09:30 AM',
    contact: '+254 723 333444',
    status: 'confirmed'
  }
];

export default function DispensaryHub() {
  const [bookings, setBookings] = useState<ClinicBooking[]>([]);
  const [selectedSymptom, setSelectedSymptom] = useState<string>('');
  const [activeAdvice, setActiveAdvice] = useState<any>(null);
  const [successMessage, setSuccessMessage] = useState('');
  
  // Booking Form fields
  const [pName, setPName] = useState('');
  const [age, setAge] = useState('');
  const [reason, setReason] = useState('General Outpatient consultation');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('09:00 AM - 09:30 AM');
  const [contact, setContact] = useState('');

  useEffect(() => {
    const cached = localStorage.getItem('kimnai_bookings');
    if (cached) {
      try {
        setBookings(JSON.parse(cached));
      } catch (e) {
        setBookings(INITIAL_BOOKINGS);
      }
    } else {
      setBookings(INITIAL_BOOKINGS);
      localStorage.setItem('kimnai_bookings', JSON.stringify(INITIAL_BOOKINGS));
    }
  }, []);

  const handleSymptomSelect = (symptomId: string) => {
    setSelectedSymptom(symptomId);
    if (!symptomId) {
      setActiveAdvice(null);
      return;
    }
    const found = SYMPTOM_ADVISORIES.find(s => s.symptom === symptomId);
    if (found) {
      setActiveAdvice(found);
      // Automatically prefill appointment reason to save time for patient
      setReason(`Specialist Consultation: ${found.symptomName}`);
    }
  };

  const handleCreateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pName || !age || !date || !contact) return;

    const newBooking: ClinicBooking = {
      id: `cb-${Date.now()}`,
      patientName: pName,
      age: parseInt(age) || 0,
      reason,
      date,
      timeSlot,
      contact,
      status: 'confirmed' // Auto confirms
    };

    const updated = [...bookings, newBooking];
    setBookings(updated);
    localStorage.setItem('kimnai_bookings', JSON.stringify(updated));

    // Clear form
    setPName('');
    setAge('');
    setReason('General Outpatient consultation');
    setContact('');
    setSelectedSymptom('');
    setActiveAdvice(null);

    setSuccessMessage(`Booking confirmed! Ref Code: KMCD-${newBooking.id.slice(-4).toUpperCase()}. Welcome to Kimnai Dispensary!`);
    setTimeout(() => {
      setSuccessMessage('');
    }, 5000);
  };

  const deleteBooking = (id: string) => {
    const updated = bookings.filter(b => b.id !== id);
    setBookings(updated);
    localStorage.setItem('kimnai_bookings', JSON.stringify(updated));
  };

  const openHours = [
    { day: 'Mon - Fri', hours: '8:00 AM - 5:00 PM', desc: 'Full laboratory & consultation' },
    { day: 'Saturdays', hours: '9:00 AM - 1:00 PM', desc: 'Emergency response & family health' },
    { day: 'Sundays', hours: 'Closed', desc: 'Referral & triage helpline only' }
  ];

  return (
    <div className="space-y-10 animate-fade-in">
      {/* Header banner */}
      <div className="bg-slate-900 text-white p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border border-slate-950">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 bg-slate-950 px-2.5 py-1 border border-slate-800 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            <Activity className="w-3.5 h-3.5 text-slate-400" />
            KE-MOH Level 2 Primary Dispensary
          </div>
          <h2 className="text-2xl md:text-3xl font-sans font-light tracking-tight">
            Kimnai <span className="font-bold">Community Dispensary</span>
          </h2>
          <p className="text-xs md:text-sm text-slate-400 font-light max-w-xl leading-relaxed">
            Promoting healthy families across the high Marakwet hills. We provide comprehensive maternal child welfare (MCH), immunisations, malaria diagnostics, and community health advocacy.
          </p>
        </div>

        <div className="bg-slate-950 p-5 border border-slate-800 text-xs space-y-1 w-full md:w-auto">
          <div className="font-bold text-[10px] text-white uppercase tracking-widest flex items-center gap-2">
            <HeartPulse className="w-4 h-4 text-slate-400" />
            Emergency Care Line
          </div>
          <p className="font-mono text-white select-all font-bold text-sm">+254 756 123000</p>
          <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Clinical Officer K. Kiprop</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left column: Advisory Checker & Clinic schedule */}
        <div className="lg:col-span-7 space-y-8">
          {/* Diagnostic symptom helper */}
          <div className="bg-white rounded-2xl border border-stone-200/80 p-6 shadow-sm space-y-5">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-stone-800 flex items-center gap-1.5">
                <BookOpen className="w-4.5 h-4.5 text-emerald-700" />
                Community Symptom & Triage Guide
              </h3>
              <p className="text-xs text-stone-500">
                Are you or a family member feeling unwell? Select an indicator to view nursing advice and recommended clinic bookings.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {SYMPTOM_ADVISORIES.map((ad, idx) => (
                <button
                  key={idx}
                  id={`symptom-btn-${ad.symptom}`}
                  onClick={() => handleSymptomSelect(ad.symptom === selectedSymptom ? '' : ad.symptom)}
                  className={`p-3 rounded-xl border text-left text-xs font-semibold flex flex-col justify-between transition-all cursor-pointer ${
                    selectedSymptom === ad.symptom
                    ? 'border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600'
                    : 'border-stone-200 hover:bg-stone-50 bg-white'
                  }`}
                >
                  <span>{ad.symptomName}</span>
                  <span className={`text-[9px] mt-2 font-bold px-1.5 py-0.5 rounded-full uppercase self-end ${
                    ad.urgency === 'high' 
                    ? 'bg-rose-100 text-rose-800 shadow-sm' 
                    : ad.urgency === 'moderate' 
                    ? 'bg-amber-100 text-amber-800' 
                    : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {ad.urgency}
                  </span>
                </button>
              ))}
            </div>

            {activeAdvice && (
              <div className={`p-4 rounded-xl border text-xs leading-relaxed space-y-3 animate-fade-in ${
                activeAdvice.urgency === 'high'
                ? 'bg-rose-50 border-rose-200 text-stone-800'
                : 'bg-emerald-50 border-emerald-100 text-stone-800'
              }`}>
                <div className="flex items-center gap-2 font-bold text-stone-900 border-b border-stone-100 pb-1.5 uppercase tracking-wide text-[10px]">
                  <AlertTriangle className={`w-4 h-4 ${activeAdvice.urgency === 'high' ? 'text-rose-600' : 'text-emerald-700'}`} />
                  Triage Assignment: {activeAdvice.department}
                </div>
                <div>
                  <p className="font-medium text-stone-700">{activeAdvice.recommendation}</p>
                  <p className="text-[11px] text-stone-500 mt-2 italic font-light">
                    *The clinical consultation form below has been automatically calibrated to reserve your slot in this department.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Timetable / Staff directories */}
          <div className="bg-white rounded-2xl border border-stone-200/80 p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-stone-800 flex items-center gap-1.5">
              <Clock className="w-4.5 h-4.5 text-emerald-700" />
              Official Outpatients Timetable
            </h3>
            
            <div className="divide-y divide-stone-100">
              {openHours.map((oh, idx) => (
                <div key={idx} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                  <div>
                    <span className="font-bold text-stone-800">{oh.day}</span>
                    <p className="text-[11px] text-stone-500 font-light">{oh.desc}</p>
                  </div>
                  <span className="font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg font-mono">
                    {oh.hours}
                  </span>
                </div>
              ))}
            </div>

            {/* Staff directory */}
            <div className="bg-stone-50 p-4 rounded-xl border border-stone-100 space-y-2 mt-4">
              <h4 className="text-xs font-bold text-stone-700 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                Staff On-Duty This Shift
              </h4>
              <ul className="text-xs text-stone-600 space-y-1 list-disc pl-4 font-light">
                <li><strong className="font-semibold">Dr. Noah Kiprotich</strong> – Senior Clinical Officer</li>
                <li><strong className="font-semibold">Sister Beatrice Toroitich</strong> – Maternal Nursing Specialist</li>
                <li><strong className="font-semibold">Daniel Sano</strong> – Pharmaceutical Chemist</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right column: Interactive Clinical booking form */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-stone-200/80 p-6 shadow-sm space-y-5">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-stone-800 flex items-center gap-1.5">
                <Calendar className="w-4.5 h-4.5 text-emerald-700" />
                Claim Consultation Slot
              </h3>
              <p className="text-xs text-stone-500">
                Book a consultation block. Booking is local, immediate, and free. Show up 10 mins early.
              </p>
            </div>

            {successMessage && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-xl flex items-start gap-2.5 text-xs font-semibold animate-fade-in mb-4">
                <CheckCircle className="w-4.5 h-4.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>{successMessage}</span>
              </div>
            )}

            <form onSubmit={handleCreateBooking} className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-stone-700">Patient Full Name <span className="text-rose-500">*</span></label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-stone-400">
                    <User className="w-4 h-4" />
                  </span>
                  <input 
                    id="booking-patient-name"
                    type="text" 
                    value={pName} 
                    onChange={(e) => setPName(e.target.value)}
                    placeholder="e.g., Linus Kipkemboi" 
                    className="w-full pl-9 pr-4 py-2 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 placeholder-stone-400"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-stone-700">Patient Age <span className="text-rose-500">*</span></label>
                  <input 
                    id="booking-patient-age"
                    type="number" 
                    value={age} 
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="e.g., 34" 
                    className="w-full px-4 py-2 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 placeholder-stone-400"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-stone-700">Contact Line <span className="text-rose-500">*</span></label>
                  <input 
                    id="booking-patient-phone"
                    type="text" 
                    value={contact} 
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="e.g., +254 7XXXXXXXX" 
                    className="w-full px-4 py-2 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 placeholder-stone-400"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-stone-700">Date <span className="text-rose-500">*</span></label>
                  <input 
                    id="booking-date"
                    type="date" 
                    value={date} 
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 text-xs focus:bg-white focus:outline-none"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-stone-700">Time Block <span className="text-rose-500">*</span></label>
                  <select 
                    id="booking-time-select"
                    value={timeSlot} 
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 text-xs focus:bg-white focus:outline-none"
                  >
                    <option value="08:30 AM - 09:00 AM">08:30 AM - 09:00 AM</option>
                    <option value="09:00 AM - 09:30 AM">09:00 AM - 09:30 AM</option>
                    <option value="10:00 AM - 10:30 AM">10:00 AM - 10:30 AM</option>
                    <option value="11:30 AM - 12:00 PM">11:30 AM - 12:00 PM</option>
                    <option value="02:30 PM - 03:00 PM">02:30 PM - 03:00 PM</option>
                    <option value="04:00 PM - 04:30 PM">04:00 PM - 04:30 PM</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-stone-700">Symptom / Consultation Reason</label>
                <input 
                  id="booking-reason"
                  type="text" 
                  value={reason} 
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 text-xs focus:bg-white focus:outline-none"
                />
              </div>

              <button 
                id="btn-clinic-submit"
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold active:scale-[0.98] transition-all cursor-pointer shadow-sm pt-3"
              >
                Confirm Medical Booking
              </button>
            </form>
          </div>

          {/* Queued consultations lists */}
          <div className="bg-white rounded-2xl border border-stone-200/80 p-5 shadow-sm space-y-4">
            <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wider flex items-center gap-1">
              <History className="w-4 h-4 text-stone-500" />
              Your Active Consultation History
            </h4>
            
            {bookings.length > 0 ? (
              <div className="space-y-3">
                {bookings.map((cb) => (
                  <div key={cb.id} className="p-3.5 rounded-xl border border-stone-100 bg-stone-50/50 hover:bg-stone-50 transition-colors flex justify-between items-start gap-4">
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-stone-800 text-xs truncate">{cb.patientName}</span>
                        <span className="text-[10px] text-stone-500 font-medium">Age {cb.age}</span>
                      </div>
                      <p className="text-[10px] text-stone-600 font-light truncate">{cb.reason}</p>
                      <div className="flex items-center gap-1.5 font-mono text-[9px] text-emerald-700 font-semibold">
                        <Calendar className="w-3.5 h-3.5 text-stone-400" />
                        {cb.date} • {cb.timeSlot}
                      </div>
                    </div>
                    
                    <button
                      id={`delete-booking-${cb.id}`}
                      onClick={() => deleteBooking(cb.id)}
                      className="text-stone-400 hover:text-stone-600 p-1 rounded-sm focus:outline-none"
                    >
                      <X className="w-4.5 h-4.5" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[11px] text-stone-400 text-center py-4 italic">No clinic queues registered under this device.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
