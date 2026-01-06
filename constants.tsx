import React from 'react';

export const ACADEMY_NAME = "formafly center";
export const CURRENT_YEAR = "2026";

export const PAYMENT_NUMBERS = {
  'Airtel Money': '+243 980 611 289',
  'Orange Money': '+243 844 503 977',
  'Mobile Money': '+243 818 589 222',
  'M-Pesa': '+243 820 000 000'
};

export const TRAINING_PRICES = {
  'Individuelle': 100,
  'Groupe': 50
};

export const CONTACT_EMAIL = "tshienda.cherubin23@gmail.com";

export const SUPABASE_URL = "https://aowlrexcpxlzymkkesbo.supabase.co";
export const SUPABASE_ANON_KEY = "sb_publishable_43VCSlO5vHbcjXJqMoFGHg_3bL7BhtX";

// EmailJS Configuration
export const EMAILJS_SERVICE_ID = 'service_feo1dc8';
export const EMAILJS_TEMPLATE_ID = 'template_vr1aj8w';
export const EMAILJS_PUBLIC_KEY = 'T0cy4Rs4X7k816pze';

export const DAYS_OF_WEEK = [
  'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'
];

// Configuration supplémentaire pour l'authentification
export const SUPABASE_CONFIG = {
  url: SUPABASE_URL,
  anonKey: SUPABASE_ANON_KEY,
  options: {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true
    }
  }
};