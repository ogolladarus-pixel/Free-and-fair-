export interface Announcement {
  id: string;
  title: string;
  category: 'general' | 'health' | 'farming' | 'education' | 'market';
  date: string;
  author: string;
  content: string;
  phone?: string;
  isImportant?: boolean;
}

export interface ClinicBooking {
  id: string;
  patientName: string;
  age: number;
  reason: string;
  date: string;
  timeSlot: string;
  contact: string;
  status: 'pending' | 'confirmed';
}

export interface MilkDelivery {
  id: string;
  farmerId: string;
  farmerName: string;
  date: string;
  amountKg: number;
  timeOfDay: 'morning' | 'evening';
  fatContentPercentage: number;
}

export interface AthleteLog {
  id: string;
  runnerName: string;
  category: 'elite' | 'intermediate' | 'junior';
  distanceKm: number;
  elevationGainM: number;
  durationMinutes: number;
  avgPace: string;
  date: string;
}

export interface HealthSymptomAdvice {
  symptom: string;
  symptomName: string;
  recommendation: string;
  urgency: 'low' | 'moderate' | 'high';
  department: string;
}

export interface MarketPrice {
  id: string;
  item: string;
  unit: string;
  currentPriceKes: number;
  percentageChange: number;
  trend: 'up' | 'down' | 'stable';
}
