
export type Language = 'Anglais' | 'Mandarin';
export type TrainingType = 'Individuelle' | 'Groupe';
export type Level = 'Débutant' | 'Intermédiaire' | 'Avancé';
export type Motive = 'Communication' | 'Business' | 'Voyage' | 'Autres';
export type PaymentMode = 'Airtel Money' | 'Orange Money' | 'Mobile Money' | 'M-Pesa';

export interface Registration {
  id: string;
  lastName: string;
  postName: string;
  firstName: string;
  phone: string;
  email: string;
  address: string;
  language: Language;
  trainingType: TrainingType;
  level: Level;
  motive: Motive;
  otherMotive?: string;
  paymentMode: PaymentMode;
  selectedDays?: string[];
  availabilityHours?: string;
  timestamp: string;
  price: number;
}

export type ViewState = 'landing' | 'register' | 'success' | 'admin';
