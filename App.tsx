
import React, { useState, useEffect, useRef } from 'react';
import { ViewState, Registration } from './types';
import { Header } from './components/Header';
import { RegistrationForm } from './components/RegistrationForm';
import { SuccessPage } from './components/SuccessPage';
import { AdminDashboard } from './components/AdminDashboard';
import { ACADEMY_NAME, CURRENT_YEAR } from './constants';
import { supabase } from './services/supabase';
// import { sendRegistrationEmail } from './services/emailService';

const LandingPage = ({ onStart, onShowPrices }: { onStart: () => void, onShowPrices: () => void }) => (
  <div className="relative overflow-hidden bg-black min-h-[80vh]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
      <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
        <div className="z-10">
          <h1 className="text-5xl sm:text-7xl font-extrabold text-white tracking-tight mb-8">
            Maîtrisez l'<span className="text-indigo-500">Anglais</span> et le <span className="text-violet-500">Mandarin</span>
          </h1>
          <p className="text-xl text-slate-400 mb-10 max-w-xl leading-relaxed uppercase">
            {ACADEMY_NAME} redéfinit l'apprentissage des langues en RDC. 
            Des programmes immersifs conçus pour les leaders de demain.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onStart}
              className="px-10 py-4 bg-indigo-600 text-white font-bold rounded-2xl text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-900/40 transform hover:-translate-y-1"
            >
              S'inscrire Maintenant
            </button>
            <button 
              onClick={onShowPrices}
              className="px-10 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl text-lg hover:bg-white/10 transition-all backdrop-blur-sm"
            >
              Voir les Tarifs
            </button>
          </div>
          <div className="mt-16 flex items-center space-x-8">
            <div className="flex flex-col">
              <span className="text-white font-bold text-3xl">500+</span>
              <span className="text-xs font-medium uppercase tracking-widest text-slate-500">Étudiants Actifs</span>
            </div>
            <div className="h-10 w-px bg-white/10"></div>
            <div className="flex flex-col">
              <span className="text-white font-bold text-3xl">98%</span>
              <span className="text-xs font-medium uppercase tracking-widest text-slate-500">Taux de Réussite</span>
            </div>
          </div>
        </div>
        <div className="mt-16 lg:mt-0 relative group">
          <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 to-violet-600 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
          <img 
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1470&auto=format&fit=crop" 
            alt="Langues et Formation" 
            className="relative rounded-3xl shadow-2xl object-cover h-[500px] w-full border border-white/10 transform transition-transform duration-700 hover:scale-[1.02]"
          />
        </div>
      </div>
    </div>
  </div>
);

const TarifsSection = () => (
  <div id="tarifs" className="bg-black py-24 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white mb-4">Nos Formules d'Excellence</h2>
        <p className="text-slate-400">Choisissez le programme qui correspond à vos ambitions.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="bg-slate-900 border border-white/10 p-8 rounded-3xl hover:border-indigo-500 transition-colors">
          <h3 className="text-2xl font-bold text-white mb-2">Cours en Groupe</h3>
          <div className="text-4xl font-black text-indigo-500 mb-6">50$ <span className="text-sm text-slate-500 font-normal">/ mois</span></div>
          <ul className="space-y-4 text-slate-400 mb-8">
            <li className="flex items-center"><svg className="w-5 h-5 mr-2 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Interactif et social</li>
            <li className="flex items-center"><svg className="w-5 h-5 mr-2 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Supports pédagogiques inclus</li>
            <li className="flex items-center"><svg className="w-5 h-5 mr-2 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Sessions 3x / semaine</li>
          </ul>
        </div>
        <div className="bg-indigo-600/10 border-2 border-indigo-600 p-8 rounded-3xl relative">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-full">Recommandé</div>
          <h3 className="text-2xl font-bold text-white mb-2">Coaching Individuel</h3>
          <div className="text-4xl font-black text-indigo-500 mb-6">100$ <span className="text-sm text-slate-500 font-normal">/ mois</span></div>
          <ul className="space-y-4 text-slate-400 mb-8">
            <li className="flex items-center"><svg className="w-5 h-5 mr-2 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Rythme personnalisé</li>
            <li className="flex items-center"><svg className="w-5 h-5 mr-2 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Flexibilité d'horaire</li>
            <li className="flex items-center"><svg className="w-5 h-5 mr-2 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Coaching VIP 1-sur-1</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

const AdminLogin = ({ onLogin }: { onLogin: (auth: boolean) => void }) => {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [err, setErr] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (user === 'admin' && pass === 'admin123') {
      onLogin(true);
      setErr('');
    } else {
      setErr('Identifiants invalides');
    }
  };

  return (
    <div className="max-w-md mx-auto py-20 px-4">
      <div className="bg-slate-900 border border-white/10 p-8 rounded-3xl shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Connexion Administration</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Utilisateur</label>
            <input 
              required
              type="text" 
              className="w-full px-4 py-3 rounded-xl bg-black border border-white/10 text-white outline-none focus:border-indigo-500 transition-all"
              value={user}
              onChange={(e) => setUser(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Mot de passe</label>
            <input 
              required
              type="password" 
              className="w-full px-4 py-3 rounded-xl bg-black border border-white/10 text-white outline-none focus:border-indigo-500 transition-all"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
            />
          </div>
          {err && <p className="text-red-500 text-sm text-center font-medium">{err}</p>}
          <button 
            type="submit" 
            className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-900/20"
          >
            Se Connecter
          </button>
        </form>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('landing');
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [currentRegistration, setCurrentRegistration] = useState<Registration | null>(null);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      const { data, error } = await supabase
        .from('registrations')
        .select('*')
        .order('timestamp', { ascending: false });
      
      if (error) {
        console.error('Supabase Error:', error.message || error);
        throw new Error(error.message);
      }
      
      if (data) setRegistrations(data);
    } catch (err: any) {
      console.error('Fetch registration error:', err.message || err);
      const saved = localStorage.getItem('formafly_registrations');
      if (saved) setRegistrations(JSON.parse(saved));
    } finally {
      setLoadingData(false);
    }
  };

  const saveRegistration = async (reg: Registration) => {
    // 1. Mise à jour locale immédiate pour réactivité
    const updatedList = [reg, ...registrations];
    setRegistrations(updatedList);
    localStorage.setItem('formafly_registrations', JSON.stringify(updatedList));
    setCurrentRegistration(reg);

    // 2. Envoi de l'email via EmailJS (prioritaire pour le feedback utilisateur)
    // try {
    //   await sendRegistrationEmail(reg);
    // } catch (emailErr) {
    //   console.error("Email notification failed:", emailErr);
    // }

    // 3. Tentative d'enregistrement dans Supabase (en arrière-plan)
    try {
      const { error } = await supabase
        .from('registrations')
        .insert([reg]);
      
      if (error) {
        console.warn('Supabase partial failure:', error.message || error);
      }
    } catch (err: any) {
      console.error('Supabase save crash:', err.message || err);
    }
    
    // 4. On passe à la page de succès dans tous les cas pour ne pas bloquer l'utilisateur
    setView('success');
  };

  const scrollToTarifs = () => {
    const element = document.getElementById('tarifs');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-black text-slate-300">
      <Header onNavigate={(target) => setView(target)} />
      
      <main className="relative z-10">
        {view === 'landing' && (
          <>
            <LandingPage onStart={() => setView('register')} onShowPrices={scrollToTarifs} />
            <TarifsSection />
          </>
        )}
        {view === 'register' && <RegistrationForm onComplete={saveRegistration} />}
        {view === 'success' && currentRegistration && (
          <SuccessPage 
            registration={currentRegistration} 
            onDone={() => setView('landing')} 
          />
        )}
        {view === 'admin' && (
          isAdminAuthenticated ? <AdminDashboard registrations={registrations} /> : <AdminLogin onLogin={setIsAdminAuthenticated} />
        )}
      </main>

      <footer className="bg-black border-t border-white/5 py-16 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center mb-8">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center mr-3">
              <span className="text-white font-bold text-xl uppercase">{ACADEMY_NAME.charAt(0)}</span>
            </div>
            <span className="text-2xl font-bold text-white uppercase">{ACADEMY_NAME}</span>
          </div>
          <p className="text-slate-500 text-sm max-w-xs mx-auto">
            L'excellence linguistique au cœur de la République Démocratique du Congo.
          </p>
          <div className="mt-8 pt-8 border-t border-white/5">
            <p className="text-slate-600 text-xs uppercase">© {CURRENT_YEAR} {ACADEMY_NAME} RDC. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
