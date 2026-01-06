import React, { useState } from 'react';
import { Registration, Language, TrainingType, Level, Motive, PaymentMode } from '../types';
import { TRAINING_PRICES, DAYS_OF_WEEK, ACADEMY_NAME, EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY } from '../constants';
import emailjs from '@emailjs/browser';

interface Props {
  onComplete?: (data: Registration) => void;
}

export const RegistrationForm: React.FC<Props> = ({ onComplete }) => {
  const [formData, setFormData] = useState<Partial<Registration>>({
    language: 'Anglais',
    trainingType: 'Groupe',
    level: 'Débutant',
    motive: 'Communication',
    paymentMode: 'Airtel Money',
    selectedDays: []
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDayToggle = (day: string) => {
    const current = formData.selectedDays || [];
    if (current.includes(day)) {
      setFormData(prev => ({ ...prev, selectedDays: current.filter(d => d !== day) }));
    } else if (current.length < 3) {
      setFormData(prev => ({ ...prev, selectedDays: [...current, day] }));
    }
  };

  const sendEmail = async (registration: Registration): Promise<boolean> => {
    try {
      // Préparer le message formaté pour l'email
      const emailMessage = `
NOUVELLE INSCRIPTION - ${ACADEMY_NAME}
=========================================

📋 INFORMATIONS PERSONNELLES
-----------------------------------------
👤 ÉTUDIANT: ${registration.firstName} ${registration.lastName} ${registration.postName}
📱 TÉLÉPHONE: ${registration.phone}
📧 EMAIL: ${registration.email}
📍 ADRESSE: ${registration.address}

🎓 PROGRAMME D'ÉTUDES
-----------------------------------------
🌐 LANGUE: ${registration.language}
📚 FORMULE: ${registration.trainingType}
📊 NIVEAU: ${registration.level}
🎯 OBJECTIF: ${registration.motive}${registration.otherMotive ? `\n   ➤ Détails: ${registration.otherMotive}` : ''}

💰 INFORMATIONS DE PAIEMENT
-----------------------------------------
💳 MODE: ${registration.paymentMode}
💲 MONTANT: $${registration.price}

${registration.trainingType === 'Individuelle' ? `
⏰ DISPONIBILITÉS (COACHING)
-----------------------------------------
📅 JOURS SÉLECTIONNÉS: ${registration.selectedDays?.join(', ') || 'Non spécifié'}
🕒 HORAIRES: ${registration.availabilityHours || 'Non spécifié'}
` : ''}

📄 MÉTADONNÉES
-----------------------------------------
🆔 ID INSCRIPTION: ${registration.id}
📅 DATE: ${new Date(registration.timestamp).toLocaleDateString('fr-FR')}
⏰ HEURE: ${new Date(registration.timestamp).toLocaleTimeString('fr-FR')}

=========================================
Merci pour votre confiance !
${ACADEMY_NAME}
=========================================
      `.trim();

      const emailData = {
        to_name: 'Administration',
        from_name: `${registration.firstName} ${registration.lastName}`,
        from_email: registration.email,
        student_name: `${registration.firstName} ${registration.lastName} ${registration.postName}`,
        student_phone: registration.phone,
        student_email: registration.email,
        student_address: registration.address,
        language: registration.language,
        training_type: registration.trainingType,
        level: registration.level,
        motive: registration.motive,
        other_motive: registration.otherMotive || '',
        selected_days: registration.selectedDays?.join(', ') || 'Non applicable',
        availability_hours: registration.availabilityHours || 'Non spécifié',
        payment_mode: registration.paymentMode,
        price: `$${registration.price}`,
        registration_id: registration.id,
        registration_date: new Date(registration.timestamp).toLocaleDateString('fr-FR'),
        registration_time: new Date(registration.timestamp).toLocaleTimeString('fr-FR'),
        message: emailMessage,
        academy_name: ACADEMY_NAME
      };

      const result = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        emailData,
        EMAILJS_PUBLIC_KEY
      );

      console.log('Email envoyé avec succès:', result);
      return result.status === 200;
    } catch (error) {
      console.error('Erreur lors de l\'envoi de l\'email:', error);
      throw error;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation des champs requis
    if (!formData.lastName || !formData.firstName || !formData.phone || !formData.email || !formData.address) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const price = TRAINING_PRICES[formData.trainingType as TrainingType];
      const registration: Registration = {
        ...formData,
        id: 'REG-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        timestamp: new Date().toISOString(),
        price
      } as Registration;

      // Envoyer l'email
      const emailSent = await sendEmail(registration);
      
      if (emailSent) {
        setSubmitStatus('success');
        
        // Optionnel: Appeler la callback si fournie
        if (onComplete) {
          onComplete(registration);
        }
        
        // Réinitialiser le formulaire après 3 secondes
        setTimeout(() => {
          setFormData({
            language: 'Anglais',
            trainingType: 'Groupe',
            level: 'Débutant',
            motive: 'Communication',
            paymentMode: 'Airtel Money',
            selectedDays: []
          });
          setSubmitStatus('idle');
        }, 3000);
      } else {
        setSubmitStatus('error');
      }

    } catch (error) {
      console.error('Erreur lors de la soumission:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses = "w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all placeholder:text-slate-600";
  const labelClasses = "block text-sm font-medium text-slate-400 mb-2";

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="bg-slate-900/50 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-white/10">
        <div className="bg-indigo-600 p-10 text-white text-center">
          <h2 className="text-4xl font-extrabold mb-3 tracking-tight">Formulaire d'Inscription</h2>
          <p className="text-indigo-100 opacity-80 max-w-md mx-auto">Rejoignez la communauté {ACADEMY_NAME} et ouvrez vos horizons vers le monde.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-10 space-y-12">
          {/* Personnel Info */}
          <section>
            <h3 className="text-xl font-bold text-white mb-6 flex items-center">
              <span className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center mr-4 text-base border border-indigo-500/30">1</span>
              Identité de l'Étudiant
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className={labelClasses}>Nom de famille *</label>
                <input 
                  required 
                  type="text" 
                  name="lastName" 
                  value={formData.lastName || ''}
                  onChange={handleInputChange} 
                  className={inputClasses} 
                  placeholder="Ex: Mukendi" 
                />
              </div>
              <div>
                <label className={labelClasses}>Postnom</label>
                <input 
                  type="text" 
                  name="postName" 
                  value={formData.postName || ''}
                  onChange={handleInputChange} 
                  className={inputClasses} 
                  placeholder="Ex: Kalala" 
                />
              </div>
              <div>
                <label className={labelClasses}>Prénom *</label>
                <input 
                  required 
                  type="text" 
                  name="firstName" 
                  value={formData.firstName || ''}
                  onChange={handleInputChange} 
                  className={inputClasses} 
                  placeholder="Ex: Jean" 
                />
              </div>
              <div>
                <label className={labelClasses}>Téléphone *</label>
                <input 
                  required 
                  type="tel" 
                  name="phone" 
                  value={formData.phone || ''}
                  onChange={handleInputChange} 
                  className={inputClasses} 
                  placeholder="+243..." 
                />
              </div>
              <div>
                <label className={labelClasses}>Email *</label>
                <input 
                  required 
                  type="email" 
                  name="email" 
                  value={formData.email || ''}
                  onChange={handleInputChange} 
                  className={inputClasses} 
                  placeholder="jean@example.com" 
                />
              </div>
              <div>
                <label className={labelClasses}>Adresse de Résidence *</label>
                <input 
                  required 
                  type="text" 
                  name="address" 
                  value={formData.address || ''}
                  onChange={handleInputChange} 
                  className={inputClasses} 
                  placeholder="Quartier, Avenue, N°" 
                />
              </div>
            </div>
          </section>

          {/* Academic Choice */}
          <section>
            <h3 className="text-xl font-bold text-white mb-6 flex items-center">
              <span className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center mr-4 text-base border border-indigo-500/30">2</span>
              Programme d'Études
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className={labelClasses}>Langue d'Apprentissage</label>
                <select 
                  name="language" 
                  value={formData.language} 
                  onChange={handleInputChange} 
                  className={inputClasses}
                >
                  <option value="Anglais">Anglais</option>
                  <option value="Mandarin">Mandarin</option>
                </select>
              </div>
              <div>
                <label className={labelClasses}>Formule de Cours</label>
                <select 
                  name="trainingType" 
                  value={formData.trainingType} 
                  onChange={handleInputChange} 
                  className={inputClasses}
                >
                  <option value="Groupe">Cours en Groupe (50$)</option>
                  <option value="Individuelle">Coaching Individuel (100$)</option>
                </select>
              </div>
              <div>
                <label className={labelClasses}>Votre Niveau Actuel</label>
                <select 
                  name="level" 
                  value={formData.level} 
                  onChange={handleInputChange} 
                  className={inputClasses}
                >
                  <option value="Débutant">Débutant (A1-A2)</option>
                  <option value="Intermédiaire">Intermédiaire (B1-B2)</option>
                  <option value="Avancé">Avancé (C1-C2)</option>
                </select>
              </div>
              <div>
                <label className={labelClasses}>Objectif Principal</label>
                <select 
                  name="motive" 
                  value={formData.motive} 
                  onChange={handleInputChange} 
                  className={inputClasses}
                >
                  <option value="Communication">Améliorer ma Communication</option>
                  <option value="Business">Langage des Affaires (Business)</option>
                  <option value="Voyage">Préparation de Voyage</option>
                  <option value="Autres">Autres Motivations</option>
                </select>
              </div>
            </div>
            {formData.motive === 'Autres' && (
              <div className="mt-6">
                <label className={labelClasses}>Détaillez votre motivation</label>
                <textarea 
                  name="otherMotive" 
                  value={formData.otherMotive || ''}
                  onChange={handleInputChange} 
                  className={inputClasses} 
                  rows={3} 
                  placeholder="Pourquoi souhaitez-vous apprendre cette langue ?"
                />
              </div>
            )}
          </section>

          {/* Individual Training Details */}
          {formData.trainingType === 'Individuelle' && (
            <section className="bg-white/5 p-8 rounded-2xl border border-white/10 shadow-inner">
              <h3 className="text-lg font-bold text-indigo-400 mb-6 flex items-center">
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                Disponibilités pour Coaching Particulier
              </h3>
              <p className="text-sm text-slate-500 mb-6 italic">Sélectionnez les 3 jours de votre choix dans la semaine.</p>
              <div className="flex flex-wrap gap-3 mb-8">
                {DAYS_OF_WEEK.map(day => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => handleDayToggle(day)}
                    className={`px-5 py-2.5 rounded-xl border-2 transition-all font-medium text-sm ${
                      formData.selectedDays?.includes(day)
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-900/40'
                        : 'bg-black/40 border-white/10 text-slate-400 hover:border-indigo-500/50'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
              <div>
                <label className={labelClasses}>Heures de préférence</label>
                <input 
                  required 
                  type="text" 
                  name="availabilityHours" 
                  value={formData.availabilityHours || ''}
                  onChange={handleInputChange} 
                  className={inputClasses} 
                  placeholder="Ex: Entre 17h00 et 19h00" 
                />
              </div>
            </section>
          )}

          {/* Payment */}
          <section>
            <h3 className="text-xl font-bold text-white mb-6 flex items-center">
              <span className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center mr-4 text-base border border-indigo-500/30">3</span>
              Paiement Mobile
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {['Airtel Money', 'Orange Money', 'Mobile Money', 'M-Pesa'].map(mode => (
                <label key={mode} className={`group relative flex flex-col items-center justify-center p-6 border-2 rounded-2xl cursor-pointer transition-all ${
                  formData.paymentMode === mode 
                    ? 'bg-indigo-600/10 border-indigo-600 ring-4 ring-indigo-500/10' 
                    : 'bg-black/20 border-white/5 hover:border-white/20'
                }`}>
                  <input 
                    type="radio" 
                    name="paymentMode" 
                    value={mode} 
                    checked={formData.paymentMode === mode}
                    onChange={handleInputChange}
                    className="sr-only"
                  />
                  <div className={`font-bold transition-colors ${formData.paymentMode === mode ? 'text-indigo-400' : 'text-slate-500 group-hover:text-slate-300'}`}>
                    {mode}
                  </div>
                </label>
              ))}
            </div>
          </section>

          {/* Status Messages */}
          {submitStatus === 'success' && (
            <div className="p-6 rounded-2xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/30">
              <div className="flex items-start">
                <svg className="w-6 h-6 mr-3 text-green-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <div>
                  <h4 className="font-bold text-green-400 mb-1">Inscription Confirmée !</h4>
                  <p className="text-slate-300 text-sm">
                    Votre inscription a été envoyée avec succès à l'administration de {ACADEMY_NAME}. 
                    Vous recevrez une confirmation par email sous peu. Merci pour votre confiance !
                  </p>
                  <p className="text-xs text-slate-500 mt-2">
                    ID de votre inscription: {formData.id || 'Génération en cours...'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="p-6 rounded-2xl bg-gradient-to-r from-red-500/10 to-rose-500/10 border border-red-500/30">
              <div className="flex items-start">
                <svg className="w-6 h-6 mr-3 text-red-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <div>
                  <h4 className="font-bold text-red-400 mb-1">Erreur d'Envoi</h4>
                  <p className="text-slate-300 text-sm">
                    Une erreur est survenue lors de l'envoi de votre inscription. 
                    Veuillez vérifier votre connexion internet et réessayer, ou contactez-nous directement.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="pt-10">
            <button 
              type="submit" 
              disabled={isSubmitting}
              className={`w-full py-5 bg-indigo-600 text-white rounded-2xl font-bold text-xl transition-all shadow-xl shadow-indigo-900/40 active:scale-95 flex items-center justify-center ${
                isSubmitting 
                  ? 'opacity-70 cursor-not-allowed' 
                  : 'hover:bg-indigo-700 transform hover:-translate-y-1'
              }`}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Envoi en cours...
                </>
              ) : "Confirmer mon inscription"}
            </button>
            <p className="mt-6 text-center text-sm text-slate-500">
              Vos informations seront transmises directement à l'administration de {ACADEMY_NAME} par email. 
              Vous recevrez une confirmation dans les plus brefs délais.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};